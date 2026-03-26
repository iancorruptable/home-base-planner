import { DetailModal } from '../shared/DetailModal';
import { RichTextEditor } from '../shared/RichTextEditor';
import { FileUpload } from '../shared/FileUpload';
import { AttachmentList } from '../policy/AttachmentList';
import { useFileAttachments } from '../../hooks/useFileUpload';
import type { CaseConferenceRow, ColumnDef } from '../../types';

interface RowDetailModalProps {
  row: CaseConferenceRow | null;
  columns: ColumnDef[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateCell: (rowId: string, columnId: string, value: string) => void;
  onUpdateDetail: (rowId: string, content: string) => void;
}

export function RowDetailModal({
  row,
  columns,
  isOpen,
  onClose,
  onUpdateCell,
  onUpdateDetail,
}: RowDetailModalProps) {
  const { attachments, addFiles, removeFile } = useFileAttachments(
    row?.id,
    'caseConferenceRow'
  );

  if (!row) return null;

  return (
    <DetailModal isOpen={isOpen} onClose={onClose} title="Case Details" width="max-w-2xl">
      <div className="space-y-4">
        {/* Cell values as a form */}
        <div className="grid grid-cols-2 gap-3">
          {columns.map((col) => (
            <div key={col.id}>
              <label className="block text-xs font-semibold text-text-secondary mb-1">
                {col.label}
              </label>
              <input
                value={row.cells[col.id]?.value ?? ''}
                onChange={(e) => onUpdateCell(row.id, col.id, e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border-light focus:border-accent-light focus:outline-none text-sm"
              />
            </div>
          ))}
        </div>

        {/* Rich text notes */}
        <div>
          <label className="block text-xs font-semibold text-text-secondary mb-1">Notes</label>
          <RichTextEditor
            content={row.detailContent ?? ''}
            onChange={(content) => onUpdateDetail(row.id, content)}
          />
        </div>

        <AttachmentList attachments={attachments} onRemove={removeFile} />
        <FileUpload onFilesSelected={addFiles} compact />
      </div>
    </DetailModal>
  );
}
