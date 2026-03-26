import { useState, useRef, useEffect } from 'react';
import { cn } from '../../utils/cn';

interface TableCellProps {
  value: string;
  bgColor?: string;
  onChange: (value: string) => void;
}

export function TableCell({ value, bgColor, onChange }: TableCellProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  useEffect(() => {
    setEditValue(value);
  }, [value]);

  function handleBlur() {
    setEditing(false);
    if (editValue !== value) {
      onChange(editValue);
    }
  }

  return (
    <td
      className={cn(
        'px-3 py-2 text-sm border-r border-b border-border-light/60 transition-colors',
        !editing && 'cursor-text hover:bg-surface-alt/30'
      )}
      style={{ backgroundColor: bgColor }}
      onClick={() => {
        if (!editing) {
          setEditValue(value);
          setEditing(true);
        }
      }}
    >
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
              setEditValue(value);
            }
          }}
          className="w-full bg-transparent outline-none text-sm"
        />
      ) : (
        <span className="block truncate min-h-[1.25rem]">{value}</span>
      )}
    </td>
  );
}
