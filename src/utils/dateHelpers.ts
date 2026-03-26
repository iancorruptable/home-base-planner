import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  getDay,
  isSameMonth,
  isSameDay,
  isToday,
} from 'date-fns';

export function getMonthDays(date: Date): Date[] {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  return eachDayOfInterval({ start: calStart, end: calEnd });
}

export function getWeekDays(date: Date): Date[] {
  const weekStart = startOfWeek(date, { weekStartsOn: 1 }); // Monday start
  const weekEnd = endOfWeek(date, { weekStartsOn: 1 });
  return eachDayOfInterval({ start: weekStart, end: weekEnd });
}

export function getWeekKey(date: Date): string {
  const weekStart = startOfWeek(date, { weekStartsOn: 1 });
  return format(weekStart, 'yyyy-MM-dd');
}

export function formatDate(date: Date, fmt: string): string {
  return format(date, fmt);
}

export function toDateString(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export {
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  getDay,
  isSameMonth,
  isSameDay,
  isToday,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  format,
};
