import { useState } from 'react';
import { DepartmentSidebar } from './DepartmentSidebar';
import { SectionEditor } from './SectionEditor';
import { usePolicyData } from '../../hooks/usePolicyData';

interface PolicyLayoutProps {
  tabId: string;
}

export function PolicyLayout({ tabId }: PolicyLayoutProps) {
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const {
    departments,
    sections,
    getSectionsForDept,
    addDepartment,
    renameDepartment,
    deleteDepartment,
    toggleDepartment,
    addSection,
    renameSection,
    updateSectionContent,
    deleteSection,
  } = usePolicyData(tabId);

  const selectedSection = sections.find((s) => s.id === selectedSectionId) ?? null;

  function handleAddSection(deptId: string) {
    addSection(deptId, 'New Section');
  }

  return (
    <div className="flex h-[calc(100vh-120px)]">
      <DepartmentSidebar
        departments={departments}
        sections={sections}
        selectedSectionId={selectedSectionId}
        getSectionsForDept={getSectionsForDept}
        onToggle={toggleDepartment}
        onRename={renameDepartment}
        onDelete={deleteDepartment}
        onSelectSection={setSelectedSectionId}
        onAddDepartment={addDepartment}
        onAddSection={handleAddSection}
        onRenameSection={renameSection}
        onDeleteSection={deleteSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className="flex-1 overflow-y-auto">
        <SectionEditor
          section={selectedSection}
          onUpdateContent={updateSectionContent}
        />
      </div>
    </div>
  );
}
