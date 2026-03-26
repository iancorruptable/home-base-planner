import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { generateId } from '../utils/idGenerator';
import type { CalendarEntry } from '../types';
import type { CategoryType } from '../constants/colors';
import { CATEGORY_COLORS } from '../constants/colors';

export function useCalendarEntries(tabId: string | undefined) {
  const entries = useLiveQuery(
    () => (tabId ? db.calendarEntries.where('tabId').equals(tabId).toArray() : []),
    [tabId]
  ) ?? [];

  function getEntriesForDate(date: string) {
    return entries.filter((e) => e.date === date).sort((a, b) => a.order - b.order);
  }

  async function addEntry(data: {
    date: string;
    title: string;
    category: CategoryType;
    subtitle?: string;
    time?: string;
    content?: string;
  }) {
    if (!tabId) return;
    const dateEntries = entries.filter((e) => e.date === data.date);
    const entry: CalendarEntry = {
      id: generateId(),
      tabId,
      date: data.date,
      title: data.title,
      subtitle: data.subtitle,
      category: data.category,
      color: CATEGORY_COLORS[data.category],
      content: data.content ?? '',
      time: data.time,
      order: dateEntries.length,
      createdAt: new Date().toISOString(),
    };
    await db.calendarEntries.add(entry);
    return entry.id;
  }

  async function updateEntry(id: string, updates: Partial<CalendarEntry>) {
    if (updates.category && !updates.color) {
      updates.color = CATEGORY_COLORS[updates.category];
    }
    await db.calendarEntries.update(id, updates);
  }

  async function deleteEntry(id: string) {
    await db.calendarEntries.delete(id);
    await db.fileAttachments.where('parentId').equals(id).delete();
  }

  async function moveEntry(entryId: string, newDate: string) {
    await db.calendarEntries.update(entryId, { date: newDate });
  }

  async function duplicateEntry(id: string) {
    const entry = entries.find((e) => e.id === id);
    if (!entry) return;
    const dateEntries = entries.filter((e) => e.date === entry.date);
    const newEntry: CalendarEntry = {
      id: generateId(),
      tabId: entry.tabId,
      date: entry.date,
      title: `${entry.title} (copy)`,
      subtitle: entry.subtitle,
      category: entry.category,
      color: entry.color,
      content: entry.content,
      time: entry.time,
      order: dateEntries.length,
      createdAt: new Date().toISOString(),
    };
    await db.calendarEntries.add(newEntry);
  }

  return { entries, getEntriesForDate, addEntry, updateEntry, deleteEntry, moveEntry, duplicateEntry };
}
