import { TableHeaderCell } from './TableHeader';
import { DataTableRow } from './TableRow';
import type { ColumnDef, CaseConferenceRow } from '../../types';

interface DataTableProps {
  columns: ColumnDef[];
  rows: CaseConferenceRow[];
  onRenameColumn: (id: string, label: string) => void;
  onDeleteColumn: (id: string) => void;
  onSetColumnColor: (id: string, color: string | undefined) => void;
  onUpdateCell: (rowId: string, columnId: string, value: string) => void;
  onSetRowHighlight: (rowId: string, color: string | undefined) => void;
  onOpenDetail: (row: CaseConferenceRow) => void;
  onDeleteRow: (id: string) => void;
  sortColumnId?: string | null;
  sortDirection?: 'asc' | 'desc';
  onSort?: (columnId: string) => void;
}

export function DataTable({
  columns,
  rows,
  onRenameColumn,
  onDeleteColumn,
  onSetColumnColor,
  onUpdateCell,
  onSetRowHighlight,
  onOpenDetail,
  onDeleteRow,
  sortColumnId,
  sortDirection,
  onSort,
}: DataTableProps) {
  return (
    <div className="rounded-2xl border border-border-light overflow-hidden bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="px-1 py-2.5 bg-surface-alt/40 border-b border-r border-border-light w-[80px]" />
              {columns.map((col) => (
                <TableHeaderCell
                  key={col.id}
                  column={col}
                  onRename={onRenameColumn}
                  onDelete={onDeleteColumn}
                  onSetColor={onSetColumnColor}
                  isSorted={sortColumnId === col.id}
                  sortDirection={sortColumnId === col.id ? sortDirection : undefined}
                  onSort={onSort}
                />
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <DataTableRow
                key={row.id}
                row={row}
                columns={columns}
                onUpdateCell={onUpdateCell}
                onSetRowHighlight={onSetRowHighlight}
                onOpenDetail={onOpenDetail}
                onDelete={onDeleteRow}
              />
            ))}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-6 py-12 text-center text-base text-text-muted"
                >
                  No entries yet. Click "Add Row" to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
