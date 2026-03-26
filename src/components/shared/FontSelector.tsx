import { useState, useRef, useEffect } from 'react';
import { FONT_OPTIONS } from '../../constants/fonts';
import { cn } from '../../utils/cn';
import { ChevronDown } from 'lucide-react';

interface FontSelectorProps {
  value: string;
  onChange: (fontFamily: string) => void;
  className?: string;
}

export function FontSelector({ value, onChange, className }: FontSelectorProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const currentFont = FONT_OPTIONS.find((f) => f.value === value);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  return (
    <div ref={ref} className={cn('relative inline-block', className)}>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          'flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light',
          'hover:border-accent text-sm transition-colors bg-white min-w-[140px]'
        )}
      >
        <span style={{ fontFamily: value }} className="truncate">
          {currentFont?.label ?? 'Select font'}
        </span>
        <ChevronDown size={14} className="text-text-muted shrink-0" />
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-lg border border-border-light py-1 z-50 w-[220px] max-h-[300px] overflow-y-auto">
          {FONT_OPTIONS.map((font) => (
            <button
              key={font.value}
              onClick={() => {
                onChange(font.value);
                setOpen(false);
              }}
              className={cn(
                'w-full text-left px-4 py-2 text-sm transition-colors',
                value === font.value
                  ? 'bg-accent-light/30 text-text-primary'
                  : 'hover:bg-surface-alt text-text-secondary'
              )}
              style={{ fontFamily: font.value }}
            >
              {font.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
