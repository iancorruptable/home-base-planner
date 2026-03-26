import { useState } from 'react';
import { Plus, PanelLeftClose, PanelLeft } from 'lucide-react';
import { DepartmentItem } from './DepartmentItem';
import { cn } from '../../utils/cn';
import type { Department, PolicySection } from '../../types';

interface DepartmentSidebarProps {
  departments: Department[];
  sections: PolicySection[];
  selectedSectionId: string | null;
  getSectionsForDept: (deptId: string) => PolicySection[];
  onToggle: (id: string) => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
  onSelectSection: (sectionId: string) => void;
  onAddDepartment: (name: string) => void;
  onAddSection: (deptId: string) => void;
  onRenameSection: (id: string, title: string) => void;
  onDeleteSection: (id: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function DepartmentSidebar({
  departments,
  selectedSectionId,
  getSectionsForDept,
  onToggle,
  onRename,
  onDelete,
  onSelectSection,
  onAddDepartment,
  onAddSection,
  onRenameSection,
  onDeleteSection,
  collapsed,
  onToggleCollapse,
}: DepartmentSidebarProps) {
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');

  function handleAdd() {
    const trimmed = newName.trim();
    if (trimmed) {
      onAddDepartment(trimmed);
      setNewName('');
      setAdding(false);
    }
  }

  return (
    <div
      className={cn(
        'shrink-0 border-r border-border-light bg-white/60 transition-all duration-200 flex flex-col',
        collapsed ? 'w-12' : 'w-64'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-border-light">
        {!collapsed && (
          <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider">
            Departments
          </h3>
        )}
        <button
          onClick={onToggleCollapse}
          className="p-1 rounded-md text-text-muted hover:text-text-secondary hover:bg-surface-alt transition-colors"
        >
          {collapsed ? <PanelLeft size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </div>

      {!collapsed && (
        <>
          {/* Department list */}
          <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
            {departments.map((dept) => (
              <DepartmentItem
                key={dept.id}
                department={dept}
                sections={getSectionsForDept(dept.id)}
                selectedSectionId={selectedSectionId}
                onToggle={onToggle}
                onRename={onRename}
                onDelete={onDelete}
                onSelectSection={onSelectSection}
                onAddSection={(deptId) => onAddSection(deptId)}
                onRenameSection={onRenameSection}
                onDeleteSection={onDeleteSection}
              />
            ))}
          </div>

          {/* Add department */}
          <div className="p-2 border-t border-border-light">
            {adding ? (
              <div className="flex items-center gap-1">
                <input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAdd();
                    if (e.key === 'Escape') setAdding(false);
                  }}
                  autoFocus
                  placeholder="Department name..."
                  className="flex-1 px-2 py-1 rounded-md border border-border-light focus:border-accent-light focus:outline-none text-xs"
                />
                <button
                  onClick={handleAdd}
                  className="px-2 py-1 rounded-md text-xs bg-accent text-white hover:bg-accent/90"
                >
                  Add
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAdding(true)}
                className="flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded-lg text-xs font-semibold text-white bg-accent hover:bg-accent/85 transition-colors shadow-sm"
              >
                <Plus size={14} />
                Add Department
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
