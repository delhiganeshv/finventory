---
name: vue-development
description: Implement or repair Vue 3 components, composables, Vite configuration and strict TypeScript client behaviour including PWA state. Skip backend work and purely visual reference comparisons.
---

# Vue development

## Follow the client layers

Read Client organisation and Client foundations in docs/IMPLEMENTATION.md and the relevant browser constraints in docs/ARCHITECTURE.md.

- Keep page orchestration, reusable controls, API access and reactive logic in their approved layers. Type props, emits and responses explicitly. Narrow unknown inputs before use.
- Derive values with computed state. Avoid duplicate stores and watchers for derived values. Dispose listeners and prevent stale requests from overwriting newer state.
- Reuse Bootstrap SCSS and DESIGN.md tokens. Keep semantic labels, keyboard order, visible focus and announcements intact.
- Check authenticated caching and failure states before changing PWA behaviour. Refetch authoritative results after mutations.

## Verify

Check loading, empty, error and recovery paths. Exercise mobile, tablet and desktop layouts and watch for repeated renders or requests. Run applicable ESLint, vue-tsc --noEmit, Vitest component tests and production build through existing scripts.
