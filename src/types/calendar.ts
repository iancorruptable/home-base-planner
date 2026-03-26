import type { CategoryType } from '../constants/colors';

export interface CalendarEntry {
  id: string;
  tabId: string;
  date: string; // YYYY-MM-DD
  title: string;
  subtitle?: string;
  category: CategoryType;
  color: string;
  content?: string; // TipTap JSON string
  time?: string;
  order: number;
  createdAt: string;
}
