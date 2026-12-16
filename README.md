# Finventory

Finventory is a privacy-first product for the Indian market. The long-term vision is a **Personal Finance Manager**, with an **Expense Tracker** as the Phase 0 scope.

Phase 0 is complete. Phase 1 starts with [M01 — Repository initialisation, development environment and CI](docs/IMPLEMENTATION.md#m01-application-initialisation).

## Run the client

Use Node.js **24.24.0 LTS** with its bundled **npm 11.21.3**. The client pins these versions in [package.json](client/package.json). With a compatible version manager, use [client/.nvmrc](client/.nvmrc) to select Node.

```sh
cd client
npm ci
npm run dev
```

Open the local URL printed by Vite. The root route shows a technical placeholder headed **Finventory** and works by itself. To run the full stack during development, start PostgreSQL and Spring Boot separately as described below. Use relative `/api` URLs from the browser. Vite proxies `/api` and its subpaths to Spring Boot on `127.0.0.1:8080`. If you set `SERVER_PORT` for Spring Boot, set the same value in the Vite process environment. Use only synthetic data for development and testing.

## Validate the client

Run these commands from `client/`. Stop the development or preview server with Ctrl+C.

```sh
npm run lint
npm run type-check
npm run test:unit
npm run build
npm audit
npm run preview
```

The type check covers source, Vue templates, unit tests and tooling. Tests run once. The build repeats type checking before generating `client/dist/`. Preview serves that build locally. See [current verification and warnings](docs/STATUS.md#m01-t01-client-initialisation) for known audit and tooling findings.

## Run the backend locally

Use Eclipse Temurin **25.0.5.1+2** with `JAVA_HOME` pointing to the JDK, a running Docker engine with Docker Compose, and free loopback ports for PostgreSQL (5432 by default) and Spring Boot (8080). On POSIX systems, install `unzip` before the Maven Wrapper downloads the pinned distribution. The [backend toolchain](docs/ARCHITECTURE.md#m01-t02-backend-toolchain) pins Maven and PostgreSQL. Use this environment exclusively for synthetic development data.

From the repository root, create `.env` using the keys in [.env.example](.env.example) and generate a separate PostgreSQL bootstrap password file. Do this once before creating the database volume. These commands write the credentials quietly to Git-ignored files.

```powershell
New-Item -ItemType Directory -Force secrets | Out-Null
@(
    "FINVENTORY_DB_RUNTIME_PASSWORD=$([guid]::NewGuid().ToString('N'))"
    "FINVENTORY_DB_MIGRATION_PASSWORD=$([guid]::NewGuid().ToString('N'))"
) | Set-Content -Encoding ascii .env
[guid]::NewGuid().ToString('N') | Set-Content -Encoding ascii -NoNewline secrets/postgres-bootstrap-password
```

```sh
umask 077
mkdir -p secrets
{
    printf 'FINVENTORY_DB_RUNTIME_PASSWORD=%s\n' "$(openssl rand -hex 32)"
    printf 'FINVENTORY_DB_MIGRATION_PASSWORD=%s\n' "$(openssl rand -hex 32)"
} > .env
openssl rand -hex 32 | tr -d '\n' > secrets/postgres-bootstrap-password
```

Keep these files readable only by your local account. Compose reads the runtime and migration passwords from `.env` and mounts the bootstrap password file only in PostgreSQL. A fresh database volume requires three distinct, nonempty passwords. If invalid credentials interrupted initialisation, correct the password files and recreate the failed disposable volume before retrying. If port 5432 is reserved or in use, add `FINVENTORY_DB_PORT=15432` (or another free port) to `.env` before starting Compose and Spring Boot. Both use this host port on `127.0.0.1`. Use `docker compose config --quiet` to validate the configuration without displaying expanded values. Start PostgreSQL with `docker compose up -d --wait postgres` and check its status with `docker compose ps postgres`.

From `server/`, run `./mvnw spring-boot:run -Dspring-boot.run.profiles=dev`. In PowerShell use `./mvnw.cmd spring-boot:run '-Dspring-boot.run.profiles=dev'`. The `dev` profile reads `../.env`, binds HTTP to loopback, and disables database TLS for the synthetic development database. The standalone backend denies unauthorised API requests with HTTP 403. Open the Vite URL for the client.

Run `./mvnw clean verify` from `server/` (`./mvnw.cmd clean verify` in PowerShell). Maven runs the web security tests and PostgreSQL Testcontainers tests, packages the executable jar under `target/`, and writes the JaCoCo report to `target/site/jacoco/index.html`. The tests use a local Docker engine to create a disposable database on a randomly assigned IPv4 loopback port. Use `./mvnw test` or `./mvnw.cmd test` for the web tests alone.

Stop Spring Boot with Ctrl+C. From the repository root, run `docker compose down` to stop the database and retain its local data. Role credentials are set when the volume is first initialised. Changing `.env` later requires updating the roles in the existing database or intentionally recreating the disposable synthetic database and its volume.

## Run the packaged application locally

Create the same Git-ignored `.env` and bootstrap password file using the steps above. Stop the standalone Spring Boot process first, or set `FINVENTORY_APP_PORT` in `.env` to another free host port. Validate and start the stack from the repository root on Windows or POSIX.

```sh
docker compose --profile packaged config --quiet
docker compose --profile packaged up -d --build --wait
docker compose --profile packaged ps
```

Open `http://127.0.0.1:8080/` or the configured app port. Spring Boot serves both the Vue SPA and `/api` on that origin. The only current Vue route is `/`. An unauthorised API request returns HTTP 403, and the private container health endpoint is checked through Compose status. The local containers communicate with PostgreSQL over the Compose network using the two restricted login roles.

Run `docker compose --profile packaged down` to stop the stack and retain the PostgreSQL volume.

## Project documentation

| Document | Purpose |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Instructions for contributors and agents |
| [Product](docs/PRODUCT.md) | Product direction and open product questions |
| [Requirements index](docs/REQUIREMENTS.md) | Global constraints, feature modules, decision mappings and pending requirements |
| [Architecture](docs/ARCHITECTURE.md) | Approved technology stack, application layers and technical constraints |
| [Implementation plan](docs/IMPLEMENTATION.md) | Phase 1 milestones, planned repository structure and migration sequence |
| [Privacy](docs/PRIVACY.md) | Mandatory data-handling policies |
| [Decisions](docs/DECISIONS.md) | Record of approved, proposed and pending decisions |
| [Roadmap](docs/ROADMAP.md) | Approved development phases and Phase 0 follow-on work |
| [Status](docs/STATUS.md) | Current phase and open decisions |

Repository documentation is the single source of truth for approved decisions. See the decision record for approval status and the privacy policy before working with any financial data.
