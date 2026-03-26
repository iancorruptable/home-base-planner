import { useState, useMemo } from 'react';
import { Columns3, Rows3, Download } from 'lucide-react';
import { DataTable } from './DataTable';
import { RowDetailModal } from './RowDetailModal';
import { useCaseConference } from '../../hooks/useCaseConference';
import { exportCaseConferenceCsv } from '../../utils/csvExport';
import type { CaseConferenceRow } from '../../types';

interface CaseConferenceLayoutProps {
  tabId: string;
}

export function CaseConferenceLayout({ tabId }: CaseConferenceLayoutProps) {
  const [selectedRow, setSelectedRow] = useState<CaseConferenceRow | null>(null);
  const [addingColumn, setAddingColumn] = useState(false);
  const [newColumnName, setNewColumnName] = useState('');
  const [sortColumnId, setSortColumnId] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const {
    columns,
    rows,
    addColumn,
    renameColumn,
    setColumnColor,
    deleteColumn,
    addRow,
    updateCell,
    setRowHighlight,
    updateRowDetail,
    deleteRow,
  } = useCaseConference(tabId);

  function handleAddColumn() {
    const trimmed = newColumnName.trim();
    if (trimmed) {
      addColumn(trimmed);
      setNewColumnName('');
      setAddingColumn(false);
    }
  }

  function handleSort(columnId: string) {
    if (sortColumnId === columnId) {
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else {
        // Third click clears sort
        setSortColumnId(null);
        setSortDirection('asc');
      }
    } else {
      setSortColumnId(columnId);
      setSortDirection('asc');
    }
  }

  const sortedRows = useMemo(() => {
    if (!sortColumnId) return rows;
    return rows.slice().sort((a, b) => {
      const aVal = a.cells[sortColumnId]?.value ?? '';
      const bVal = b.cells[sortColumnId]?.value ?? '';
      const cmp = aVal.localeCompare(bVal, undefined, { numeric: true, sensitivity: 'base' });
      return sortDirection === 'asc' ? cmp : -cmp;
    });
  }, [rows, sortColumnId, sortDirection]);

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2
          className="text-2xl font-bold text-text-primary"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Case Conference
        </h2>
        <div className="flex items-center gap-2">
          {addingColumn ? (
            <div className="flex items-center gap-1">
              <input
                value={newColumnName}
                onChange={(e) => setNewColumnName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddColumn();
                  if (e.key === 'Escape') setAddingColumn(false);
                }}
                autoFocus
                placeholder="Column name..."
                className="px-4 py-2 rounded-lg border border-border-light focus:border-accent-light focus:outline-none text-base"
              />
              <button
                onClick={handleAddColumn}
                className="px-4 py-2 rounded-lg text-base bg-accent text-white hover:bg-accent/90"
              >
                Add
              </button>
              <button
                onClick={() => setAddingColumn(false)}
                className="px-4 py-2 rounded-lg text-base text-text-secondary hover:bg-surface-alt"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setAddingColumn(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-base font-medium text-text-secondary hover:text-text-primary hover:bg-surface-alt border border-border-light transition-colors"
            >
              <Columns3 size={16} />
              Add Column
            </button>
          )}
          <button
            onClick={addRow}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-base font-medium bg-accent text-white hover:bg-accent/90 transition-colors"
          >
            <Rows3 size={16} />
            Add Row
          </button>
          <button
            onClick={() => exportCaseConferenceCsv(columns, sortedRows)}
            disabled={rows.length === 0}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-base font-medium text-text-secondary hover:text-text-primary hover:bg-surface-alt border border-border-light transition-colors disabled:opacity-40"
            title="Export as CSV"
          >
            <Download size={16} />
            CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        rows={sortedRows}
        onRenameColumn={renameColumn}
        onDeleteColumn={deleteColumn}
        onSetColumnColor={setColumnColor}
        onUpdateCell={updateCell}
        onSetRowHighlight={setRowHighlight}
        onOpenDetail={setSelectedRow}
        onDeleteRow={deleteRow}
        sortColumnId={sortColumnId}
        sortDirection={sortDirection}
        onSort={handleSort}
      />

      {/* Row Detail Modal */}
      <RowDetailModal
        row={selectedRow}
        columns={columns}
        isOpen={!!selectedRow}
        onClose={() => setSelectedRow(null)}
        onUpdateCell={updateCell}
        onUpdateDetail={updateRowDetail}
      />
    </div>
  );
}
