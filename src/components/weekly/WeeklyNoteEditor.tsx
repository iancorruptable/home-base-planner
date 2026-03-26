import { RichTextEditor } from '../shared/RichTextEditor';

interface WeeklyNoteEditorProps {
  content: string;
  onChange: (content: string) => void;
}

// Still used by non-weekly contexts if needed; weekly DayPanel uses useRichEditor directly
export function WeeklyNoteEditor({ content, onChange }: WeeklyNoteEditorProps) {
  return (
    <RichTextEditor
      content={content}
      onChange={onChange}
      compact
      placeholder="Write notes here..."
      debounceMs={800}
      className="border-0 rounded-none"
    />
  );
}
