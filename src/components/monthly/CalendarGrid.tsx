import { DndContext, type DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { CalendarDayCell } from './CalendarDayCell';
import { getMonthDays, toDateString } from '../../utils/dateHelpers';
import type { CalendarEntry } from '../../types';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface CalendarGridProps {
  currentMonth: Date;
  entries: CalendarEntry[];
  getEntriesForDate: (date: string) => CalendarEntry[];
  onMoveEntry: (entryId: string, newDate: string) => void;
  onAddEntry: (date: string) => void;
  onOpenEntry: (entry: CalendarEntry) => void;
}

export function CalendarGrid({
  currentMonth,
  entries: _entries,
  getEntriesForDate,
  onMoveEntry,
  onAddEntry,
  onOpenEntry,
}: CalendarGridProps) {
  void _entries;
  const days = getMonthDays(currentMonth);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      onMoveEntry(active.id as string, over.id as string);
    }
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="rounded-2xl border border-border-light overflow-hidden bg-white shadow-sm">
        {/* Weekday headers */}
        <div className="grid grid-cols-7 border-b border-border-light bg-surface-alt/40">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="px-2 py-2.5 text-xs font-bold text-text-secondary text-center uppercase tracking-wider"
            >
              {day}
            </div>
          ))}
        </div>
        {/* Day grid */}
        <div className="grid grid-cols-7">
          {days.map((date) => {
            const dateStr = toDateString(date);
            return (
              <CalendarDayCell
                key={dateStr}
                date={date}
                dateStr={dateStr}
                currentMonth={currentMonth}
                entries={getEntriesForDate(dateStr)}
                onAddEntry={onAddEntry}
                onOpenEntry={onOpenEntry}
              />
            );
          })}
        </div>
      </div>
    </DndContext>
  );
}
