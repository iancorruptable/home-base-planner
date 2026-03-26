import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { ChevronRight, ChevronDown, Plus, Trash2, Pencil } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { Department, PolicySection } from '../../types';

interface ContextMenuState {
  x: number;
  y: number;
  type: 'department' | 'section';
  id: string;
  currentName: string;
}

interface DepartmentItemProps {
  department: Department;
  sections: PolicySection[];
  selectedSectionId: string | null;
  onToggle: (id: string) => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
  onSelectSection: (sectionId: string) => void;
  onAddSection: (deptId: string) => void;
  onRenameSection: (id: string, title: string) => void;
  onDeleteSection?: (id: string) => void;
}

export function DepartmentItem({
  department,
  sections,
  selectedSectionId,
  onToggle,
  onRename,
  onDelete,
  onSelectSection,
  onAddSection,
  onRenameSection,
  onDeleteSection,
}: DepartmentItemProps) {
  const [editingDept, setEditingDept] = useState(false);
  const [deptName, setDeptName] = useState(department.name);
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [sectionTitle, setSectionTitle] = useState('');
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const deptInputRef = useRef<HTMLInputElement>(null);
  const sectionInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingDept && deptInputRef.current) {
      deptInputRef.current.focus();
      deptInputRef.current.select();
    }
  }, [editingDept]);

  useEffect(() => {
    if (editingSectionId && sectionInputRef.current) {
      sectionInputRef.current.focus();
      sectionInputRef.current.select();
    }
  }, [editingSectionId]);

  // Close context menu on click anywhere
  useEffect(() => {
    if (!contextMenu) return;
    function handleClose() {
      setContextMenu(null);
    }
    window.addEventListener('click', handleClose);
    window.addEventListener('contextmenu', handleClose);
    return () => {
      window.removeEventListener('click', handleClose);
      window.removeEventListener('contextmenu', handleClose);
    };
  }, [contextMenu]);

  function handleDeptBlur() {
    setEditingDept(false);
    const trimmed = deptName.trim();
    if (trimmed && trimmed !== department.name) {
      onRename(department.id, trimmed);
    } else {
      setDeptName(department.name);
    }
  }

  function handleSectionBlur(sectionId: string, originalTitle: string) {
    setEditingSectionId(null);
    const trimmed = sectionTitle.trim();
    if (trimmed && trimmed !== originalTitle) {
      onRenameSection(sectionId, trimmed);
    }
  }

  function startEditingDept() {
    setDeptName(department.name);
    setEditingDept(true);
  }

  function startEditingSection(section: PolicySection) {
    setSectionTitle(section.title);
    setEditingSectionId(section.id);
  }

  const handleDeptContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      type: 'department',
      id: department.id,
      currentName: department.name,
    });
  }, [department.id, department.name]);

  const handleSectionContextMenu = useCallback((e: React.MouseEvent, section: PolicySection) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      type: 'section',
      id: section.id,
      currentName: section.title,
    });
  }, []);

  function handleContextMenuAction(action: 'rename' | 'delete' | 'addSection') {
    if (!contextMenu) return;
    if (action === 'rename') {
      if (contextMenu.type === 'department') {
        startEditingDept();
      } else {
        const section = sections.find((s) => s.id === contextMenu.id);
        if (section) startEditingSection(section);
      }
    } else if (action === 'delete') {
      if (contextMenu.type === 'department') {
        onDelete(contextMenu.id);
      } else if (onDeleteSection) {
        onDeleteSection(contextMenu.id);
      }
    } else if (action === 'addSection') {
      onAddSection(department.id);
    }
    setContextMenu(null);
  }

  return (
    <div className="mb-1">
      {/* Department header */}
      <div
        className="group flex items-center gap-1 px-2 py-1.5 rounded-lg hover:bg-surface-alt/50 transition-colors"
        onContextMenu={handleDeptContextMenu}
      >
        <button onClick={() => onToggle(department.id)} className="shrink-0 text-text-muted">
          {department.isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </button>

        {editingDept ? (
          <input
            ref={deptInputRef}
            value={deptName}
            onChange={(e) => setDeptName(e.target.value)}
            onBlur={handleDeptBlur}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleDeptBlur();
              if (e.key === 'Escape') {
                setEditingDept(false);
                setDeptName(department.name);
              }
            }}
            className="flex-1 bg-transparent outline-none text-sm font-semibold border-b border-accent-light"
          />
        ) : (
          <span
            onDoubleClick={startEditingDept}
            className="flex-1 text-sm font-semibold text-text-primary cursor-default"
          >
            {department.name}
          </span>
        )}

        <button
          onClick={startEditingDept}
          className="shrink-0 p-1 rounded-md text-text-muted hover:text-accent hover:bg-accent-light/30 transition-all"
          title="Rename department"
        >
          <Pencil size={12} />
        </button>
        <button
          onClick={() => onAddSection(department.id)}
          className="shrink-0 p-1 rounded-md bg-accent-light/40 text-accent hover:bg-accent-light/70 hover:text-text-primary transition-all"
          title="Add section"
        >
          <Plus size={14} />
        </button>
        <button
          onClick={() => onDelete(department.id)}
          className="shrink-0 p-1 rounded-md bg-[#E47575]/10 text-[#E47575] hover:bg-[#E47575]/25 transition-all"
          title="Delete department"
        >
          <Trash2 size={14} />
        </button>
      </div>

      {/* Sections */}
      {department.isExpanded && (
        <div className="ml-5 space-y-0.5">
          {sections.map((section) => (
            <div
              key={section.id}
              onClick={() => onSelectSection(section.id)}
              onContextMenu={(e) => handleSectionContextMenu(e, section)}
              className={cn(
                'group/sec flex items-center gap-1 px-2 py-1 rounded-md cursor-pointer transition-colors text-sm',
                selectedSectionId === section.id
                  ? 'bg-accent-light/30 text-text-primary font-medium'
                  : 'text-text-secondary hover:bg-surface-alt/50'
              )}
            >
              {editingSectionId === section.id ? (
                <input
                  ref={sectionInputRef}
                  value={sectionTitle}
                  onChange={(e) => setSectionTitle(e.target.value)}
                  onBlur={() => handleSectionBlur(section.id, section.title)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSectionBlur(section.id, section.title);
                    if (e.key === 'Escape') setEditingSectionId(null);
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 bg-transparent outline-none border-b border-accent-light text-sm"
                />
              ) : (
                <>
                  <span
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      startEditingSection(section);
                    }}
                    className="flex-1 truncate"
                  >
                    {section.title}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      startEditingSection(section);
                    }}
                    className="shrink-0 p-0.5 rounded text-text-muted hover:text-accent hover:bg-accent-light/30 transition-all opacity-0 group-hover/sec:opacity-100"
                    title="Rename section"
                  >
                    <Pencil size={11} />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Right-click context menu */}
      {contextMenu &&
        createPortal(
          <div
            className="fixed z-[200] bg-white rounded-lg shadow-xl border border-border-light py-1 min-w-[160px] text-sm"
            style={{ left: contextMenu.x, top: contextMenu.y }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => handleContextMenuAction('rename')}
              className="flex items-center gap-2 w-full px-3 py-1.5 text-left text-text-primary hover:bg-surface-alt transition-colors"
            >
              <Pencil size={13} />
              Rename {contextMenu.type === 'department' ? 'Department' : 'Section'}
            </button>
            {contextMenu.type === 'department' && (
              <button
                onClick={() => handleContextMenuAction('addSection')}
                className="flex items-center gap-2 w-full px-3 py-1.5 text-left text-text-primary hover:bg-surface-alt transition-colors"
              >
                <Plus size={13} />
                Add Section
              </button>
            )}
            <div className="border-t border-border-light my-1" />
            <button
              onClick={() => handleContextMenuAction('delete')}
              className="flex items-center gap-2 w-full px-3 py-1.5 text-left text-[#D25959] hover:bg-[#E47575]/10 transition-colors"
            >
              <Trash2 size={13} />
              Delete {contextMenu.type === 'department' ? 'Department' : 'Section'}
            </button>
          </div>,
          document.body
        )}
    </div>
  );
}
