import { db } from './database';
import { generateId } from '../utils/idGenerator';
import type { TabRecord, Department, ColumnDef } from '../types';

const DEFAULT_TABS: Omit<TabRecord, 'id' | 'createdAt'>[] = [
  { label: 'Monthly Layout', type: 'monthly', order: 0 },
  { label: 'Weekly Layout', type: 'weekly', order: 1 },
  { label: 'Policy & Procedure', type: 'policy', order: 2 },
  { label: 'Case Conference', type: 'caseConference', order: 3 },
  { label: 'Meeting Notes', type: 'meetingNotes', order: 4 },
  { label: 'Saved Emails', type: 'savedEmails', order: 5 },
];

const DEFAULT_DEPARTMENTS = [
  'Intake',
  'Med Recs',
  'Nursing',
  'Therapy',
  'Parent',
  'Billing',
];

const DEFAULT_COLUMNS = [
  'Name',
  'Admit Date',
  'Department',
  'Status',
  'Discharge Date',
  'Notes',
];

let seedPromise: Promise<void> | null = null;

export function seedDatabase(): Promise<void> {
  if (!seedPromise) {
    seedPromise = doSeed();
  }
  return seedPromise;
}

async function doSeed() {
  await db.transaction(
    'rw',
    [db.tabs, db.departments, db.policySections, db.caseConferenceColumns],
    async () => {
      const tabCount = await db.tabs.count();
      if (tabCount > 0) {
        // Migrate: if old "Tab 5" placeholder exists, update it
        const allTabs = await db.tabs.toArray();
        const tab5 = allTabs.find((t) => t.type === 'placeholder' && t.label === 'Tab 5');
        if (tab5) {
          await db.tabs.update(tab5.id, { label: 'Meeting Notes', type: 'meetingNotes' });
        }
        // Add Saved Emails tab if it doesn't exist
        const hasEmails = allTabs.some((t) => t.type === 'savedEmails');
        if (!hasEmails) {
          const maxOrder = Math.max(...allTabs.map((t) => t.order));
          await db.tabs.add({
            id: generateId(),
            label: 'Saved Emails',
            type: 'savedEmails',
            order: maxOrder + 1,
            createdAt: new Date().toISOString(),
          });
        }
        return;
      }

      const now = new Date().toISOString();
      const tabs: TabRecord[] = DEFAULT_TABS.map((t) => ({
        ...t,
        id: generateId(),
        createdAt: now,
      }));

      await db.tabs.bulkAdd(tabs);

      // Seed departments for the policy tab
      const policyTab = tabs.find((t) => t.type === 'policy');
      if (policyTab) {
        const departments: Department[] = DEFAULT_DEPARTMENTS.map((name, i) => ({
          id: generateId(),
          tabId: policyTab.id,
          name,
          order: i,
          isExpanded: false,
        }));
        await db.departments.bulkAdd(departments);

        for (const dept of departments) {
          await db.policySections.add({
            id: generateId(),
            departmentId: dept.id,
            tabId: policyTab.id,
            title: 'General',
            content: '',
            order: 0,
            updatedAt: now,
          });
        }
      }

      // Seed columns for case conference tab
      const ccTab = tabs.find((t) => t.type === 'caseConference');
      if (ccTab) {
        const columns: ColumnDef[] = DEFAULT_COLUMNS.map((label, i) => ({
          id: generateId(),
          tabId: ccTab.id,
          label,
          width: 150,
          order: i,
        }));
        await db.caseConferenceColumns.bulkAdd(columns);
      }
    }
  );
}
