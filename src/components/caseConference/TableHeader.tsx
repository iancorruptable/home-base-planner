import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';
import { ColorPicker } from '../shared/ColorPicker';
import type { ColumnDef } from '../../types';

interface TableHeaderProps {
  column: ColumnDef;
  onRename: (id: string, label: string) => void;
  onDelete: (id: string) => void;
  onSetColor: (id: string, color: string | undefined) => void;
  isSorted?: boolean;
  sortDirection?: 'asc' | 'desc';
  onSort?: (columnId: string) => void;
}

export function TableHeaderCell({ column, onRename, onDelete, onSetColor, isSorted, sortDirection, onSort }: TableHeaderProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(column.label);
  const inputRef = useRef<HTMLInputElement>(null);
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  function handleBlur() {
    setEditing(false);
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== column.label) {
      onRename(column.id, trimmed);
    } else {
      setEditValue(column.label);
    }
  }

  const bgStyle = column.color ? { backgroundColor: column.color + '30' } : undefined;

  return (
    <th
      className="px-3 py-2.5 text-left text-sm font-bold text-text-secondary uppercase tracking-wider bg-surface-alt/40 border-b border-r border-border-light group relative"
      style={{ minWidth: column.width, ...bgStyle }}
    >
      <div className="flex items-center gap-1">
        {editing ? (
          <input
            ref={inputRef}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleBlur();
              if (e.key === 'Escape') {
                setEditing(false);
                setEditValue(column.label);
              }
            }}
            className="bg-transparent outline-none border-b border-accent-light text-sm font-bold uppercase w-full"
          />
        ) : (
          <span
            onClick={() => {
              // Delay sort to distinguish from double-click (rename)
              if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
              clickTimerRef.current = setTimeout(() => {
                onSort?.(column.id);
              }, 250);
            }}
            onDoubleClick={() => {
              // Cancel the pending sort click
              if (clickTimerRef.current) {
                clearTimeout(clickTimerRef.current);
                clickTimerRef.current = undefined;
              }
              setEditValue(column.label);
              setEditing(true);
            }}
            className="cursor-pointer flex-1 select-none flex items-center gap-1"
          >
            {column.label}
            {isSorted && (
              <span className="text-accent text-[10px]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
            )}
          </span>
        )}
        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-all">
          <ColorPicker
            value={column.color ?? '#FFFFFF'}
            onChange={(hex) => onSetColor(column.id, hex)}
          />
          <button
            onClick={() => onDelete(column.id)}
            className="p-1 rounded-md bg-[#E47575]/10 text-[#E47575] hover:bg-[#E47575]/25 transition-all"
            title="Delete column"
          >
            <X size={12} />
          </button>
        </div>
      </div>
    </th>
  );
}
