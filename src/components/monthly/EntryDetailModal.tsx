import { useState, useEffect, useMemo } from 'react';
import { DetailModal } from '../shared/DetailModal';
import { RichTextEditor } from '../shared/RichTextEditor';
import { FileUpload, AttachmentPreview } from '../shared/FileUpload';
import { useFileAttachments } from '../../hooks/useFileUpload';
import { createObjectUrl, revokeObjectUrl } from '../../utils/blobHelpers';
import { CATEGORY_COLORS, CATEGORY_LABELS, type CategoryType } from '../../constants/colors';
import { Trash2, Copy } from 'lucide-react';
import type { CalendarEntry } from '../../types';

interface EntryDetailModalProps {
  entry: CalendarEntry | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (id: string, updates: Partial<CalendarEntry>) => void;
  onDelete: (id: string) => void;
  onDuplicate?: (id: string) => void;
}

const CATEGORIES = Object.entries(CATEGORY_LABELS) as [CategoryType, string][];

export function EntryDetailModal({ entry, isOpen, onClose, onUpdate, onDelete, onDuplicate }: EntryDetailModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryType>('note');
  const [time, setTime] = useState('');
  const [content, setContent] = useState('');

  const { attachments, addFiles, removeFile } = useFileAttachments(entry?.id, 'calendarEntry');

  useEffect(() => {
    if (entry) {
      setTitle(entry.title);
      setCategory(entry.category);
      setTime(entry.time ?? '');
      setContent(entry.content ?? '');
    }
  }, [entry]);

  const blobUrls = useMemo(() => {
    const urls: Record<string, string> = {};
    for (const a of attachments) {
      urls[a.id] = createObjectUrl(a.blob);
    }
    return urls;
  }, [attachments]);

  useEffect(() => {
    return () => {
      Object.values(blobUrls).forEach(revokeObjectUrl);
    };
  }, [blobUrls]);

  if (!entry) return null;

  function handleSave() {
    onUpdate(entry!.id, {
      title,
      category,
      color: CATEGORY_COLORS[category],
      time: time || undefined,
      content,
    });
    onClose();
  }

  return (
    <DetailModal isOpen={isOpen} onClose={onClose} title="Edit Entry" width="max-w-2xl">
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-text-secondary mb-1">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border-light focus:border-accent-light focus:outline-none text-sm"
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-text-secondary mb-1">Category</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCategory(key)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                    category === key
                      ? 'border-text-primary shadow-sm'
                      : 'border-border-light hover:border-accent-light'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: CATEGORY_COLORS[key] }}
                  />
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-1">Time</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="px-3 py-2 rounded-lg border border-border-light focus:border-accent-light focus:outline-none text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-secondary mb-1">Notes</label>
          <RichTextEditor content={content} onChange={setContent} />
        </div>

        {/* Attachments */}
        {attachments.length > 0 && (
          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-1">Attachments</label>
            <div className="flex flex-wrap gap-2">
              {attachments.map((a) => (
                <AttachmentPreview
                  key={a.id}
                  fileName={a.fileName}
                  mimeType={a.mimeType}
                  blobUrl={blobUrls[a.id]}
                  onRemove={() => removeFile(a.id)}
                  onOpen={() => {
                    const url = blobUrls[a.id];
                    if (url) window.open(url, '_blank');
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <FileUpload onFilesSelected={addFiles} compact />

        <div className="flex justify-between pt-2 border-t border-border-light">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onDelete(entry.id);
                onClose();
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#E47575] hover:bg-[#E47575]/10 transition-colors"
            >
              <Trash2 size={14} />
              Delete
            </button>
            {onDuplicate && (
              <button
                onClick={() => {
                  onDuplicate(entry.id);
                  onClose();
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-accent hover:bg-accent/10 transition-colors"
              >
                <Copy size={14} />
                Duplicate
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-text-secondary hover:bg-surface-alt transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-accent text-white hover:bg-accent/90 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </DetailModal>
  );
}
