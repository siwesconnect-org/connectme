/**
 * Frontend data contracts for the Student Activity Logbook tab.
 *
 * These types describe what the logbook UI needs. Backend field names may
 * differ; map them inside `services/activityLogbookApi.ts`.
 */

export type LogbookEntryType = 'daily' | 'weekly';

export type LogbookEntryStatus = 'submitted' | 'reviewed';

/**
 * Industrial supervisor feedback. This data is externally supplied and is
 * read-only in the student UI.
 */
export interface SupervisorFeedback {
  text: string;
  /** ISO date string for when the feedback was provided, when available. */
  providedAt: string | null;
  /** Supervisor name, when the backend supplies it. */
  supervisorName: string | null;
}

export interface ActivityLogbookEntry {
  id: string;
  /** Student ID this entry belongs to, when available. */
  studentId: string | null;
  /** Activity date in `YYYY-MM-DD` form. */
  activityDate: string;
  /** Human-readable reporting period, e.g. "16 December 2026" or "Week of 14–20 Dec 2026". */
  reportingPeriod: string;
  entryType: LogbookEntryType;
  /** Short heading for the entry. */
  title: string;
  tasksPerformed: string;
  skillsAcquired: string[];
  status: LogbookEntryStatus;
  supervisorFeedback: SupervisorFeedback | null;
  /** ISO date string. */
  createdAt: string;
  /** ISO date string. */
  updatedAt: string;
}

/** Data required from the signed-in student session. */
export interface LogbookStudentInput {
  id: string;
}

/** Form values used to create a new entry. */
export interface NewLogbookEntryInput {
  activityDate: string;
  entryType: LogbookEntryType;
  tasksPerformed: string;
  skillsAcquired: string[];
  /** Optional heading; the service derives one from the tasks when omitted. */
  title?: string;
}
