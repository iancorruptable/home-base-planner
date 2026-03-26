import { useDraggable } from '@dnd-kit/core';
import { Circle, CheckCircle2, X, GripVertical } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { DayTask } from './DayPanel';

interface DraggableTaskProps {
  task: DayTask;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function DraggableTask({ task, onToggle, onDelete }: DraggableTaskProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `task-${task.id}`,
    data: { taskId: task.id },
  });

  const style = transform
    ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'flex items-center gap-1.5 py-1 px-1 rounded-lg hover:bg-surface-alt/30 group',
        isDragging && 'opacity-50 shadow-lg z-50 bg-white'
      )}
    >
      {/* Drag handle */}
      <button
        {...listeners}
        {...attributes}
        className="shrink-0 cursor-grab active:cursor-grabbing text-text-muted/40 hover:text-text-muted transition-colors"
        title="Drag to move to another day"
      >
        <GripVertical size={14} />
      </button>

      <button onClick={() => onToggle(task.id)} className="shrink-0">
        {task.done ? (
          <CheckCircle2 size={15} className="text-accent" />
        ) : (
          <Circle size={15} className="text-border hover:text-accent-light transition-colors" />
        )}
      </button>
      <span className={cn(
        'flex-1 text-sm truncate',
        task.done && 'line-through text-text-muted'
      )}>
        {task.text}
      </span>
      <button
        onClick={() => onDelete(task.id)}
        className="shrink-0 p-0.5 rounded bg-[#E47575]/10 text-[#E47575] hover:bg-[#E47575]/25 transition-all"
      >
        <X size={12} />
      </button>
    </div>
  );
}
