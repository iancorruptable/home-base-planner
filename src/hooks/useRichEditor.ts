import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Highlight from '@tiptap/extension-highlight';
import { TextStyle, Color, FontFamily } from '@tiptap/extension-text-style';
import { useRef, useCallback, useEffect, useState } from 'react';

export type SaveStatus = 'idle' | 'saving' | 'saved';

interface UseRichEditorOptions {
  content: string;
  onChange: (content: string) => void;
  debounceMs?: number;
  minHeight?: string;
}

export function useRichEditor({ content, onChange, debounceMs = 500, minHeight = '80px' }: UseRichEditorOptions) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const savedTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastKnownContentRef = useRef(content);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const pendingContentRef = useRef<string | null>(null);

  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');

  const debouncedOnChange = useCallback(
    (json: string) => {
      lastKnownContentRef.current = json;
      pendingContentRef.current = json;
      setSaveStatus('saving');
      if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        pendingContentRef.current = null;
        onChange(json);
        setSaveStatus('saved');
        savedTimerRef.current = setTimeout(() => setSaveStatus('idle'), 2000);
      }, debounceMs);
    },
    [onChange, debounceMs]
  );

  // Flush on unmount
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
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      Underline,
      Highlight.configure({ multicolor: true }),
      TextStyle,
      Color,
      FontFamily,
    ],
    content: content ? JSON.parse(content) : undefined,
    onUpdate: ({ editor: ed }) => {
      debouncedOnChange(JSON.stringify(ed.getJSON()));
    },
    editorProps: {
      attributes: {
        class: `prose prose-sm max-w-none focus:outline-none min-h-[${minHeight}]`,
        'data-placeholder': '',
      },
    },
  });

  // Sync external content changes
  useEffect(() => {
    if (!editor) return;
    if (content !== lastKnownContentRef.current) {
      lastKnownContentRef.current = content;
      const newContent = content ? JSON.parse(content) : { type: 'doc', content: [] };
      editor.commands.setContent(newContent, { emitUpdate: false });
    }
  }, [content, editor]);

  return { editor, saveStatus };
}
