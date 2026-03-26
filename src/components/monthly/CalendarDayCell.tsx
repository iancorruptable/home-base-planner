import { useDroppable } from '@dnd-kit/core';
import { cn } from '../../utils/cn';
import { isToday, isSameMonth } from '../../utils/dateHelpers';
import { EntryChip } from './EntryChip';
import { Plus } from 'lucide-react';
import type { CalendarEntry } from '../../types';

interface CalendarDayCellProps {
  date: Date;
  dateStr: string;
  currentMonth: Date;
  entries: CalendarEntry[];
  onAddEntry: (date: string) => void;
  onOpenEntry: (entry: CalendarEntry) => void;
}

export function CalendarDayCell({
  date,
  dateStr,
  currentMonth,
  entries,
  onAddEntry,
  onOpenEntry,
}: CalendarDayCellProps) {
  const { setNodeRef, isOver } = useDroppable({ id: dateStr });
  const inMonth = isSameMonth(date, currentMonth);
  const today = isToday(date);
  const dayNum = date.getDate();

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'min-h-[110px] p-1.5 border-r border-b border-border-light/60 transition-colors group',
        !inMonth && 'bg-surface-alt/30',
        isOver && 'bg-accent-light/15'
      )}
    >
      <div className="flex items-center justify-between mb-1">
        <span
          className={cn(
            'text-xs font-semibold w-6 h-6 flex items-center justify-center rounded-full',
            today && 'bg-accent text-white',
            !today && inMonth && 'text-text-primary',
            !today && !inMonth && 'text-text-muted'
          )}
        >
          {dayNum}
        </span>
        <button
          onClick={() => onAddEntry(dateStr)}
          className="p-1 rounded-md bg-accent-light/30 text-accent hover:bg-accent-light/60 hover:text-text-primary opacity-40 group-hover:opacity-100 transition-all"
        >
          <Plus size={14} />
        </button>
      </div>
      <div className="space-y-0.5">
        {entries.slice(0, 4).map((entry) => (
          <EntryChip key={entry.id} entry={entry} onClick={() => onOpenEntry(entry)} />
        ))}
        {entries.length > 4 && (
          <span className="text-[10px] text-text-muted pl-1">
            +{entries.length - 4} more
          </span>
        )}
      </div>
    </div>
  );
}
