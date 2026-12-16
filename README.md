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

Open the local URL printed by Vite. The root route shows a technical placeholder headed **Finventory**. It needs no backend, credentials or environment file. Use only synthetic data for development and testing.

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
