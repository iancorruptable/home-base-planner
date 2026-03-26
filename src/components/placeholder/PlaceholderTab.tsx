import { Sparkles } from 'lucide-react';

export function PlaceholderTab() {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[60vh] gap-4 text-text-muted">
      <Sparkles size={48} className="text-accent-light" />
      <p className="text-lg font-medium">This tab is ready for customization</p>
      <p className="text-sm">Double-click the tab name to rename it</p>
    </div>
  );
}
