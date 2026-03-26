import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { generateId } from '../utils/idGenerator';

export function useMeetingNotes(tabId: string | undefined) {
  const notes = useLiveQuery(
    () => (tabId ? db.meetingNotes.where('tabId').equals(tabId).sortBy('order') : []),
    [tabId]
  ) ?? [];

  async function addNote(title: string) {
    if (!tabId) return;
    await db.meetingNotes.add({
      id: generateId(),
      tabId,
      title,
      date: new Date().toISOString().slice(0, 10),
      attendees: '',
      content: '',
      order: notes.length,
      createdAt: new Date().toISOString(),
    });
  }

  async function updateNote(id: string, updates: Record<string, unknown>) {
    await db.meetingNotes.update(id, updates);
  }

  async function deleteNote(id: string) {
    await db.fileAttachments.where('parentId').equals(id).delete();
    await db.meetingNotes.delete(id);
  }

  return { notes, addNote, updateNote, deleteNote };
}
