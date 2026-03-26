import { useState, useRef, useEffect } from 'react';
import { Circle, CheckCircle2, X } from 'lucide-react';
import { cn } from '../../utils/cn';

interface TodoItemProps {
  id: string;
  text: string;
  status: 'pending' | 'complete';
  onToggle: (id: string) => void;
  onUpdateText: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItemRow({ id, text, status, onToggle, onUpdateText, onDelete }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  function handleBlur() {
    setEditing(false);
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== text) {
      onUpdateText(id, trimmed);
    } else {
      setEditValue(text);
    }
  }

  return (
    <div className="group flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-surface-alt/50 transition-colors">
      <button onClick={() => onToggle(id)} className="shrink-0">
        {status === 'complete' ? (
          <CheckCircle2 size={18} className="text-accent" />
        ) : (
          <Circle size={18} className="text-border hover:text-accent-light transition-colors" />
        )}
      </button>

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
              setEditValue(text);
            }
          }}
          className="flex-1 bg-transparent outline-none text-sm border-b border-accent-light"
        />
      ) : (
        <span
          onClick={() => setEditing(true)}
          className={cn(
            'flex-1 text-sm cursor-text',
            status === 'complete' && 'line-through text-text-muted'
          )}
        >
          {text}
        </span>
      )}

      <button
        onClick={() => onDelete(id)}
        className="shrink-0 p-1 rounded-md bg-[#E47575]/10 text-[#E47575] hover:bg-[#E47575]/25 transition-all"
        title="Delete task"
      >
        <X size={14} />
      </button>
    </div>
  );
}
