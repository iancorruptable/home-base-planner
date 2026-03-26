import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { generateId } from '../utils/idGenerator';

export function useCaseConference(tabId: string | undefined) {
  const columns = useLiveQuery(
    () => (tabId ? db.caseConferenceColumns.where('tabId').equals(tabId).sortBy('order') : []),
    [tabId]
  ) ?? [];

  const rows = useLiveQuery(
    () => (tabId ? db.caseConferenceRows.where('tabId').equals(tabId).sortBy('order') : []),
    [tabId]
  ) ?? [];

  async function addColumn(label: string) {
    if (!tabId) return;
    await db.caseConferenceColumns.add({
      id: generateId(),
      tabId,
      label,
      width: 150,
      order: columns.length,
    });
  }

  async function renameColumn(id: string, label: string) {
    await db.caseConferenceColumns.update(id, { label });
  }

  async function setColumnColor(id: string, color: string | undefined) {
    await db.caseConferenceColumns.update(id, { color });
  }

  async function deleteColumn(id: string) {
    await db.caseConferenceColumns.delete(id);
    // Also remove this column's data from all rows
    for (const row of rows) {
      const newCells = { ...row.cells };
      delete newCells[id];
      await db.caseConferenceRows.update(row.id, { cells: newCells });
    }
  }

  async function addRow() {
    if (!tabId) return;
    const cells: Record<string, { value: string }> = {};
    for (const col of columns) {
      cells[col.id] = { value: '' };
    }
    await db.caseConferenceRows.add({
      id: generateId(),
      tabId,
      cells,
      order: rows.length,
    });
  }

  async function updateCell(rowId: string, columnId: string, value: string) {
    const row = rows.find((r) => r.id === rowId);
    if (!row) return;
    const newCells = { ...row.cells };
    newCells[columnId] = { ...newCells[columnId], value };
    await db.caseConferenceRows.update(rowId, { cells: newCells });
  }

  async function setCellColor(rowId: string, columnId: string, bgColor: string | undefined) {
    const row = rows.find((r) => r.id === rowId);
    if (!row) return;
    const newCells = { ...row.cells };
    newCells[columnId] = { ...newCells[columnId], bgColor };
    await db.caseConferenceRows.update(rowId, { cells: newCells });
  }

  async function setRowHighlight(rowId: string, color: string | undefined) {
    await db.caseConferenceRows.update(rowId, { highlightColor: color });
  }

  async function updateRowDetail(rowId: string, content: string) {
    await db.caseConferenceRows.update(rowId, { detailContent: content });
  }

  async function deleteRow(id: string) {
    await db.fileAttachments.where('parentId').equals(id).delete();
    await db.caseConferenceRows.delete(id);
  }

  return {
    columns,
    rows,
    addColumn,
    renameColumn,
    setColumnColor,
    deleteColumn,
    addRow,
    updateCell,
    setCellColor,
    setRowHighlight,
    updateRowDetail,
    deleteRow,
  };
}
