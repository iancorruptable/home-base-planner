import type { Editor } from '@tiptap/react';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Highlighter,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  Heading3,
  Palette,
} from 'lucide-react';
import { IconButton } from './IconButton';
import { FontSelector } from './FontSelector';
import { useState, useRef, useEffect } from 'react';
import { COLOR_FAMILIES } from '../../constants/colors';
import { DEFAULT_FONT } from '../../constants/fonts';
import { cn } from '../../utils/cn';

interface EditorToolbarProps {
  editor: Editor | null;
  compact?: boolean;
}

export function EditorToolbar({ editor, compact }: EditorToolbarProps) {
  const [showHighlightColors, setShowHighlightColors] = useState(false);
  const [showTextColors, setShowTextColors] = useState(false);
  const highlightRef = useRef<HTMLDivElement>(null);
  const textColorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (highlightRef.current && !highlightRef.current.contains(e.target as Node)) {
        setShowHighlightColors(false);
      }
      if (textColorRef.current && !textColorRef.current.contains(e.target as Node)) {
        setShowTextColors(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  if (!editor) return null;

  const currentFont = editor.getAttributes('textStyle').fontFamily || DEFAULT_FONT;

  return (
    <div className={cn(
      'flex flex-wrap items-center gap-0.5 px-2 py-1.5 border-b border-border-light bg-surface-alt/30',
      compact ? 'rounded-t-lg' : 'rounded-t-xl'
    )}>
      {/* Font selector */}
      <FontSelector
        value={currentFont}
        onChange={(font) => editor.chain().focus().setFontFamily(font).run()}
        className="mr-1"
      />

      <div className="w-px h-5 bg-border-light mx-1" />

      {/* Text formatting */}
      <IconButton
        onClick={() => editor.chain().focus().toggleBold().run()}
        active={editor.isActive('bold')}
        title="Bold"
      >
        <Bold size={15} />
      </IconButton>
      <IconButton
        onClick={() => editor.chain().focus().toggleItalic().run()}
        active={editor.isActive('italic')}
        title="Italic"
      >
        <Italic size={15} />
      </IconButton>
      <IconButton
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        active={editor.isActive('underline')}
        title="Underline"
      >
        <Underline size={15} />
      </IconButton>
      <IconButton
        onClick={() => editor.chain().focus().toggleStrike().run()}
        active={editor.isActive('strike')}
        title="Strikethrough"
      >
        <Strikethrough size={15} />
      </IconButton>

      <div className="w-px h-5 bg-border-light mx-1" />

      {/* Text color */}
      <div ref={textColorRef} className="relative">
        <IconButton
          onClick={() => setShowTextColors(!showTextColors)}
          title="Text color"
        >
          <Palette size={15} />
        </IconButton>
        {showTextColors && (
          <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-lg border border-border-light p-2 z-50 w-[220px]">
            <button
              onClick={() => {
                editor.chain().focus().unsetColor().run();
                setShowTextColors(false);
              }}
              className="w-full text-left px-2 py-1 text-xs text-text-muted hover:bg-surface-alt rounded mb-1"
            >
              Default color
            </button>
            {COLOR_FAMILIES.map((family) => (
              <div key={family.name} className="flex flex-wrap gap-1 mb-1">
                {family.colors.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => {
                      editor.chain().focus().setColor(c.hex).run();
                      setShowTextColors(false);
                    }}
                    className="w-5 h-5 rounded border border-transparent hover:border-text-primary transition-all hover:scale-110"
                    style={{ backgroundColor: c.hex }}
                    title={c.label}
                  />
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Highlight */}
      <div ref={highlightRef} className="relative">
        <IconButton
          onClick={() => setShowHighlightColors(!showHighlightColors)}
          active={editor.isActive('highlight')}
          title="Highlight"
        >
          <Highlighter size={15} />
        </IconButton>
        {showHighlightColors && (
          <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-lg border border-border-light p-2 z-50 w-[220px]">
            <button
              onClick={() => {
                editor.chain().focus().unsetHighlight().run();
                setShowHighlightColors(false);
              }}
              className="w-full text-left px-2 py-1 text-xs text-text-muted hover:bg-surface-alt rounded mb-1"
            >
              No highlight
            </button>
            {COLOR_FAMILIES.map((family) => (
              <div key={family.name} className="flex flex-wrap gap-1 mb-1">
                {family.colors.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => {
                      editor.chain().focus().toggleHighlight({ color: c.hex + '40' }).run();
                      setShowHighlightColors(false);
                    }}
                    className="w-5 h-5 rounded border border-transparent hover:border-text-primary transition-all hover:scale-110"
                    style={{ backgroundColor: c.hex + '40' }}
                    title={c.label}
                  />
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="w-px h-5 bg-border-light mx-1" />

      {/* Lists - always visible */}
      <IconButton
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        active={editor.isActive('bulletList')}
        title="Bullet list"
      >
        <List size={15} />
      </IconButton>
      <IconButton
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        active={editor.isActive('orderedList')}
        title="Numbered list"
      >
        <ListOrdered size={15} />
      </IconButton>

      {!compact && (
        <>
          <div className="w-px h-5 bg-border-light mx-1" />

          {/* Headings */}
          <IconButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            active={editor.isActive('heading', { level: 1 })}
            title="Heading 1"
          >
            <Heading1 size={15} />
          </IconButton>
          <IconButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            active={editor.isActive('heading', { level: 2 })}
            title="Heading 2"
          >
            <Heading2 size={15} />
          </IconButton>
          <IconButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            active={editor.isActive('heading', { level: 3 })}
            title="Heading 3"
          >
            <Heading3 size={15} />
          </IconButton>
        </>
      )}
    </div>
  );
}
