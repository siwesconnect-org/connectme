# Student Dashboard — Agent Instructions

This folder owns the student dashboard UI. Place code for each tab inside that tab's own folder under `frontend/src/students/dashboard/`:

| Tab | Folder |
| --- | --- |
| Overview | `Overview_tab/` |
| Profile completion | `Profile_Completion_tab/` |
| Organizations | `Organizations_tab/` |
| Applications | `Applications_tab/` |
| Activity logbook | `Activity_Logbook_tab/` |
| Reviews & feedback | `Reviews_and_feedback_tab/` |
| Messages | `Messages_tab/` |
| Notifications | `Notifications_tab/` |
| Settings | `Settings_tab/` |

Rules:

- Put tab-specific components, hooks, helpers, and types inside the respective tab folder. Do not create loose tab files in `frontend/src/students/` or `frontend/src/`.
- Shared UI primitives belong in `frontend/src/components/`; shared API/state helpers belong in `frontend/src/services/`.
- The dashboard shell (`dashboard.tsx`) wires the tabs together and handles auth/redirect checks. Keep tab implementation out of the shell.
- Keep the existing folder names exactly as written above. Do not rename/move folders without updating imports and `AGENTS.md`.
- Each empty folder has a `.gitkeep` so GitHub shows it. Leave `.gitkeep` in place until the folder contains real files.
- Follow the root `AGENTS.md` for styling, routing, API, and verification rules.
