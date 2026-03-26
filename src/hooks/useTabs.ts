import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { generateId } from '../utils/idGenerator';
import type { TabRecord, TabType } from '../types';

export function useTabs() {
  const tabs = useLiveQuery(() => db.tabs.orderBy('order').toArray(), []) ?? [];

  async function addTab(label: string, type: TabType) {
    const maxOrder = tabs.length > 0 ? Math.max(...tabs.map((t) => t.order)) : -1;
    await db.tabs.add({
      id: generateId(),
      label,
      type,
      order: maxOrder + 1,
      createdAt: new Date().toISOString(),
    });
  }

  async function renameTab(id: string, label: string) {
    await db.tabs.update(id, { label });
  }

  async function deleteTab(id: string) {
    await db.tabs.delete(id);
  }

  async function reorderTabs(reordered: TabRecord[]) {
    await db.transaction('rw', db.tabs, async () => {
      for (let i = 0; i < reordered.length; i++) {
        await db.tabs.update(reordered[i].id, { order: i });
      }
    });
  }

  return { tabs, addTab, renameTab, deleteTab, reorderTabs };
}
