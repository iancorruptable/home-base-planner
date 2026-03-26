import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { generateId } from '../utils/idGenerator';
import { fileToBlob } from '../utils/blobHelpers';
import type { ParentType, FileAttachment } from '../types';

export function useFileAttachments(parentId: string | undefined, parentType: ParentType) {
  const attachments = useLiveQuery(
    () => (parentId ? db.fileAttachments.where('parentId').equals(parentId).toArray() : []),
    [parentId]
  ) ?? [];

  async function addFiles(files: File[]) {
    if (!parentId) return;
    for (const file of files) {
      const blob = await fileToBlob(file);
      const attachment: FileAttachment = {
        id: generateId(),
        parentId,
        parentType,
        fileName: file.name,
        mimeType: file.type,
        blob,
        createdAt: new Date().toISOString(),
      };
      await db.fileAttachments.add(attachment);
    }
  }

  async function removeFile(id: string) {
    await db.fileAttachments.delete(id);
  }

  return { attachments, addFiles, removeFile };
}
