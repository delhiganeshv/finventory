---
name: automated-testing
description: Design or run risk-based unit, integration, component, end-to-end and regression checks for changed application behaviour. Skip prose validation and reviews limited to inspecting existing test evidence.
---

# Automated testing

## Select checks by failure risk

Read Quality gates in docs/IMPLEMENTATION.md and Risk-based testing in docs/ARCHITECTURE.md. Map acceptance criteria to failure modes and choose the smallest test that can detect each failure.

- Use Vitest and Vue Test Utils for component interactions. Use JUnit and Mockito for service rules and MockMvc with Spring Security Test for API boundaries.
- Exercise real constraints and Flyway migrations through PostgreSQL Testcontainers. Confirm Docker support first.
- Reserve Playwright for critical journeys. Include axe-core and manual keyboard and browser checks where applicable.
- Keep synthetic fixtures deterministic and isolate time, state and external dependencies. Assert observable results including rejected operations and unchanged data.

## Verify the checks

Reproduce a reported bug before applying the correction where practical. Confirm the regression assertion detects the original failure. Rerun focused tests and affected suites. Inspect JaCoCo or Vitest V8 gaps by risk. Record commands, environment, outcomes, skips and follow-up environment for unsupported gates.
