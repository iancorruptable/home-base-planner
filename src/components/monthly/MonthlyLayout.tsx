import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import { CalendarGrid } from './CalendarGrid';
import { AddEntryForm } from './AddEntryForm';
import { EntryDetailModal } from './EntryDetailModal';
import { useCalendarEntries } from '../../hooks/useCalendarEntries';
import { formatDate, addMonths, subMonths, startOfMonth, endOfMonth, isSameMonth } from '../../utils/dateHelpers';
import { getMonthDecorations } from '../../constants/monthDecorations';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../../constants/colors';
import type { CalendarEntry } from '../../types';
import type { CategoryType } from '../../constants/colors';

interface MonthlyLayoutProps {
  tabId: string;
}

export function MonthlyLayout({ tabId }: MonthlyLayoutProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [addDate, setAddDate] = useState<string | null>(null);
  const [selectedEntry, setSelectedEntry] = useState<CalendarEntry | null>(null);

  const { entries, getEntriesForDate, addEntry, updateEntry, deleteEntry, moveEntry, duplicateEntry } =
    useCalendarEntries(tabId);

  const deco = getMonthDecorations(currentMonth.getMonth());
  const isCurrentMonth = isSameMonth(currentMonth, new Date());

  // Filter entries to current month only, then group by category for side panels
  const grouped = useMemo(() => {
    const monthStart_ = formatDate(startOfMonth(currentMonth), 'yyyy-MM-dd');
    const monthEnd_ = formatDate(endOfMonth(currentMonth), 'yyyy-MM-dd');
    const monthEntries = entries.filter((e) => e.date >= monthStart_ && e.date <= monthEnd_);

    const groups: Record<CategoryType, CalendarEntry[]> = {
      caseConference: [],
      meeting: [],
      note: [],
      orientation: [],
    };
    for (const e of monthEntries) {
      if (groups[e.category]) {
        groups[e.category].push(e);
      }
    }
    return groups;
  }, [entries, currentMonth]);

  // Left side: case conference + notes, Right side: meetings + orientations
  const leftCategories: CategoryType[] = ['caseConference', 'note'];
  const rightCategories: CategoryType[] = ['meeting', 'orientation'];

  function handleAddEntry(data: {
    date: string;
    title: string;
    category: CategoryType;
    time?: string;
    content?: string;
  }) {
    addEntry(data);
  }

  return (
    <div className="p-6 max-w-[1600px] mx-auto">
      {/* Month Navigation with decorations */}
      <div className="flex items-center justify-center gap-3 mb-4">
        <button
          onClick={() => setCurrentMonth((d) => subMonths(d, 1))}
          className="p-3 rounded-xl hover:bg-surface-alt text-text-secondary hover:text-text-primary transition-colors"
        >
          <ChevronLeft size={22} />
        </button>
        {!isCurrentMonth && (
          <button
            onClick={() => setCurrentMonth(new Date())}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-accent hover:bg-accent/10 transition-colors border border-accent/30"
            title="Go to current month"
          >
            <CalendarDays size={16} />
            Today
          </button>
        )}
        <h2
          className="text-2xl font-bold text-text-primary flex items-center gap-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          <span className="text-xl">{deco.left}</span>
          <span>{formatDate(currentMonth, 'MMMM yyyy')}</span>
          <span className="text-xl">{deco.right}</span>
        </h2>
        <button
          onClick={() => setCurrentMonth((d) => addMonths(d, 1))}
          className="p-3 rounded-xl hover:bg-surface-alt text-text-secondary hover:text-text-primary transition-colors"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Calendar Legend */}
      <div className="flex items-center justify-center gap-5 mb-4">
        {(Object.entries(CATEGORY_LABELS) as [CategoryType, string][]).map(([key, label]) => (
          <div key={key} className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[key] }} />
            <span className="text-sm text-text-secondary">{label}</span>
          </div>
        ))}
      </div>

      {/* Main content: Side panels + Calendar */}
      <div className="flex gap-4">
        {/* Left side panel */}
        <EventSidePanel
          categories={leftCategories}
          grouped={grouped}
          onOpenEntry={setSelectedEntry}
        />

        {/* Calendar Grid */}
        <div className="flex-1 min-w-0">
          <CalendarGrid
            currentMonth={currentMonth}
            entries={entries}
            getEntriesForDate={getEntriesForDate}
            onMoveEntry={moveEntry}
            onAddEntry={(date) => setAddDate(date)}
            onOpenEntry={(entry) => setSelectedEntry(entry)}
          />
        </div>

        {/* Right side panel */}
        <EventSidePanel
          categories={rightCategories}
          grouped={grouped}
          onOpenEntry={setSelectedEntry}
        />
      </div>

      {/* Add Entry Modal */}
      <AddEntryForm
        isOpen={!!addDate}
        onClose={() => setAddDate(null)}
        date={addDate ?? ''}
        onSubmit={handleAddEntry}
      />

      {/* Entry Detail Modal */}
      <EntryDetailModal
        entry={selectedEntry}
        isOpen={!!selectedEntry}
        onClose={() => setSelectedEntry(null)}
        onUpdate={updateEntry}
        onDelete={deleteEntry}
        onDuplicate={duplicateEntry}
      />
    </div>
  );
}

function EventSidePanel({
  categories,
  grouped,
  onOpenEntry,
}: {
  categories: CategoryType[];
  grouped: Record<CategoryType, CalendarEntry[]>;
  onOpenEntry: (entry: CalendarEntry) => void;
}) {
  const hasAny = categories.some((cat) => grouped[cat].length > 0);

  return (
    <div className="w-[200px] shrink-0 space-y-3">
      {categories.map((cat) => {
        const items = grouped[cat];
        return (
          <div key={cat}>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: CATEGORY_COLORS[cat] }}
              />
              <span className="text-sm font-semibold text-text-secondary">
                {CATEGORY_LABELS[cat]}
              </span>
              <span className="text-xs text-text-muted ml-auto">{items.length}</span>
            </div>
            <div className="space-y-1">
              {items.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => onOpenEntry(entry)}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-surface-alt/60 transition-colors border border-border-light/40"
                  style={{ borderLeftColor: entry.color, borderLeftWidth: 3 }}
                >
                  <div className="font-medium text-text-primary truncate">{entry.title}</div>
                  {entry.time && (
                    <div className="text-xs text-text-muted">{entry.time}</div>
                  )}
                  <div className="text-xs text-text-muted">{entry.date}</div>
                </button>
              ))}
            </div>
          </div>
        );
      })}
      {!hasAny && (
        <p className="text-xs text-text-muted/50 text-center pt-4 italic">No events</p>
      )}
    </div>
  );
}
