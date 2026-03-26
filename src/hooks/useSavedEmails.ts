import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { generateId } from '../utils/idGenerator';

export function useSavedEmails(tabId: string | undefined) {
  const emails = useLiveQuery(
    () => (tabId ? db.savedEmails.where('tabId').equals(tabId).sortBy('order') : []),
    [tabId]
  ) ?? [];

  async function addEmail(label: string) {
    if (!tabId) return;
    await db.savedEmails.add({
      id: generateId(),
      tabId,
      label,
      sender: '',
      date: new Date().toISOString().slice(0, 10),
      notes: '',
      order: emails.length,
      createdAt: new Date().toISOString(),
    });
  }

  async function updateEmail(id: string, updates: Record<string, unknown>) {
    await db.savedEmails.update(id, updates);
  }

  async function deleteEmail(id: string) {
    await db.fileAttachments.where('parentId').equals(id).delete();
    await db.savedEmails.delete(id);
  }

  return { emails, addEmail, updateEmail, deleteEmail };
}
