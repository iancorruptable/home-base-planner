import { useState, useMemo, useCallback } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import { DndContext, type DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { DayPanel } from './DayPanel';
import { TodoSection } from './TodoSection';
import { useWeeklyData } from '../../hooks/useWeeklyData';
import {
  getWeekKey,
  getWeekDays,
  formatDate,
  addWeeks,
  subWeeks,
  isToday,
} from '../../utils/dateHelpers';

interface WeeklyLayoutProps {
  tabId: string;
}

const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export function WeeklyLayout({ tabId }: WeeklyLayoutProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const weekKey = getWeekKey(currentDate);

  const weekDays = useMemo(() => getWeekDays(currentDate), [currentDate]);

  const { getNoteForDay, getTasksForDay, updateNote, todos, addTodo, addDayTask, toggleTodo, updateTodoText, deleteTodo, moveTaskToDay } =
    useWeeklyData(tabId, weekKey);

  const weekLabel = `${formatDate(weekDays[0], 'MMM d')} - ${formatDate(weekDays[4], 'MMM d, yyyy')}`;
  const currentWeekKey = getWeekKey(new Date());
  const isCurrentWeek = weekKey === currentWeekKey;

  // Bind weekKey at creation time so saves always target the correct week
  const makeOnChange = useCallback(
    (dayOfWeek: number, targetWeekKey: string) => {
      return (content: string) => updateNote(dayOfWeek, content, targetWeekKey);
    },
    [updateNote]
  );

  const makeAddDayTask = useCallback(
    (dayOfWeek: number) => {
      return (text: string) => addDayTask(dayOfWeek, text);
    },
    [addDayTask]
  );

  // DnD sensors - require 5px movement before drag starts
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  // Handle task drag-and-drop between days
  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const taskId = (active.data.current as { taskId?: string })?.taskId;
    if (!taskId) return;

    // over.id is like "day-1", "day-2", etc.
    const overIdStr = String(over.id);
    if (!overIdStr.startsWith('day-')) return;

    const newDayOfWeek = parseInt(overIdStr.replace('day-', ''), 10);
    if (isNaN(newDayOfWeek)) return;

    moveTaskToDay(taskId, newDayOfWeek);
  }

  return (
    <div className="p-6 max-w-[1400px] mx-auto flex flex-col" style={{ height: 'calc(100vh - 140px)' }}>
      {/* Week Navigation */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <button
          onClick={() => setCurrentDate((d) => subWeeks(d, 1))}
          className="p-3 rounded-xl hover:bg-surface-alt text-text-secondary hover:text-text-primary transition-colors"
        >
          <ChevronLeft size={22} />
        </button>
        {!isCurrentWeek && (
          <button
            onClick={() => setCurrentDate(new Date())}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-accent hover:bg-accent/10 transition-colors border border-accent/30"
            title="Go to current week"
          >
            <CalendarDays size={16} />
            Today
          </button>
        )}
        <h2
          className="text-2xl font-bold text-text-primary"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {weekLabel}
        </h2>
        <button
          onClick={() => setCurrentDate((d) => addWeeks(d, 1))}
          className="p-3 rounded-xl hover:bg-surface-alt text-text-secondary hover:text-text-primary transition-colors"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Weekly Grid with DnD context for task dragging */}
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-2 gap-5 flex-1 min-h-0">
          {/* Left column */}
          <div className="flex flex-col gap-4">
            {/* Weekly To-Do */}
            <div key={`${weekKey}-todo`} className="shrink-0 bg-white rounded-xl border border-border-light p-5">
              <TodoSection
                todos={todos}
                onAdd={addTodo}
                onToggle={toggleTodo}
                onUpdateText={updateTodoText}
                onDelete={deleteTodo}
              />
            </div>

            {[0, 1, 2].map((i) => {
              const dayOfWeek = i + 1;
              const note = getNoteForDay(dayOfWeek);
              const tasks = getTasksForDay(dayOfWeek);
              return (
                <div key={`${weekKey}-${dayOfWeek}`} className="flex-1 min-h-0">
                  <DayPanel
                    dayOfWeek={dayOfWeek}
                    dayName={DAY_NAMES[i]}
                    dateLabel={formatDate(weekDays[i], 'MMM d')}
                    content={note?.content ?? ''}
                    onChange={makeOnChange(dayOfWeek, weekKey)}
                    tasks={tasks}
                    onAddTask={makeAddDayTask(dayOfWeek)}
                    onToggleTask={toggleTodo}
                    onDeleteTask={deleteTodo}
                    isToday={isToday(weekDays[i])}
                  />
                </div>
              );
            })}
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4">
            {[3, 4].map((i) => {
              const dayOfWeek = i + 1;
              const note = getNoteForDay(dayOfWeek);
              const tasks = getTasksForDay(dayOfWeek);
              return (
                <div key={`${weekKey}-${dayOfWeek}`} className="flex-1 min-h-0">
                  <DayPanel
                    dayOfWeek={dayOfWeek}
                    dayName={DAY_NAMES[i]}
                    dateLabel={formatDate(weekDays[i], 'MMM d')}
                    content={note?.content ?? ''}
                    onChange={makeOnChange(dayOfWeek, weekKey)}
                    tasks={tasks}
                    onAddTask={makeAddDayTask(dayOfWeek)}
                    onToggleTask={toggleTodo}
                    onDeleteTask={deleteTodo}
                    isToday={isToday(weekDays[i])}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </DndContext>
    </div>
  );
}
