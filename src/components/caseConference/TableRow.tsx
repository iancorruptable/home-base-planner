import { TableCell } from './TableCell';
import { ColorPicker } from '../shared/ColorPicker';
import { Expand, Trash2 } from 'lucide-react';
import type { ColumnDef, CaseConferenceRow } from '../../types';

interface TableRowProps {
  row: CaseConferenceRow;
  columns: ColumnDef[];
  onUpdateCell: (rowId: string, columnId: string, value: string) => void;
  onSetRowHighlight: (rowId: string, color: string | undefined) => void;
  onOpenDetail: (row: CaseConferenceRow) => void;
  onDelete: (id: string) => void;
}

export function DataTableRow({
  row,
  columns,
  onUpdateCell,
  onSetRowHighlight,
  onOpenDetail,
  onDelete,
}: TableRowProps) {
  return (
    <tr
      className="group"
      style={row.highlightColor ? { backgroundColor: row.highlightColor + '20' } : undefined}
    >
      {/* Row actions cell */}
      <td className="px-2 py-1.5 border-b border-border-light/60 w-[100px]">
        <div className="flex items-center gap-1">
          <ColorPicker
            value={row.highlightColor ?? '#FFFFFF'}
            onChange={(hex) => onSetRowHighlight(row.id, hex)}
          />
          <button
            onClick={() => onOpenDetail(row)}
            className="p-1.5 rounded-md bg-accent-light/30 text-accent hover:bg-accent-light/60 hover:text-text-primary transition-colors"
            title="View details"
          >
            <Expand size={14} />
          </button>
          <button
            onClick={() => onDelete(row.id)}
            className="p-1.5 rounded-md bg-[#E47575]/10 text-[#E47575] hover:bg-[#E47575]/25 transition-colors"
            title="Delete row"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </td>
      {columns.map((col) => {
        const cell = row.cells[col.id];
        // Apply column color as background tint
        const colBg = col.color ? col.color + '15' : undefined;
        return (
          <TableCell
            key={col.id}
            value={cell?.value ?? ''}
            bgColor={cell?.bgColor ?? colBg}
            onChange={(value) => onUpdateCell(row.id, col.id, value)}
          />
        );
      })}
    </tr>
  );
}
