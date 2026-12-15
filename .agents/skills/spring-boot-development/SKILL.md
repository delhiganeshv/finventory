---
name: spring-boot-development
description: Implement Java 25 Spring Boot REST endpoints, services, DTOs and server business behaviour in the approved monolith. Skip schema-only migrations, client changes and standalone reviews.
---

# Spring boot development

## Trace one request

Use docs/IMPLEMENTATION.md server organisation and docs/ARCHITECTURE.md API and database boundaries.

- Bind and validate request DTOs at runtime. Keep controllers focused on HTTP mapping and use the established exception contract without leaking internals.
- Derive identity server-side. Check ownership for every referenced object. Place shared business rules and transaction boundaries in services.
- Follow the approved write lock order. Include dependent writes in the same transaction and verify rollback on failure.
- Scope repository queries to the workspace. Inspect repeated reads, unbounded results and lazy loading. Map explicit response DTOs.
- Reuse existing services before adding interfaces or patterns.

## Verify

Exercise valid, invalid and unauthorised requests through MockMvc and Spring Security Test. Use JUnit and Mockito for isolated rules and PostgreSQL integration tests for transaction or query behaviour. Check error payloads and persisted state.
