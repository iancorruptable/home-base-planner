import { useState } from 'react';
import { Plus } from 'lucide-react';
import { TabBarItem } from './TabBarItem';
import type { TabRecord, TabType } from '../../types';
import { cn } from '../../utils/cn';

interface TabBarProps {
  tabs: TabRecord[];
  activeTabId: string | null;
  onSelectTab: (id: string) => void;
  onRenameTab: (id: string, label: string) => void;
  onAddTab: (label: string, type: TabType) => void;
}

const TAB_TYPE_OPTIONS: { label: string; type: TabType }[] = [
  { label: 'Monthly Layout', type: 'monthly' },
  { label: 'Weekly Layout', type: 'weekly' },
  { label: 'Policy & Procedure', type: 'policy' },
  { label: 'Case Conference', type: 'caseConference' },
  { label: 'Meeting Notes', type: 'meetingNotes' },
  { label: 'Saved Emails', type: 'savedEmails' },
  { label: 'Blank Tab', type: 'placeholder' },
];

export function TabBar({ tabs, activeTabId, onSelectTab, onRenameTab, onAddTab }: TabBarProps) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="flex items-end gap-1 px-8 pt-4 border-b border-border-light bg-surface-alt/50 overflow-x-auto scrollbar-thin">
      {tabs.map((tab) => (
        <TabBarItem
          key={tab.id}
          tab={tab}
          isActive={tab.id === activeTabId}
          onClick={() => onSelectTab(tab.id)}
          onRename={onRenameTab}
        />
      ))}
      <div className="relative ml-1">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className={cn(
            'p-2.5 rounded-lg text-text-muted hover:text-text-secondary hover:bg-white/60',
            'transition-all duration-200'
          )}
          title="Add tab"
        >
          <Plus size={18} />
        </button>
        {showMenu && (
          <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-lg border border-border-light py-1 z-50 min-w-[200px]">
            {TAB_TYPE_OPTIONS.map((opt) => (
              <button
                key={opt.type}
                onClick={() => {
                  onAddTab(opt.label, opt.type);
                  setShowMenu(false);
                }}
                className="w-full text-left px-5 py-2.5 text-base text-text-primary hover:bg-surface-alt transition-colors"
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
