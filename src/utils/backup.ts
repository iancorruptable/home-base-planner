import { db } from '../db/database';

interface BackupData {
  version: 1;
  exportedAt: string;
  tabs: unknown[];
  calendarEntries: unknown[];
  weeklyNotes: unknown[];
  todoItems: unknown[];
  departments: unknown[];
  policySections: unknown[];
  caseConferenceColumns: unknown[];
  caseConferenceRows: unknown[];
  meetingNotes: unknown[];
  savedEmails: unknown[];
  fileAttachments: Array<{
    id: string;
    parentId: string;
    parentType: string;
    fileName: string;
    mimeType: string;
    blobBase64: string;
    createdAt: string;
  }>;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      resolve(dataUrl.split(',')[1] ?? '');
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const byteString = atob(base64);
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  return new Blob([ab], { type: mimeType });
}

export async function exportBackup(): Promise<void> {
  const [
    tabs,
    calendarEntries,
    weeklyNotes,
    todoItems,
    departments,
    policySections,
    caseConferenceColumns,
    caseConferenceRows,
    meetingNotes,
    savedEmails,
    rawAttachments,
  ] = await Promise.all([
    db.tabs.toArray(),
    db.calendarEntries.toArray(),
    db.weeklyNotes.toArray(),
    db.todoItems.toArray(),
    db.departments.toArray(),
    db.policySections.toArray(),
    db.caseConferenceColumns.toArray(),
    db.caseConferenceRows.toArray(),
    db.meetingNotes.toArray(),
    db.savedEmails.toArray(),
    db.fileAttachments.toArray(),
  ]);

  // Convert blobs to base64 for JSON serialization
  const fileAttachments = await Promise.all(
    rawAttachments.map(async (a) => ({
      id: a.id,
      parentId: a.parentId,
      parentType: a.parentType,
      fileName: a.fileName,
      mimeType: a.mimeType,
      blobBase64: await blobToBase64(a.blob),
      createdAt: a.createdAt,
    }))
  );

  const backup: BackupData = {
    version: 1,
    exportedAt: new Date().toISOString(),
    tabs,
    calendarEntries,
    weeklyNotes,
    todoItems,
    departments,
    policySections,
    caseConferenceColumns,
    caseConferenceRows,
    meetingNotes,
    savedEmails,
    fileAttachments,
  };

  const json = JSON.stringify(backup, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `jeliza-planner-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function importBackup(file: File): Promise<{ success: boolean; message: string }> {
  try {
    const text = await file.text();
    const data = JSON.parse(text) as BackupData;

    if (!data.version || !data.tabs || !Array.isArray(data.tabs)) {
      return { success: false, message: 'Invalid backup file format.' };
    }

    // Clear existing data
    await db.transaction(
      'rw',
      [
        db.tabs,
        db.calendarEntries,
        db.weeklyNotes,
        db.todoItems,
        db.departments,
        db.policySections,
        db.caseConferenceColumns,
        db.caseConferenceRows,
        db.meetingNotes,
        db.savedEmails,
        db.fileAttachments,
      ],
      async () => {
        await db.tabs.clear();
        await db.calendarEntries.clear();
        await db.weeklyNotes.clear();
        await db.todoItems.clear();
        await db.departments.clear();
        await db.policySections.clear();
        await db.caseConferenceColumns.clear();
        await db.caseConferenceRows.clear();
        await db.meetingNotes.clear();
        await db.savedEmails.clear();
        await db.fileAttachments.clear();

        // Restore all tables
        if (data.tabs.length) await db.tabs.bulkAdd(data.tabs as never[]);
        if (data.calendarEntries.length) await db.calendarEntries.bulkAdd(data.calendarEntries as never[]);
        if (data.weeklyNotes.length) await db.weeklyNotes.bulkAdd(data.weeklyNotes as never[]);
        if (data.todoItems.length) await db.todoItems.bulkAdd(data.todoItems as never[]);
        if (data.departments.length) await db.departments.bulkAdd(data.departments as never[]);
        if (data.policySections.length) await db.policySections.bulkAdd(data.policySections as never[]);
        if (data.caseConferenceColumns.length) await db.caseConferenceColumns.bulkAdd(data.caseConferenceColumns as never[]);
        if (data.caseConferenceRows.length) await db.caseConferenceRows.bulkAdd(data.caseConferenceRows as never[]);
        if (data.meetingNotes?.length) await db.meetingNotes.bulkAdd(data.meetingNotes as never[]);
        if (data.savedEmails?.length) await db.savedEmails.bulkAdd(data.savedEmails as never[]);

        // Restore file attachments (convert base64 back to blobs)
        if (data.fileAttachments?.length) {
          const attachments = data.fileAttachments.map((a) => ({
            id: a.id,
            parentId: a.parentId,
            parentType: a.parentType,
            fileName: a.fileName,
            mimeType: a.mimeType,
            blob: base64ToBlob(a.blobBase64, a.mimeType),
            createdAt: a.createdAt,
          }));
          await db.fileAttachments.bulkAdd(attachments as never[]);
        }
      }
    );

    return {
      success: true,
      message: `Backup restored successfully! (${data.tabs.length} tabs, exported ${new Date(data.exportedAt).toLocaleDateString()})`,
    };
  } catch (err) {
    return {
      success: false,
      message: `Import failed: ${err instanceof Error ? err.message : 'Unknown error'}`,
    };
  }
}
