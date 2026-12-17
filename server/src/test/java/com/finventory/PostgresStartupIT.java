package com.finventory;

import java.nio.file.Path;
import java.sql.SQLException;
import java.util.UUID;
import javax.sql.DataSource;

import com.github.dockerjava.api.model.ExposedPort;
import com.github.dockerjava.api.model.Ports;
import org.flywaydb.core.Flyway;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.test.system.CapturedOutput;
import org.springframework.boot.test.system.OutputCaptureExtension;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.test.context.support.TestPropertySourceUtils;
import org.testcontainers.images.builder.ImageFromDockerfile;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.postgresql.PostgreSQLContainer;
import org.testcontainers.utility.MountableFile;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;

@Testcontainers
@ExtendWith(OutputCaptureExtension.class)
class PostgresStartupIT {

    private static final String RUNTIME_PASSWORD = UUID.randomUUID().toString();
    private static final String MIGRATION_PASSWORD = UUID.randomUUID().toString();
    private static final String LOOPBACK = "127.0.0.1";
    private static final ExposedPort POSTGRES_PORT = ExposedPort.tcp(PostgreSQLContainer.POSTGRESQL_PORT);

    @Container
    private static final PostgreSQLContainer POSTGRES = postgres();

    private static PostgreSQLContainer postgres() {
        var postgres = new PostgreSQLContainer("postgres")
                .withDatabaseName("finventory")
                .withUsername("postgres")
                .withPassword(UUID.randomUUID().toString())
                .withUrlParam("sslmode", "disable")
                .withCommand("postgres", "-c", "fsync=off",
                        "-c", "log_min_messages=log",
                        "-c", "log_error_verbosity=terse",
                        "-c", "log_statement=none",
                        "-c", "log_min_error_statement=panic",
                        "-c", "log_parameter_max_length=0",
                        "-c", "log_parameter_max_length_on_error=0")
                .withCreateContainerCmdModifier(command -> command.getHostConfig()
                        .withPortBindings(new Ports(POSTGRES_PORT, Ports.Binding.bindIp(LOOPBACK))))
                .withEnv("POSTGRES_INITDB_ARGS", "--auth-host=scram-sha-256")
                .withEnv("FINVENTORY_DB_RUNTIME_PASSWORD", RUNTIME_PASSWORD)
                .withEnv("FINVENTORY_DB_MIGRATION_PASSWORD", MIGRATION_PASSWORD)
                .withCopyFileToContainer(MountableFile.forHostPath("../local/postgres/init-roles.sql"),
                        "/docker-entrypoint-initdb.d/10-init-roles.sql");
        // Use the same PostgreSQL Dockerfile as the packaged stack.
        postgres.setImage(new ImageFromDockerfile().withDockerfile(Path.of("../local/postgres/Dockerfile")));
        return postgres;
    }

    @Test
    void migratesValidatesAndRestartsWithRestrictedDatabaseRoles(CapturedOutput output) throws SQLException {
        var bindings = POSTGRES.getCurrentContainerInfo().getNetworkSettings().getPorts().getBindings();
        var mappedPort = POSTGRES.getMappedPort(POSTGRES_PORT.getPort());
        assertThat(bindings).containsOnlyKeys(POSTGRES_PORT);
        assertThat(bindings.get(POSTGRES_PORT)).hasSize(1).allSatisfy(binding -> {
            assertThat(binding.getHostIp()).isEqualTo(LOOPBACK);
            assertThat(binding.getHostPortSpec()).isEqualTo(mappedPort.toString());
        });

        var boundMarker = "synthetic-invalid-integer-value";
        var queryMarker = "synthetic_invalid_cast_probe";
        try (var application = startApplication()) {
            assertMigrationAndConnectivity(application);
            var dataSource = application.getBean(DataSource.class);
            try (var connection = dataSource.getConnection();
                 var statement = connection.prepareStatement("SELECT CAST(? AS integer) AS " + queryMarker)) {
                statement.setString(1, boundMarker);
                var error = assertThrows(SQLException.class, statement::executeQuery);
                assertThat(error.getSQLState()).isEqualTo("22P02");
            }
            assertPermissionDenied(dataSource, "CREATE TABLE runtime_owned (id integer)");
            assertPermissionDenied(dataSource, "CREATE TEMP TABLE runtime_temporary (id integer)");
            assertPermissionDenied(dataSource, "DROP TABLE synthetic_probe");
            assertPermissionDenied(dataSource, "SELECT * FROM flyway_schema_history");
            assertPermissionDenied(dataSource, "SET ROLE finventory_migration");
            assertPermissionDenied(dataSource, "CREATE ROLE runtime_created_role");

            var migrationDataSource = application.getBean(Flyway.class).getConfiguration().getDataSource();
            try (var connection = migrationDataSource.getConnection()) {
                assertThat(connection.getMetaData().getUserName()).isEqualTo("finventory_migration");
            }
            assertPermissionDenied(migrationDataSource, "CREATE ROLE migration_created_role");
        }

        try (var application = startApplication()) {
            assertMigrationAndConnectivity(application);
        }

        assertThat(POSTGRES.getLogs())
                .contains("database system is ready to accept connections")
                .doesNotContain(boundMarker, queryMarker);
        assertThat(output.getAll()).doesNotContain(boundMarker, queryMarker);
    }

    private static ConfigurableApplicationContext startApplication() {
        return new SpringApplicationBuilder(FinventoryApplication.class)
                .initializers(context -> TestPropertySourceUtils.addInlinedPropertiesToEnvironment(context,
                        "server.address=" + LOOPBACK,
                        "server.port=0",
                        "spring.datasource.url=" + POSTGRES.getJdbcUrl(),
                        "spring.datasource.username=finventory_runtime",
                        "spring.datasource.password=" + RUNTIME_PASSWORD,
                        "spring.flyway.user=finventory_migration",
                        "spring.flyway.password=" + MIGRATION_PASSWORD,
                        "spring.flyway.locations=classpath:db/testmigration"))
                .run();
    }

    private static void assertMigrationAndConnectivity(ConfigurableApplicationContext application)
            throws SQLException {
        var flyway = application.getBean(Flyway.class);
        flyway.validate();
        assertThat(flyway.info().applied()).singleElement()
                .satisfies(migration -> assertThat(migration.getVersion().getVersion()).isEqualTo("1"));

        try (var connection = application.getBean(DataSource.class).getConnection();
             var statement = connection.createStatement();
             var rows = statement.executeQuery("SELECT current_user, label FROM synthetic_probe")) {
            assertThat(rows.next()).isTrue();
            assertThat(rows.getString(1)).isEqualTo("finventory_runtime");
            assertThat(rows.getString(2)).isEqualTo("synthetic");
            assertThat(rows.next()).isFalse();
        }
    }

    private static void assertPermissionDenied(DataSource dataSource, String sql) throws SQLException {
        try (var connection = dataSource.getConnection(); var statement = connection.createStatement()) {
            var error = assertThrows(SQLException.class, () -> statement.execute(sql),
                    () -> "Permission check for " + sql);
            assertThat(error.getSQLState()).isEqualTo("42501");
        }
    }
}
