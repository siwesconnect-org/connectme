# Organization Dashboard — Agent Instructions

This folder owns the organization dashboard UI.

- Dashboard shell: `dashboard.tsx` (auth/profile checks and layout wiring).
- Home screen UI: put all Home screen components, hooks, helpers, and types inside `HomeScreen/`.
- Shared UI primitives belong in `frontend/src/components/`; shared API helpers belong in `frontend/src/services/`.
- Do not add loose feature files in `frontend/src/organizations/` or `frontend/src/`.
- Keep `HomeScreen/.gitkeep` until the folder contains real files; then it can be removed.
- Follow the root `AGENTS.md` for styling, routing, API, and verification rules.
