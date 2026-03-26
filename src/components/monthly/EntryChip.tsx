import { useDraggable } from '@dnd-kit/core';
import { cn } from '../../utils/cn';
import type { CalendarEntry } from '../../types';

interface EntryChipProps {
  entry: CalendarEntry;
  onClick: () => void;
}

// Extract plain text from TipTap JSON for preview
function extractPlainText(jsonStr?: string): string {
  if (!jsonStr) return '';
  try {
    const doc = JSON.parse(jsonStr);
    const texts: string[] = [];
    function walk(node: { text?: string; content?: unknown[] }) {
      if (node.text) texts.push(node.text);
      if (node.content) (node.content as typeof node[]).forEach(walk);
    }
    walk(doc);
    return texts.join(' ').trim();
  } catch {
    return '';
  }
}

export function EntryChip({ entry, onClick }: EntryChipProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: entry.id,
    data: { entry },
  });

  const style = transform
    ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
    : undefined;

  const bodyPreview = extractPlainText(entry.content);

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      style={style}
      className={cn(
        'px-2 py-1.5 rounded-lg text-xs cursor-pointer',
        'hover:shadow-sm transition-shadow border border-transparent hover:border-white/50',
        isDragging && 'opacity-50 shadow-lg z-50'
      )}
      title={entry.title}
    >
      <div className="flex items-center gap-1.5">
        <span
          className="w-2.5 h-2.5 rounded-full shrink-0"
          style={{ backgroundColor: entry.color }}
        />
        <span className="truncate font-semibold text-text-primary">{entry.title}</span>
      </div>
      {entry.time && (
        <span className="text-[11px] text-text-muted ml-4 block">{entry.time}</span>
      )}
      {bodyPreview && (
        <p className="text-[11px] text-text-secondary ml-4 truncate mt-0.5 leading-tight">
          {bodyPreview}
        </p>
      )}
    </div>
  );
}
