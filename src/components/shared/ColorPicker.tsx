import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { COLOR_FAMILIES } from '../../constants/colors';
import { cn } from '../../utils/cn';

interface ColorPickerProps {
  value: string;
  onChange: (hex: string) => void;
  className?: string;
}

export function ColorPicker({ value, onChange, className }: ColorPickerProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  const updatePosition = useCallback(() => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const dropdownWidth = 290;
    const dropdownHeight = 340;
    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;

    let top = rect.bottom + 8;
    let left = rect.left;

    // Flip up if not enough space below
    if (top + dropdownHeight > viewportH && rect.top - dropdownHeight - 8 > 0) {
      top = rect.top - dropdownHeight - 8;
    }

    // Shift left if overflowing right
    if (left + dropdownWidth > viewportW) {
      left = viewportW - dropdownWidth - 12;
    }

    // Don't go off-screen left
    if (left < 8) left = 8;

    setPosition({ top, left });
  }, []);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        buttonRef.current && !buttonRef.current.contains(e.target as Node) &&
        dropdownRef.current && !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleClick);
      updatePosition();
      window.addEventListener('scroll', updatePosition, true);
      window.addEventListener('resize', updatePosition);
    }
    return () => {
      document.removeEventListener('mousedown', handleClick);
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, updatePosition]);

  return (
    <div className={cn('relative inline-block', className)}>
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        className="w-7 h-7 rounded-lg border-2 border-border-light hover:border-accent transition-colors shadow-sm"
        style={{ backgroundColor: value }}
        title={value}
      />
      {open &&
        createPortal(
          <div
            ref={dropdownRef}
            className="fixed bg-white rounded-xl shadow-xl border border-border-light p-3 z-[200] w-[290px] max-h-[340px] overflow-y-auto"
            style={{ top: position.top, left: position.left }}
          >
            {/* Clear color option */}
            <button
              onClick={() => {
                onChange('#FFFFFF');
                setOpen(false);
              }}
              className="w-full text-left px-2 py-1 text-xs text-text-muted hover:bg-surface-alt rounded mb-2"
            >
              No color / Clear
            </button>
            {COLOR_FAMILIES.map((family) => (
              <div key={family.name} className="mb-2.5 last:mb-0">
                <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-1.5">
                  {family.name}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {family.colors.map((color) => (
                    <button
                      key={color.hex}
                      onClick={() => {
                        onChange(color.hex);
                        setOpen(false);
                      }}
                      className={cn(
                        'w-7 h-7 rounded-lg border-2 transition-all hover:scale-110',
                        value === color.hex
                          ? 'border-text-primary shadow-md'
                          : 'border-transparent hover:border-border'
                      )}
                      style={{ backgroundColor: color.hex }}
                      title={`${color.label} (${color.hex})`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>,
          document.body
        )}
    </div>
  );
}
