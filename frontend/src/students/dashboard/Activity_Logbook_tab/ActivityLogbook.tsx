import { useCallback } from 'react';
import type { ActivityLogbookEntry, LogbookStudentInput } from './types';
import { useActivityLogbook } from './useActivityLogbook';
import { LogbookIntro } from './components/LogbookIntro';
import { NewEntryForm } from './components/NewEntryForm';
import { PreviousEntries } from './components/PreviousEntries';

type ActivityLogbookProps = {
  student: LogbookStudentInput;
};

export function ActivityLogbook({ student }: ActivityLogbookProps) {
  const { status, entries, error, retry, appendEntry } = useActivityLogbook(student.id);

  const handleNewEntry = useCallback(() => {
    const form = document.getElementById('logbook-entry-form');
    const dateInput = document.getElementById('logbook-date');
    form?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (dateInput instanceof HTMLInputElement) {
      dateInput.focus({ preventScroll: true });
    }
  }, []);

  const handleCreated = useCallback(
    (entry: ActivityLogbookEntry) => {
      appendEntry(entry);
    },
    [appendEntry],
  );

  return (
    <div className="space-y-5">
      <LogbookIntro onNewEntry={handleNewEntry} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
        <div className="min-w-0">
          <NewEntryForm studentId={student.id} onCreated={handleCreated} />
        </div>
        <div className="min-w-0">
          <PreviousEntries
            status={status}
            entries={entries}
            error={error}
            onRetry={retry}
            onNewEntry={handleNewEntry}
          />
        </div>
      </div>
    </div>
  );
}
