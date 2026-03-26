import { useState } from 'react';
import { Plus, Mail, Trash2, ChevronDown, ChevronRight, Tag, User, Calendar, Paperclip } from 'lucide-react';
import { RichTextEditor } from '../shared/RichTextEditor';
import { FileUpload, AttachmentPreview } from '../shared/FileUpload';
import { useFileAttachments } from '../../hooks/useFileUpload';
import { useSavedEmails } from '../../hooks/useSavedEmails';
import { createObjectUrl } from '../../utils/blobHelpers';
import type { SavedEmail } from '../../types';

interface SavedEmailsLayoutProps {
  tabId: string;
}

export function SavedEmailsLayout({ tabId }: SavedEmailsLayoutProps) {
  const { emails, addEmail, updateEmail, deleteEmail } = useSavedEmails(tabId);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [newLabel, setNewLabel] = useState('');

  function handleAdd() {
    const trimmed = newLabel.trim();
    if (!trimmed) return;
    addEmail(trimmed);
    setNewLabel('');
  }

  return (
    <div className="p-8 max-w-[1100px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h2
          className="text-2xl font-bold text-text-primary"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Saved Emails
        </h2>
      </div>

      {/* Add new email */}
      <div className="flex items-center gap-3 mb-6">
        <input
          value={newLabel}
          onChange={(e) => setNewLabel(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(); }}
          placeholder="Email subject / label..."
          className="flex-1 px-4 py-3 rounded-xl border border-border-light focus:border-accent-light focus:outline-none text-base bg-white"
        />
        <button
          onClick={handleAdd}
          disabled={!newLabel.trim()}
          className="flex items-center gap-2 px-5 py-3 rounded-xl text-base font-medium bg-accent text-white hover:bg-accent/90 transition-colors disabled:opacity-40"
        >
          <Plus size={18} />
          Save Email
        </button>
      </div>

      {/* Emails list */}
      <div className="space-y-3">
        {emails.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-text-muted">
            <Mail size={48} className="text-accent-light mb-4" />
            <p className="text-lg font-medium">No saved emails yet</p>
            <p className="text-base">Add an email above to get started</p>
          </div>
        )}
        {emails.map((email) => (
          <SavedEmailCard
            key={email.id}
            email={email}
            isExpanded={expandedId === email.id}
            onToggle={() => setExpandedId(expandedId === email.id ? null : email.id)}
            onUpdate={updateEmail}
            onDelete={deleteEmail}
          />
        ))}
      </div>
    </div>
  );
}

function SavedEmailCard({
  email,
  isExpanded,
  onToggle,
  onUpdate,
  onDelete,
}: {
  email: SavedEmail;
  isExpanded: boolean;
  onToggle: () => void;
  onUpdate: (id: string, updates: Record<string, unknown>) => void;
  onDelete: (id: string) => void;
}) {
  const { attachments, addFiles, removeFile } = useFileAttachments(email.id, 'savedEmail');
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
        <Mail size={18} className="text-[#A8C1D6] shrink-0" />
        <div className="flex-1 min-w-0">
          <input
            value={email.label}
            onChange={(e) => onUpdate(email.id, { label: e.target.value })}
            onClick={(e) => e.stopPropagation()}
            className="font-semibold text-base text-text-primary bg-transparent border-none outline-none w-full hover:bg-surface-alt/40 rounded px-1 -ml-1"
          />
        </div>
        {attachments.length > 0 && (
          <span className="flex items-center gap-1 text-sm text-text-muted shrink-0">
            <Paperclip size={14} />
            {attachments.length}
          </span>
        )}
        <span className="text-sm text-text-muted shrink-0">{email.date}</span>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(email.id); }}
          className="shrink-0 p-2 rounded-lg bg-[#E47575]/10 text-[#E47575] hover:bg-[#E47575]/25 transition-all"
          title="Delete email"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Expanded content */}
      {isExpanded && (
        <div className="px-5 pb-5 space-y-4 border-t border-border-light/60">
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div>
              <label className="flex items-center gap-1.5 text-sm font-semibold text-text-secondary mb-1.5">
                <Tag size={14} />
                Label
              </label>
              <input
                value={email.label}
                onChange={(e) => onUpdate(email.id, { label: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-border-light focus:border-accent-light focus:outline-none text-base"
              />
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-sm font-semibold text-text-secondary mb-1.5">
                <User size={14} />
                Sender
              </label>
              <input
                value={email.sender}
                onChange={(e) => onUpdate(email.id, { sender: e.target.value })}
                placeholder="Who sent this..."
                className="w-full px-4 py-2.5 rounded-lg border border-border-light focus:border-accent-light focus:outline-none text-base"
              />
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-sm font-semibold text-text-secondary mb-1.5">
                <Calendar size={14} />
                Date
              </label>
              <input
                type="date"
                value={email.date}
                onChange={(e) => onUpdate(email.id, { date: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-border-light focus:border-accent-light focus:outline-none text-base"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-text-secondary mb-1.5">Notes</label>
            <RichTextEditor
              content={email.notes}
              onChange={(notes) => onUpdate(email.id, { notes })}
            />
          </div>

          {/* Attachments - prominent for emails */}
          <div>
            <label className="block text-sm font-semibold text-text-secondary mb-1.5">
              Attachments
            </label>
            {attachments.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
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
            )}
            <FileUpload onFilesSelected={addFiles} />
          </div>
        </div>
      )}
    </div>
  );
}
