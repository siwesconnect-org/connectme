/**
 * Student Activity Logbook data boundary.
 *
 * IMPORTANT: Backend logbook endpoints do not exist yet. Until they do, this
 * module resolves async DEVELOPMENT FIXTURES and keeps entries created during
 * the browser session in memory. Nothing here is persisted to a server.
 *
 * When the backend is ready:
 * - replace `fetchLogbookEntries` with a call through `apiRequest` (from `./api`)
 * - replace `createLogbookEntry` with an authenticated POST through `apiRequest`
 * - replace `fetchSupervisorFeedback` with the supervisor feedback endpoint
 * - remove the fixtures and the in-memory store
 *
 * No logbook component needs to change; keep the exported function signatures.
 */
import type {
  ActivityLogbookEntry,
  LogbookEntryType,
  LogbookStudentInput,
  NewLogbookEntryInput,
  SupervisorFeedback,
} from '../students/dashboard/Activity_Logbook_tab/types';
import { deriveEntryTitle, formatReportingPeriod, sortEntriesNewestFirst } from '../students/dashboard/Activity_Logbook_tab/format';

/** Indicates the logbook is currently backed by local development fixtures. */
export const ACTIVITY_LOGBOOK_USES_DEV_FIXTURE = true;

const FIXTURE_DELAY_MS = 450;
const SAVE_DELAY_MS = 600;

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

/* -------------------------------------------------------------------------- */
/* Development fixtures (replace when backend endpoints are available)        */
/* -------------------------------------------------------------------------- */

function fixtureEntries(): ActivityLogbookEntry[] {
  return [
    {
      id: 'fixture-logbook-3',
      studentId: null,
      activityDate: '2026-12-16',
      reportingPeriod: '16 December 2026',
      entryType: 'daily',
      title: 'Frontend development practice',
      tasksPerformed:
        'Built responsive interface components and reviewed JavaScript functions.',
      skillsAcquired: ['JavaScript', 'UI Design'],
      status: 'reviewed',
      supervisorFeedback: {
        text: 'Good progress. Keep practising accessibility.',
        providedAt: '2026-12-17T10:00:00.000Z',
        supervisorName: null,
      },
      createdAt: '2026-12-16T16:30:00.000Z',
      updatedAt: '2026-12-17T10:00:00.000Z',
    },
    {
      id: 'fixture-logbook-2',
      studentId: null,
      activityDate: '2026-12-15',
      reportingPeriod: '15 December 2026',
      entryType: 'daily',
      title: 'Data cleaning exercise',
      tasksPerformed: 'Cleaned a sample dataset and created a simple analysis report.',
      skillsAcquired: ['Python', 'Data Analysis'],
      status: 'reviewed',
      supervisorFeedback: {
        text: 'Well done.',
        providedAt: '2026-12-16T09:15:00.000Z',
        supervisorName: null,
      },
      createdAt: '2026-12-15T15:45:00.000Z',
      updatedAt: '2026-12-16T09:15:00.000Z',
    },
    {
      id: 'fixture-logbook-1',
      studentId: null,
      activityDate: '2026-12-14',
      reportingPeriod: '14 December 2026',
      entryType: 'daily',
      title: 'Team collaboration session',
      tasksPerformed: 'Worked with the team on a small web project.',
      skillsAcquired: ['Teamwork', 'Communication'],
      status: 'submitted',
      supervisorFeedback: null,
      createdAt: '2026-12-14T14:20:00.000Z',
      updatedAt: '2026-12-14T14:20:00.000Z',
    },
  ];
}

let fixtureStore: ActivityLogbookEntry[] = fixtureEntries();
let nextFixtureId = 1;

function cloneEntry(entry: ActivityLogbookEntry): ActivityLogbookEntry {
  return {
    ...entry,
    skillsAcquired: [...entry.skillsAcquired],
    supervisorFeedback: entry.supervisorFeedback ? { ...entry.supervisorFeedback } : null,
  };
}

/* -------------------------------------------------------------------------- */
/* Public boundary                                                            */
/* -------------------------------------------------------------------------- */

/** Retrieves the student's logbook entries, newest first, with embedded feedback. */
export async function fetchLogbookEntries(
  input: LogbookStudentInput,
): Promise<ActivityLogbookEntry[]> {
  await wait(FIXTURE_DELAY_MS);

  // TODO(backend integration): replace with `apiRequest` for the real student's entries.
  // Fixtures use `studentId: null` so they are shared by any signed-in student.
  const entries = fixtureStore.filter(
    (entry) => entry.studentId === null || entry.studentId === input.id,
  );
  return sortEntriesNewestFirst(entries.map(cloneEntry));
}

/** Creates a new entry. Session-only until the backend endpoint exists. */
export async function createLogbookEntry(
  input: LogbookStudentInput,
  values: NewLogbookEntryInput,
): Promise<ActivityLogbookEntry> {
  const tasksPerformed = values.tasksPerformed.trim();
  if (!values.activityDate) {
    throw new Error('Select the date of the activity.');
  }
  if (!tasksPerformed) {
    throw new Error('Describe the tasks you performed.');
  }
  const skillsAcquired = values.skillsAcquired
    .map((skill) => skill.trim())
    .filter((skill, index, list) => skill.length > 0 && list.indexOf(skill) === index);
  if (skillsAcquired.length === 0) {
    throw new Error('Add at least one skill acquired.');
  }

  await wait(SAVE_DELAY_MS);

  const now = new Date().toISOString();
  const entryType: LogbookEntryType = values.entryType === 'weekly' ? 'weekly' : 'daily';
  const entry: ActivityLogbookEntry = {
    id: `local-logbook-${Date.now()}-${nextFixtureId++}`,
    studentId: input.id,
    activityDate: values.activityDate,
    reportingPeriod: formatReportingPeriod(entryType, values.activityDate),
    entryType,
    title: values.title?.trim() || deriveEntryTitle(tasksPerformed),
    tasksPerformed,
    skillsAcquired,
    status: 'submitted',
    supervisorFeedback: null,
    createdAt: now,
    updatedAt: now,
  };

  // TODO(backend integration): POST through `apiRequest` and return the saved record.
  fixtureStore = [entry, ...fixtureStore];
  return cloneEntry(entry);
}

/**
 * Retrieves supervisor feedback for a single entry.
 * Feedback is external, read-only data and is never editable in the student UI.
 */
export async function fetchSupervisorFeedback(
  entryId: string,
): Promise<SupervisorFeedback | null> {
  // TODO(backend integration): replace with the supervisor feedback endpoint.
  const entry = fixtureStore.find((item) => item.id === entryId);
  return entry?.supervisorFeedback ? { ...entry.supervisorFeedback } : null;
}
