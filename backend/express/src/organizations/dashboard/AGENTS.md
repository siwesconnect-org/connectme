# Organization Dashboard API — Agent Instructions

This folder owns Express API modules for the organization dashboard.

- Put organization dashboard routes, controllers, services, and validation schemas in this folder using the repo's Express split (`*.routes.ts`, `*.controller.ts`, `*.service.ts`, `*.schemas.ts`).
- Shared helpers stay in `backend/express/src/lib/`, middleware in `backend/express/src/middlewares/`, and types in `backend/express/src/types/`.
- Register routers in `backend/express/src/app.ts`.
- Do not place organization dashboard code in the student folders or loose at `backend/express/src/` root.
- Keep `.gitkeep` until this folder contains real files.
- Follow the root `AGENTS.md` for auth middleware, validation, database migrations, and verification rules.
