import { RichTextEditor } from '../shared/RichTextEditor';
import { FileUpload } from '../shared/FileUpload';
import { AttachmentList } from './AttachmentList';
import { useFileAttachments } from '../../hooks/useFileUpload';
import { FileText } from 'lucide-react';
import type { PolicySection } from '../../types';

interface SectionEditorProps {
  section: PolicySection | null;
  onUpdateContent: (id: string, content: string) => void;
}

export function SectionEditor({ section, onUpdateContent }: SectionEditorProps) {
  const { attachments, addFiles, removeFile } = useFileAttachments(
    section?.id,
    'policySection'
  );

  if (!section) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-text-muted gap-3">
        <FileText size={40} className="text-border" />
        <p className="text-sm">Select a section to start editing</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl space-y-4" key={section.id}>
      <div className="flex items-center justify-between">
        <h2
          className="text-lg font-bold text-text-primary"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {section.title}
        </h2>
        <span className="text-xs text-text-muted">
          Last edited: {new Date(section.updatedAt).toLocaleDateString()}
        </span>
      </div>

      <RichTextEditor
        content={section.content}
        onChange={(content) => onUpdateContent(section.id, content)}
        debounceMs={1000}
      />

      <AttachmentList attachments={attachments} onRemove={removeFile} />

      <FileUpload onFilesSelected={addFiles} />
    </div>
  );
}
