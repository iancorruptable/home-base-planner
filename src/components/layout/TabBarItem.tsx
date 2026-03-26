import { useState, useRef, useEffect } from 'react';
import { cn } from '../../utils/cn';
import type { TabRecord } from '../../types';

interface TabBarItemProps {
  tab: TabRecord;
  isActive: boolean;
  onClick: () => void;
  onRename: (id: string, label: string) => void;
}

export function TabBarItem({ tab, isActive, onClick, onRename }: TabBarItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(tab.label);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  function handleDoubleClick() {
    setEditValue(tab.label);
    setEditing(true);
  }

  function handleBlur() {
    setEditing(false);
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== tab.label) {
      onRename(tab.id, trimmed);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') {
      handleBlur();
    } else if (e.key === 'Escape') {
      setEditing(false);
      setEditValue(tab.label);
    }
  }

  return (
    <button
      onClick={onClick}
      onDoubleClick={handleDoubleClick}
      className={cn(
        'relative px-5 py-3 text-[15px] font-semibold rounded-t-xl transition-all duration-200 whitespace-nowrap shrink-0',
        'hover:bg-white/60',
        isActive
          ? 'bg-white text-text-primary shadow-sm border border-border-light border-b-transparent -mb-px z-10'
          : 'text-text-secondary hover:text-text-primary'
      )}
    >
      {editing ? (
        <input
          ref={inputRef}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="bg-transparent outline-none border-b border-accent text-sm font-semibold text-center w-24"
          onClick={(e) => e.stopPropagation()}
        />
      ) : (
        tab.label
      )}
    </button>
  );
}
