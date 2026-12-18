# Finventory

Finventory is a privacy-first product for the Indian market. The long-term vision is a **Personal Finance Manager**, with an **Expense Tracker** as the Phase 0 scope.

Phase 0 is complete. Phase 1 starts with [M01 — Repository initialisation, development environment and CI](docs/IMPLEMENTATION.md#m01-application-initialisation).

## Set up locally

Use only synthetic data for development and testing. Choose the [packaged app](#run-the-packaged-application-locally) to run everything in Docker, or the [development stack](#run-the-backend-locally) to run Spring Boot and Vite in separate terminals.

AMD64 Linux containers are the verified synthetic development and CI baseline. Native ARM64 PostgreSQL image builds are blocked until Alpine publishes the required security updates for that architecture. See the [approved constraint](docs/DECISIONS.md#m01-t04-native-arm64-synthetic-builds).

1. Install Git and Docker with Docker Compose. Start Docker and check that the engine and Compose are available.

   ```sh
   git --version
   docker info --format '{{.ServerVersion}}'
   docker compose version
   ```

2. Clone the repository and change to its root. If it is already checked out, open a terminal in that checkout.

   ```sh
   git clone https://github.com/delhiganeshv/finventory.git
   cd finventory
   ```

3. Create local database credentials once, before starting PostgreSQL. Run the block for your shell from the repository root. It creates `.env` using the keys in [.env.example](.env.example) and a separate bootstrap password file. Keep both Git-ignored files readable only by your local account. Reuse them for subsequent runs so they still match the database volume.

   **Windows PowerShell**

   ```powershell
   New-Item -ItemType Directory -Force secrets | Out-Null
   @(
       "FINVENTORY_DB_RUNTIME_PASSWORD=$([guid]::NewGuid().ToString('N'))"
       "FINVENTORY_DB_MIGRATION_PASSWORD=$([guid]::NewGuid().ToString('N'))"
   ) | Set-Content -Encoding ascii .env
   [guid]::NewGuid().ToString('N') | Set-Content -Encoding ascii -NoNewline secrets/postgres-bootstrap-password
   ```

   **macOS or Linux with OpenSSL**

   ```sh
   umask 077
   mkdir -p secrets
   {
       printf 'FINVENTORY_DB_RUNTIME_PASSWORD=%s\n' "$(openssl rand -hex 32)"
       printf 'FINVENTORY_DB_MIGRATION_PASSWORD=%s\n' "$(openssl rand -hex 32)"
   } > .env
   openssl rand -hex 32 | tr -d '\r\n' > secrets/postgres-bootstrap-password
   ```

4. If local port 5432 is already in use, add `FINVENTORY_DB_PORT=15432` or another free port to `.env`. Compose and the Spring Boot development profile both use that host port.

A new database volume requires three distinct, nonempty passwords. If invalid credentials interrupted initialisation, correct the files and recreate the failed disposable volume before retrying. Changing the passwords later requires updating the existing database roles or intentionally recreating the disposable volume.

## Run the packaged application locally

1. Complete [local setup](#set-up-locally). Docker builds the client and server using their pinned toolchains. If port 8080 is in use, set `FINVENTORY_APP_PORT=18080` or another free port in `.env`.
2. From the repository root, validate, build and start the stack.

   ```sh
   docker compose --profile packaged config --quiet
   docker compose --profile packaged up -d --build --wait
   docker compose --profile packaged ps
   ```

3. When both services are healthy, open [http://127.0.0.1:8080/](http://127.0.0.1:8080/) or use your configured app port. The browser should show the **Finventory** placeholder. Spring Boot serves the SPA and API on that origin. An unauthorised API request returns HTTP 403.
4. Run `docker compose --profile packaged down` from the repository root to stop the stack and keep the PostgreSQL volume.

## Run the backend locally

1. Complete [local setup](#set-up-locally). Install Eclipse Temurin **25.0.5.1+2** and point `JAVA_HOME` at the JDK. On macOS or Linux, install `unzip` for the Maven Wrapper. For the frontend, install the pinned [Node and npm versions](#run-the-client).
2. From the repository root, start PostgreSQL and confirm it is healthy.

   ```sh
   docker compose config --quiet
   docker compose up -d --build --wait postgres
   docker compose ps postgres
   ```

3. Open a new terminal at the repository root. Start Spring Boot with the `dev` profile and leave this terminal running.

   **Windows PowerShell**

   ```powershell
   cd server
   ./mvnw.cmd spring-boot:run '-Dspring-boot.run.profiles=dev'
   ```

   **macOS or Linux**

   ```sh
   cd server
   ./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
   ```

   Spring Boot reads the repository root’s `.env` and listens on `127.0.0.1:8080` by default. Its development profile uses the local synthetic database with TLS disabled.

4. In another terminal at the repository root, [run the client](#run-the-client) and open the URL printed by Vite. Vite proxies relative `/api` requests to Spring Boot. If you set `SERVER_PORT` for Spring Boot, set the same environment variable in the Vite terminal before starting it.
5. Stop Vite and Spring Boot with Ctrl+C in their terminals. Run `docker compose down` from the repository root to stop PostgreSQL and keep its volume.

## Run the client

1. Use Node.js **24.24.0 LTS** with **npm 11.21.3**. With a compatible version manager, select Node using [client/.nvmrc](client/.nvmrc).
2. From a terminal at the repository root, install the locked dependencies and start Vite.

   ```sh
   cd client
   npm ci
   npm run dev
   ```

3. Open the local URL printed by Vite, typically [http://localhost:5173/](http://localhost:5173/). The **Finventory** placeholder also runs with Vite alone. Stop Vite with Ctrl+C.

## Validate the client

Run these commands from `client/`. Stop the preview server with Ctrl+C.

```sh
npm run lint
npm run type-check
npm run test:unit
npm run build
npm audit --omit=dev
npm audit
npm run preview
```

The type check covers source, Vue templates, unit tests and tooling. The build repeats type checking and writes `client/dist/`, which the preview server serves. See [current verification and warnings](docs/STATUS.md#m01-t01-client-initialisation).

## Validate the backend

Run `./mvnw clean verify` from `server/` or `./mvnw.cmd clean verify` in PowerShell. Maven runs the web security tests and uses Docker Testcontainers for the disposable PostgreSQL integration test. Testcontainers builds the same synthetic database image as Compose from [the PostgreSQL Dockerfile](local/postgres/Dockerfile). Maven packages the executable JAR under `target/` and writes the JaCoCo report to `target/site/jacoco/index.html`. Run `./mvnw test` or `./mvnw.cmd test` for the web tests alone.

## Validate the packaged stack and CI

Start the [packaged Compose stack](#run-the-packaged-application-locally) with synthetic data. From `client/`, install Chromium with `npm exec -- playwright install chromium` and run `npm run test:e2e`. Set `FINVENTORY_E2E_URL` to the local packaged application URL if you changed the port.

For release-browser validation, run `npm exec -- playwright install chromium firefox webkit` followed by `npm run test:e2e -- --browser=all`.

From the repository root, run `python .github/scripts/check-doc-links.py`, `python .github/scripts/test-ci-paths.py` and `actionlint` to validate tracked Markdown links, CI path routing and Actions workflows. The [CI workflow](.github/workflows/ci.yml) runs the checks for pushes and pull requests on `main`. See the aggregate check and individual jobs on the pull request. Full npm audit and Trivy reports are available from the workflow run for seven days. See the [CI execution and registration sequence](docs/IMPLEMENTATION.md#github-actions).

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
