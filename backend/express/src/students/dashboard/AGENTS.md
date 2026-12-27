# Student Dashboard API — Agent Instructions

This folder owns Express API modules for the student dashboard. Keep each tab's API code inside its matching folder under `backend/express/src/students/dashboard/`:

| Tab | Folder |
| --- | --- |
| Overview | `Overview_tab/` |
| Profile completion | `Profile_completion_tab/` |
| Organizations | `Organizations_tab/` |
| Applications | `Applications_tab/` |
| Activity logbook | `Activity_log_book_tab/` |
| Reviews & feedback | `Reviews_feedback_tab/` |
| Messages | `Messages_tab/` |
| Notifications | `Notifications_tab/` |
| Settings | `Settings_tab/` |

Rules:

- Inside each tab folder, follow the repo's Express split: `*.routes.ts`, `*.controller.ts`, `*.service.ts`, and `*.schemas.ts` (or co-located files if minimal).
- Register new routers from the main Express app/router setup (`backend/express/src/app.ts`) rather than duplicating route mounting.
- Shared backend helpers stay in `backend/express/src/lib/`, shared middleware in `backend/express/src/middlewares/`, and shared types in `backend/express/src/types/`.
- Keep the existing folder names exactly as written above (including spellings like `Activity_log_book_tab` and `Profile_completion_tab`).
- Empty folders contain `.gitkeep` so GitHub shows them. Leave `.gitkeep` until the folder has real files.
- Follow the root `AGENTS.md` for auth middleware, validation, database migrations, and verification rules.
