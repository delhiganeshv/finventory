---
name: stitch-design-implementation
description: Translate approved Google Stitch screen references into responsive Finventory UI or verify rendered screens against a design batch. Skip client plumbing, unrelated styling and backend work.
---

# Stitch design implementation

## Resolve the reference

Identify the screen, milestone and batch under Google Stitch integration in docs/IMPLEMENTATION.md. Read applicable requirements, DESIGN.md, the approved adaptation guide and only the needed archived screenshots or HTML in that order of precedence.

- Map layout, typography, spacing, colours and interaction states to approved tokens and existing Vue controls.
- Recreate behaviour with Bootstrap SCSS. Keep generated code and external frameworks out of production.
- Match available actions to real workflows. Account for empty, loading, invalid, disabled and failure states. Escalate material conflicts with approved behaviour.

## Verify in a local browser

Compare mobile, tablet and desktop at representative widths and appearance modes. Check wrapping, overflow, zoom, touch targets, focus return, keyboard navigation and contrast. Record discrepancies by screen and viewport. Keep representative synthetic captures with the external evidence. Mark visual checks pending until rendered.
