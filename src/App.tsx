import { useState, useEffect } from 'react';
import { AppShell } from './components/layout/AppShell';
import { PlaceholderTab } from './components/placeholder/PlaceholderTab';
import { MonthlyLayout } from './components/monthly/MonthlyLayout';
import { WeeklyLayout } from './components/weekly/WeeklyLayout';
import { PolicyLayout } from './components/policy/PolicyLayout';
import { CaseConferenceLayout } from './components/caseConference/CaseConferenceLayout';
import { MeetingNotesLayout } from './components/meetingNotes/MeetingNotesLayout';
import { SavedEmailsLayout } from './components/savedEmails/SavedEmailsLayout';
import { useTabs } from './hooks/useTabs';
import { seedDatabase } from './db/seed';
import type { TabType } from './types';

function App() {
  const { tabs, addTab, renameTab } = useTabs();
  const [activeTabId, setActiveTabId] = useState<string | null>(null);
  const [seeded, setSeeded] = useState(false);

  useEffect(() => {
    seedDatabase().then(() => setSeeded(true));
  }, []);

  // Auto-select first tab once tabs load
  useEffect(() => {
    if (tabs.length > 0 && !activeTabId) {
      setActiveTabId(tabs[0].id);
    }
  }, [tabs, activeTabId]);

  const activeTab = tabs.find((t) => t.id === activeTabId);

  if (!seeded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-text-muted text-lg">Loading planner...</div>
      </div>
    );
  }

  function handleAddTab(label: string, type: TabType) {
    addTab(label, type);
  }

  function renderTabContent() {
    if (!activeTab) return null;

    switch (activeTab.type) {
      case 'monthly':
        return <MonthlyLayout tabId={activeTab.id} />;
      case 'weekly':
        return <WeeklyLayout tabId={activeTab.id} />;
      case 'policy':
        return <PolicyLayout tabId={activeTab.id} />;
      case 'caseConference':
        return <CaseConferenceLayout tabId={activeTab.id} />;
      case 'meetingNotes':
        return <MeetingNotesLayout tabId={activeTab.id} />;
      case 'savedEmails':
        return <SavedEmailsLayout tabId={activeTab.id} />;
      case 'placeholder':
      default:
        return <PlaceholderTab />;
    }
  }

  return (
    <AppShell
      tabs={tabs}
      activeTabId={activeTabId}
      onSelectTab={setActiveTabId}
      onRenameTab={renameTab}
      onAddTab={handleAddTab}
    >
      {renderTabContent()}
    </AppShell>
  );
}

export default App;
