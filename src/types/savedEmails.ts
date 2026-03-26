export interface SavedEmail {
  id: string;
  tabId: string;
  label: string;
  sender: string;
  date: string; // YYYY-MM-DD
  notes: string; // TipTap JSON string
  order: number;
  createdAt: string;
}
