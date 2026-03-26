import type { ReactNode } from 'react';
import { TabBar } from './TabBar';
import { BackupRestore } from '../shared/BackupRestore';
import { BackupReminder } from '../shared/BackupReminder';
import type { TabRecord, TabType } from '../../types';

interface AppShellProps {
  tabs: TabRecord[];
  activeTabId: string | null;
  onSelectTab: (id: string) => void;
  onRenameTab: (id: string, label: string) => void;
  onAddTab: (label: string, type: TabType) => void;
  children: ReactNode;
}

export function AppShell({ tabs, activeTabId, onSelectTab, onRenameTab, onAddTab, children }: AppShellProps) {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-10 pt-7 pb-3 bg-surface-alt/50">
        <h1
          className="text-3xl font-bold text-text-primary tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Home Base
        </h1>
        <BackupRestore />
      </header>

      {/* Tab Bar */}
      <TabBar
        tabs={tabs}
        activeTabId={activeTabId}
        onSelectTab={onSelectTab}
        onRenameTab={onRenameTab}
        onAddTab={onAddTab}
      />

      {/* Content */}
      <main className="flex-1 bg-white/40 min-h-0 overflow-y-auto">
        {children}
      </main>

      {/* Footer */}
      <footer className="shrink-0 py-2 text-center mt-auto">
        <span className="text-[10px] tracking-wide text-text-muted/30 select-none">
          Made by my loving husband.
        </span>
      </footer>

      {/* Backup reminder */}
      <BackupReminder />
    </div>
  );
}
