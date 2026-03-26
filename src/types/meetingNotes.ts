export interface MeetingNote {
  id: string;
  tabId: string;
  title: string;
  date: string; // YYYY-MM-DD
  attendees: string;
  content: string; // TipTap JSON string
  order: number;
  createdAt: string;
}
