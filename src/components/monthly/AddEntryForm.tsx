import { useState } from 'react';
import { DetailModal } from '../shared/DetailModal';
import { RichTextEditor } from '../shared/RichTextEditor';
import type { CategoryType } from '../../constants/colors';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../../constants/colors';

interface AddEntryFormProps {
  isOpen: boolean;
  onClose: () => void;
  date: string;
  onSubmit: (data: {
    date: string;
    title: string;
    category: CategoryType;
    time?: string;
    content?: string;
  }) => void;
}

const CATEGORIES = Object.entries(CATEGORY_LABELS) as [CategoryType, string][];

export function AddEntryForm({ isOpen, onClose, date, onSubmit }: AddEntryFormProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryType>('note');
  const [time, setTime] = useState('');
  const [content, setContent] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({
      date,
      title: title.trim(),
      category,
      time: time || undefined,
      content: content || undefined,
    });
    setTitle('');
    setTime('');
    setContent('');
    setCategory('note');
    onClose();
  }

  return (
    <DetailModal isOpen={isOpen} onClose={onClose} title="New Entry" width="max-w-2xl">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-text-secondary mb-1">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border-light focus:border-accent-light focus:outline-none text-sm"
            placeholder="Entry title..."
            autoFocus
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-secondary mb-1">Category</label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  category === key
                    ? 'border-text-primary shadow-sm'
                    : 'border-border-light hover:border-accent-light'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: CATEGORY_COLORS[key] }}
                />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-secondary mb-1">Time (optional)</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="px-3 py-2 rounded-lg border border-border-light focus:border-accent-light focus:outline-none text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-secondary mb-1">Notes (optional)</label>
          <RichTextEditor content={content} onChange={setContent} debounceMs={0} />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium text-text-secondary hover:bg-surface-alt transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!title.trim()}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-accent text-white hover:bg-accent/90 transition-colors disabled:opacity-40"
          >
            Add Entry
          </button>
        </div>
      </form>
    </DetailModal>
  );
}
