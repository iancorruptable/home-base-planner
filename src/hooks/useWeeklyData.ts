import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { generateId } from '../utils/idGenerator';
import type { WeeklyNote } from '../types';

export function useWeeklyData(tabId: string | undefined, weekKey: string) {
  const notes = useLiveQuery(
    () =>
      tabId
        ? db.weeklyNotes
            .where('[tabId+weekKey]')
            .equals([tabId, weekKey])
            .toArray()
            .catch(() =>
              db.weeklyNotes
                .where('tabId')
                .equals(tabId)
                .filter((n) => n.weekKey === weekKey)
                .toArray()
            )
        : [],
    [tabId, weekKey]
  ) ?? [];

  const allTodos = useLiveQuery(
    () =>
      tabId
        ? db.todoItems
            .where('tabId')
            .equals(tabId)
            .filter((t) => t.weekKey === weekKey)
            .sortBy('order')
        : [],
    [tabId, weekKey]
  ) ?? [];

  // Weekly-level todos (no dayOfWeek)
  const todos = allTodos.filter((t) => !t.dayOfWeek);

  // Day-level tasks grouped by dayOfWeek
  function getTasksForDay(dayOfWeek: number) {
    return allTodos
      .filter((t) => t.dayOfWeek === dayOfWeek)
      .map((t) => ({ id: t.id, text: t.text, done: t.status === 'complete' }));
  }

  function getNoteForDay(dayOfWeek: number): WeeklyNote | undefined {
    return notes.find((n) => n.dayOfWeek === dayOfWeek);
  }

  // updateNote queries the DB directly to avoid closure staleness issues.
  async function updateNote(dayOfWeek: number, content: string, targetWeekKey: string) {
    if (!tabId) return;

    let existing: WeeklyNote | undefined;
    try {
      existing = await db.weeklyNotes
        .where('[tabId+weekKey]')
        .equals([tabId, targetWeekKey])
        .filter((n) => n.dayOfWeek === dayOfWeek)
        .first();
    } catch {
      existing = await db.weeklyNotes
        .filter(
          (n) => n.tabId === tabId && n.weekKey === targetWeekKey && n.dayOfWeek === dayOfWeek
        )
        .first();
    }

    if (existing) {
      await db.weeklyNotes.update(existing.id, { content });
    } else {
      await db.weeklyNotes.add({
        id: generateId(),
        tabId,
        weekKey: targetWeekKey,
        dayOfWeek,
        content,
      });
    }
  }

  async function addTodo(text: string) {
    if (!tabId) return;
    await db.todoItems.add({
      id: generateId(),
      tabId,
      weekKey,
      text,
      status: 'pending',
      order: todos.length,
    });
  }

  async function addDayTask(dayOfWeek: number, text: string) {
    if (!tabId) return;
    const dayTasks = allTodos.filter((t) => t.dayOfWeek === dayOfWeek);
    await db.todoItems.add({
      id: generateId(),
      tabId,
      weekKey,
      text,
      status: 'pending',
      order: dayTasks.length,
      dayOfWeek,
    });
  }

  async function toggleTodo(id: string) {
    const todo = allTodos.find((t) => t.id === id);
    if (todo) {
      await db.todoItems.update(id, {
        status: todo.status === 'pending' ? 'complete' : 'pending',
      });
    }
  }

  async function updateTodoText(id: string, text: string) {
    await db.todoItems.update(id, { text });
  }

  async function deleteTodo(id: string) {
    await db.todoItems.delete(id);
  }

  async function moveTaskToDay(taskId: string, newDayOfWeek: number) {
    await db.todoItems.update(taskId, { dayOfWeek: newDayOfWeek });
  }

  return {
    notes,
    todos,
    getNoteForDay,
    getTasksForDay,
    updateNote,
    addTodo,
    addDayTask,
    toggleTodo,
    updateTodoText,
    deleteTodo,
    moveTaskToDay,
  };
}
