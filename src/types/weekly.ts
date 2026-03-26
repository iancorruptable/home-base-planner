export interface WeeklyNote {
  id: string;
  tabId: string;
  weekKey: string; // YYYY-MM-DD (Monday of the week)
  dayOfWeek: number; // 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri
  content: string; // TipTap JSON string
}

export interface TodoItem {
  id: string;
  tabId: string;
  weekKey: string;
  text: string;
  status: 'pending' | 'complete';
  order: number;
  dayOfWeek?: number; // undefined = weekly todo, 1-5 = day-specific task
}
