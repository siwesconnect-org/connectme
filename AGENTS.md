# AGENTS.md — SIWES Connect

Read this before editing the repository. It defines where every kind of code belongs so frontend, backend, and design work stay organized and can be developed in parallel.

## Repository map

| Path | Purpose |
| --- | --- |
| `frontend/` | React + TypeScript + Vite + Tailwind application |
| `frontend/src/components/` | Shared UI used across portals (auth primitives, landing sections) |
| `frontend/src/students/` | Everything for the student portal (auth + dashboard) |
| `frontend/src/organizations/` | Everything for the organization portal (auth + dashboard) |
| `frontend/src/services/` | API clients, auth helpers, and shared frontend data access |
| `frontend/src/data/` | Static frontend data (e.g. legal copy, locations) |
| `backend/express/` | Express.js + TypeScript API |
| `backend/fastapi/` | FastAPI (Python) service scaffold |
| `database/supabase/` | Supabase SQL schema, migrations, and policies |
| `database/mongodb/` | MongoDB files |
| `UIs/` | Product design references and mockups (not production app code) |
| `docs/` | Project documentation and PDFs |

## Golden rule: code in the feature's own folder

Always place new code in the folder responsible for that feature. Never leave loose feature files in `frontend/src/`, `backend/express/src/`, or repository root.

### Student portal (frontend)

- Auth pages (login, register, verification, forgot password, complete profile): `frontend/src/students/auth/`
- Dashboard shell: `frontend/src/students/dashboard/dashboard.tsx`
- Dashboard tab UI — **each tab must stay inside its own folder under `frontend/src/students/dashboard/`**:

| Tab / feature | Frontend folder |
| --- | --- |
| Overview | `frontend/src/students/dashboard/Overview_tab/` |
| Profile completion | `frontend/src/students/dashboard/Profile_Completion_tab/` |
| Organizations | `frontend/src/students/dashboard/Organizations_tab/` |
| Applications | `frontend/src/students/dashboard/Applications_tab/` |
| Activity logbook | `frontend/src/students/dashboard/Activity_Logbook_tab/` |
| Reviews & feedback | `frontend/src/students/dashboard/Reviews_and_feedback_tab/` |
| Messages | `frontend/src/students/dashboard/Messages_tab/` |
| Notifications | `frontend/src/students/dashboard/Notifications_tab/` |
| Settings | `frontend/src/students/dashboard/Settings_tab/` |

### Organization portal (frontend)

- Auth pages: `frontend/src/organizations/auth/`
- Dashboard shell: `frontend/src/organizations/dashboard/dashboard.tsx`
- Home screen: `frontend/src/organizations/dashboard/HomeScreen/`

### API (backend/express)

- Shared libraries: `backend/express/src/lib/`
- Shared middleware: `backend/express/src/middlewares/`
- Shared types: `backend/express/src/types/`
- Student auth routes/controllers/services/schemas: `backend/express/src/students/`
- Student dashboard tab APIs — match the folder of the tab:

| Tab / feature | Backend folder |
| --- | --- |
| Overview | `backend/express/src/students/dashboard/Overview_tab/` |
| Profile completion | `backend/express/src/students/dashboard/Profile_completion_tab/` |
| Organizations | `backend/express/src/students/dashboard/Organizations_tab/` |
| Applications | `backend/express/src/students/dashboard/Applications_tab/` |
| Activity logbook | `backend/express/src/students/dashboard/Activity_log_book_tab/` |
| Reviews & feedback | `backend/express/src/students/dashboard/Reviews_feedback_tab/` |
| Messages | `backend/express/src/students/dashboard/Messages_tab/` |
| Notifications | `backend/express/src/students/dashboard/Notifications_tab/` |
| Settings | `backend/express/src/students/dashboard/Settings_tab/` |

- Organization auth: `backend/express/src/organizations/` (files like `auth.routes.ts`, `auth.controller.ts`, `auth.service.ts`, `auth.schemas.ts`)
- Organization dashboard APIs: `backend/express/src/organizations/dashboard/`

> Note: backend folder names intentionally preserve the existing spelling/casing (e.g. `Activity_log_book_tab`, `Profile_completion_tab`). Do not rename them without updating imports and the root/feature docs.

## Work conventions

1. **One feature, one folder.** Tab-specific components, hooks, helpers, and types live inside that tab's folder. Only genuinely shared UI belongs in `frontend/src/components/`.
2. **Keep `.gitkeep` until the folder has real files.** Empty folders need `.gitkeep` so GitHub displays them. Once real code is added, `.gitkeep` is no longer required.
3. **Routing.** Add new pages to `frontend/src/router.ts` navigation helpers and `frontend/src/App.tsx`. Use the existing `Link` component (`frontend/src/components/Link.tsx`) for SPA navigation.
4. **Styling.** Use the existing Tailwind theme tokens/classes and match the auth and dashboard styling already present in the repo.
5. **API calls.** Frontend requests go through `frontend/src/services/` (`api.ts`, `authApi.ts`). Do not invent ad-hoc fetch wrappers inside pages.
6. **Backend.** Follow the existing Express split: `*.routes.ts` → `*.controller.ts` → `*.service.ts` with validation schemas and middleware (`validate`, `auth`). Register new routers in `backend/express/src/app.ts`.
7. **Database.** Add SQL changes as a new numbered migration in `database/supabase/` instead of editing existing migrations.
8. **Design references.** Put mockups/reference designs in `UIs/Student-UIs/` or `UIs/organization-UIs/`. Do not put production code there.
9. **Do not commit** `.env` files, secrets, `node_modules/`, `dist/`, or `.venv/`.
10. **Verify before finishing.** From `frontend/`: run `npm run build` and fix type/build errors. From `backend/express/`: run the available TypeScript build/lint checks if configured.
