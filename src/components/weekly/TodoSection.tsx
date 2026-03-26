import { useState } from 'react';
import { TodoItemRow } from './TodoItem';
import { Plus, ListTodo } from 'lucide-react';
import type { TodoItem } from '../../types';

interface TodoSectionProps {
  todos: TodoItem[];
  onAdd: (text: string) => void;
  onToggle: (id: string) => void;
  onUpdateText: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

export function TodoSection({ todos, onAdd, onToggle, onUpdateText, onDelete }: TodoSectionProps) {
  const [newText, setNewText] = useState('');

  function handleAdd() {
    const trimmed = newText.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setNewText('');
  }

  const pending = todos.filter((t) => t.status === 'pending');
  const completed = todos.filter((t) => t.status === 'complete');

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-3">
        <ListTodo size={16} className="text-accent" />
        <h3 className="text-sm font-bold text-text-primary">Weekly To-Do</h3>
        <span className="text-xs text-text-muted ml-auto">
          {completed.length}/{todos.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-0.5 mb-2">
        {pending.map((todo) => (
          <TodoItemRow
            key={todo.id}
            id={todo.id}
            text={todo.text}
            status={todo.status}
            onToggle={onToggle}
            onUpdateText={onUpdateText}
            onDelete={onDelete}
          />
        ))}
        {completed.map((todo) => (
          <TodoItemRow
            key={todo.id}
            id={todo.id}
            text={todo.text}
            status={todo.status}
            onToggle={onToggle}
            onUpdateText={onUpdateText}
            onDelete={onDelete}
          />
        ))}
      </div>

      {/* Add new todo */}
      <div className="flex items-center gap-2 pt-2 border-t border-border-light">
        <input
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleAdd();
          }}
          placeholder="Add a task..."
          className="flex-1 px-3 py-2 rounded-lg border border-border-light focus:border-accent-light focus:outline-none text-sm bg-white"
        />
        <button
          onClick={handleAdd}
          disabled={!newText.trim()}
          className="p-2 rounded-lg bg-accent text-white hover:bg-accent/90 transition-colors disabled:opacity-40"
        >
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}
