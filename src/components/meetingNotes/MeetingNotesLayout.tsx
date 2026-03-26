import { useState } from 'react';
import { Plus, FileText, Trash2, ChevronDown, ChevronRight, Users, Calendar } from 'lucide-react';
import { RichTextEditor } from '../shared/RichTextEditor';
import { FileUpload, AttachmentPreview } from '../shared/FileUpload';
import { useFileAttachments } from '../../hooks/useFileUpload';
import { useMeetingNotes } from '../../hooks/useMeetingNotes';
import { createObjectUrl } from '../../utils/blobHelpers';
import type { MeetingNote } from '../../types';

interface MeetingNotesLayoutProps {
  tabId: string;
}

export function MeetingNotesLayout({ tabId }: MeetingNotesLayoutProps) {
  const { notes, addNote, updateNote, deleteNote } = useMeetingNotes(tabId);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');

  function handleAdd() {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    addNote(trimmed);
    setNewTitle('');
  }

  return (
    <div className="p-8 max-w-[1100px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h2
          className="text-2xl font-bold text-text-primary"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Meeting Notes
        </h2>
      </div>

      {/* Add new note */}
      <div className="flex items-center gap-3 mb-6">
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(); }}
          placeholder="New meeting title..."
          className="flex-1 px-4 py-3 rounded-xl border border-border-light focus:border-accent-light focus:outline-none text-base bg-white"
        />
        <button
          onClick={handleAdd}
          disabled={!newTitle.trim()}
          className="flex items-center gap-2 px-5 py-3 rounded-xl text-base font-medium bg-accent text-white hover:bg-accent/90 transition-colors disabled:opacity-40"
        >
          <Plus size={18} />
          Add Meeting
        </button>
      </div>

      {/* Notes list */}
      <div className="space-y-3">
        {notes.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-text-muted">
            <FileText size={48} className="text-accent-light mb-4" />
            <p className="text-lg font-medium">No meeting notes yet</p>
            <p className="text-base">Add a meeting above to get started</p>
          </div>
        )}
        {notes.map((note) => (
          <MeetingNoteCard
            key={note.id}
            note={note}
            isExpanded={expandedId === note.id}
            onToggle={() => setExpandedId(expandedId === note.id ? null : note.id)}
            onUpdate={updateNote}
            onDelete={deleteNote}
          />
        ))}
      </div>
    </div>
  );
}

function MeetingNoteCard({
  note,
  isExpanded,
  onToggle,
  onUpdate,
  onDelete,
}: {
  note: MeetingNote;
  isExpanded: boolean;
  onToggle: () => void;
  onUpdate: (id: string, updates: Record<string, unknown>) => void;
  onDelete: (id: string) => void;
}) {
  const { attachments, addFiles, removeFile } = useFileAttachments(note.id, 'meetingNote');
  const blobUrls: Record<string, string> = {};
  for (const a of attachments) {
    blobUrls[a.id] = createObjectUrl(a.blob);
  }

  return (
    <div className="bg-white rounded-2xl border border-border-light shadow-sm overflow-hidden">
      {/* Header */}
      <div
        className="flex items-center gap-3 px-5 py-4 cursor-pointer hover:bg-surface-alt/30 transition-colors"
        onClick={onToggle}
      >
        {isExpanded ? (
          <ChevronDown size={20} className="text-accent shrink-0" />
        ) : (
          <ChevronRight size={20} className="text-text-muted shrink-0" />
        )}
        <div className="flex-1 min-w-0">
          <input
            value={note.title}
            onChange={(e) => onUpdate(note.id, { title: e.target.value })}
            onClick={(e) => e.stopPropagation()}
            className="font-semibold text-base text-text-primary bg-transparent border-none outline-none w-full hover:bg-surface-alt/40 rounded px-1 -ml-1"
          />
        </div>
        <span className="text-sm text-text-muted shrink-0">{note.date}</span>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(note.id); }}
          className="shrink-0 p-2 rounded-lg bg-[#E47575]/10 text-[#E47575] hover:bg-[#E47575]/25 transition-all"
          title="Delete meeting"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Expanded content */}
      {isExpanded && (
        <div className="px-5 pb-5 space-y-4 border-t border-border-light/60">
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div>
              <label className="flex items-center gap-1.5 text-sm font-semibold text-text-secondary mb-1.5">
                <Calendar size={14} />
                Date
              </label>
              <input
                type="date"
                value={note.date}
                onChange={(e) => onUpdate(note.id, { date: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-border-light focus:border-accent-light focus:outline-none text-base"
              />
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-sm font-semibold text-text-secondary mb-1.5">
                <Users size={14} />
                Attendees
              </label>
              <input
                value={note.attendees}
                onChange={(e) => onUpdate(note.id, { attendees: e.target.value })}
                placeholder="e.g. Jane, Bob, Sarah..."
                className="w-full px-4 py-2.5 rounded-lg border border-border-light focus:border-accent-light focus:outline-none text-base"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-text-secondary mb-1.5">Notes</label>
            <RichTextEditor
              content={note.content}
              onChange={(content) => onUpdate(note.id, { content })}
            />
          </div>

          {/* Attachments */}
          {attachments.length > 0 && (
            <div>
              <label className="block text-sm font-semibold text-text-secondary mb-1.5">Attachments</label>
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
        </div>
      )}
    </div>
  );
}
