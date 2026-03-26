import { useState } from 'react';
import { EditorContent } from '@tiptap/react';
import { useDroppable } from '@dnd-kit/core';
import { EditorToolbar } from '../shared/EditorToolbar';
import { useRichEditor } from '../../hooks/useRichEditor';
import { DraggableTask } from './DraggableTask';
import { Plus } from 'lucide-react';

export interface DayTask {
  id: string;
  text: string;
  done: boolean;
}

interface DayPanelProps {
  dayOfWeek: number;
  dayName: string;
  dateLabel: string;
  content: string;
  onChange: (content: string) => void;
  tasks: DayTask[];
  onAddTask: (text: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  isToday?: boolean;
}

export function DayPanel({ dayOfWeek, dayName, dateLabel, content, onChange, tasks, onAddTask, onToggleTask, onDeleteTask, isToday: isTodayProp }: DayPanelProps) {
  const [newTask, setNewTask] = useState('');
  const { editor, saveStatus } = useRichEditor({ content, onChange, debounceMs: 800, minHeight: '60px' });

  // Make this panel a drop target for tasks
  const { setNodeRef, isOver } = useDroppable({ id: `day-${dayOfWeek}` });

  function handleAddTask() {
    const trimmed = newTask.trim();
    if (!trimmed) return;
    onAddTask(trimmed);
    setNewTask('');
  }

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col h-full bg-white rounded-xl border overflow-hidden transition-colors ${
        isOver ? 'border-accent bg-accent-light/10' : isTodayProp ? 'border-accent ring-2 ring-accent/20' : 'border-border-light'
      }`}
    >
      {/* ZONE 1: Fixed day header — never scrolls */}
      <div className={`flex items-center justify-between px-4 py-2.5 border-b border-border-light shrink-0 ${isTodayProp ? 'bg-accent/10' : 'bg-surface-alt/40'}`}>
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-text-primary">{dayName}</h3>
          {isTodayProp && (
            <span className="text-[10px] font-bold uppercase tracking-wider bg-accent text-white px-1.5 py-0.5 rounded-full">Today</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {saveStatus === 'saving' && (
            <span className="text-[10px] text-text-muted animate-pulse">Saving...</span>
          )}
          {saveStatus === 'saved' && (
            <span className="text-[10px] text-accent">✓ Saved</span>
          )}
          <span className="text-sm text-text-muted">{dateLabel}</span>
        </div>
      </div>

      {/* ZONE 2: Fixed toolbar — never scrolls */}
      <div className="shrink-0 border-b border-border-light/60">
        <EditorToolbar editor={editor} compact />
      </div>

      {/* ZONE 3: Scrollable editor content — only this part scrolls */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <EditorContent editor={editor} />
      </div>

      {/* ZONE 4: Fixed tasks section — never scrolls, pinned at bottom */}
      <div className="shrink-0 border-t border-border-light/60 px-3 py-2 bg-surface-alt/20 max-h-[140px] overflow-y-auto">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">Tasks</span>
          <span className="text-xs text-text-muted">{tasks.filter(t => t.done).length}/{tasks.length}</span>
        </div>

        {/* Task items - draggable */}
        <div className="space-y-0.5 mb-1.5">
          {tasks.map((task) => (
            <DraggableTask
              key={task.id}
              task={task}
              onToggle={onToggleTask}
              onDelete={onDeleteTask}
            />
          ))}
        </div>

        {/* Add task input */}
        <div className="flex items-center gap-2">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleAddTask(); }}
            placeholder="Add task..."
            className="flex-1 px-2.5 py-1 rounded-lg border border-border-light/60 focus:border-accent-light focus:outline-none text-sm bg-white"
          />
          <button
            onClick={handleAddTask}
            disabled={!newTask.trim()}
            className="p-1.5 rounded-lg bg-accent/80 text-white hover:bg-accent transition-colors disabled:opacity-30"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
