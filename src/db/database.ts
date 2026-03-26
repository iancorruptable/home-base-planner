import Dexie, { type Table } from 'dexie';
import type { TabRecord, CalendarEntry, WeeklyNote, TodoItem, Department, PolicySection, ColumnDef, CaseConferenceRow, FileAttachment, MeetingNote, SavedEmail } from '../types';

export class PlannerDB extends Dexie {
  tabs!: Table<TabRecord>;
  calendarEntries!: Table<CalendarEntry>;
  weeklyNotes!: Table<WeeklyNote>;
  todoItems!: Table<TodoItem>;
  departments!: Table<Department>;
  policySections!: Table<PolicySection>;
  caseConferenceColumns!: Table<ColumnDef>;
  caseConferenceRows!: Table<CaseConferenceRow>;
  fileAttachments!: Table<FileAttachment>;
  meetingNotes!: Table<MeetingNote>;
  savedEmails!: Table<SavedEmail>;

  constructor() {
    super('JelizaWorkPlanner');
    this.version(1).stores({
      tabs: 'id, order',
      calendarEntries: 'id, date, category, tabId',
      weeklyNotes: 'id, weekKey, dayOfWeek, tabId',
      todoItems: 'id, weekKey, tabId, order',
      departments: 'id, tabId, order',
      policySections: 'id, departmentId, tabId',
      caseConferenceColumns: 'id, tabId, order',
      caseConferenceRows: 'id, tabId, order',
      fileAttachments: 'id, parentId, parentType',
    });
    this.version(2).stores({
      tabs: 'id, order',
      calendarEntries: 'id, date, category, tabId',
      weeklyNotes: 'id, weekKey, dayOfWeek, tabId',
      todoItems: 'id, weekKey, tabId, order',
      departments: 'id, tabId, order',
      policySections: 'id, departmentId, tabId',
      caseConferenceColumns: 'id, tabId, order',
      caseConferenceRows: 'id, tabId, order',
      fileAttachments: 'id, parentId, parentType',
      meetingNotes: 'id, tabId, order',
      savedEmails: 'id, tabId, order',
    });
  }
}

export const db = new PlannerDB();
