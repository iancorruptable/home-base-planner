import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Highlight from '@tiptap/extension-highlight';
import { TextStyle, Color, FontFamily } from '@tiptap/extension-text-style';
import { EditorToolbar } from './EditorToolbar';
import { cn } from '../../utils/cn';
import { useRef, useCallback, useEffect, useState } from 'react';
import type { SaveStatus } from '../../hooks/useRichEditor';

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  compact?: boolean;
  placeholder?: string;
  className?: string;
  debounceMs?: number;
}

export function RichTextEditor({
  content,
  onChange,
  compact,
  placeholder,
  className,
  debounceMs = 500,
}: RichTextEditorProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const savedTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');

  // Track the last content we know about — either from props or from user edits.
  // This lets us detect truly external content changes (e.g., DB query resolving
  // with real data after the editor initialized with stale/empty content).
  const lastKnownContentRef = useRef(content);

  // Keep a ref to the latest onChange so the flush-on-unmount always
  // calls the version that was bound to the correct weekKey.
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  // Store the pending content so we can flush it immediately on unmount.
  const pendingContentRef = useRef<string | null>(null);

  const debouncedOnChange = useCallback(
    (json: string) => {
      // Record that we produced this content locally (user typing)
      lastKnownContentRef.current = json;
      pendingContentRef.current = json;
      if (debounceMs > 0) setSaveStatus('saving');
      if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        pendingContentRef.current = null;
        onChange(json);
        if (debounceMs > 0) {
          setSaveStatus('saved');
          savedTimerRef.current = setTimeout(() => setSaveStatus('idle'), 2000);
        }
      }, debounceMs);
    },
    [onChange, debounceMs]
  );

  // On unmount: flush any pending save immediately instead of losing it.
  // Because `onChange` is bound to a specific weekKey via `makeOnChange`
  // in WeeklyLayout, this always saves to the correct week.
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = undefined;
      }
      if (savedTimerRef.current) {
        clearTimeout(savedTimerRef.current);
        savedTimerRef.current = undefined;
      }
      if (pendingContentRef.current !== null) {
        onChangeRef.current(pendingContentRef.current);
        pendingContentRef.current = null;
      }
    };
  }, []);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Underline,
      Highlight.configure({ multicolor: true }),
      TextStyle,
      Color,
      FontFamily,
    ],
    content: content ? JSON.parse(content) : undefined,
    onUpdate: ({ editor }) => {
      debouncedOnChange(JSON.stringify(editor.getJSON()));
    },
    editorProps: {
      attributes: {
        class: cn(
          'prose prose-sm max-w-none focus:outline-none',
          compact ? 'min-h-[80px]' : 'min-h-[150px]'
        ),
        'data-placeholder': placeholder ?? '',
      },
    },
  });

  // Sync editor content when the `content` prop changes externally.
  // TipTap's useEditor only reads `content` on mount. If the editor mounted
  // with stale/empty data (e.g., useLiveQuery hadn't resolved yet), this
  // effect updates the editor once the real data arrives.
  useEffect(() => {
    if (!editor) return;

    // Only update if this is a genuinely new content value we haven't seen
    // (i.e., it came from outside — like a DB query resolving — not from
    // our own onUpdate → debouncedOnChange → parent re-render cycle).
    if (content !== lastKnownContentRef.current) {
      lastKnownContentRef.current = content;
      const newContent = content ? JSON.parse(content) : { type: 'doc', content: [] };
      // setContent with emitUpdate=false to avoid triggering our own onUpdate
      editor.commands.setContent(newContent, { emitUpdate: false });
    }
  }, [content, editor]);

  return (
    <div
      className={cn(
        'border border-border-light rounded-xl bg-white flex flex-col',
        'focus-within:border-accent-light transition-colors',
        compact ? 'max-h-full overflow-hidden' : '',
        className
      )}
    >
      {/* Sticky toolbar - stays visible when editor content scrolls */}
      <div className="sticky top-0 z-10 shrink-0 flex items-center">
        <div className="flex-1">
          <EditorToolbar editor={editor} compact={compact} />
        </div>
        {saveStatus === 'saving' && (
          <span className="text-[10px] text-text-muted animate-pulse pr-2">Saving...</span>
        )}
        {saveStatus === 'saved' && (
          <span className="text-[10px] text-accent pr-2">✓ Saved</span>
        )}
      </div>
      <div className={cn(compact ? 'flex-1 overflow-y-auto min-h-0' : '')}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
