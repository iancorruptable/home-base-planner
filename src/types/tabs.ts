export type TabType = 'monthly' | 'weekly' | 'policy' | 'caseConference' | 'meetingNotes' | 'savedEmails' | 'placeholder';

export interface TabRecord {
  id: string;
  label: string;
  type: TabType;
  order: number;
  createdAt: string;
}
