import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { generateId } from '../utils/idGenerator';

export function usePolicyData(tabId: string | undefined) {
  const departments = useLiveQuery(
    () => (tabId ? db.departments.where('tabId').equals(tabId).sortBy('order') : []),
    [tabId]
  ) ?? [];

  const sections = useLiveQuery(
    () => (tabId ? db.policySections.where('tabId').equals(tabId).toArray() : []),
    [tabId]
  ) ?? [];

  function getSectionsForDept(deptId: string) {
    return sections.filter((s) => s.departmentId === deptId).sort((a, b) => a.order - b.order);
  }

  async function addDepartment(name: string) {
    if (!tabId) return;
    const deptId = generateId();
    await db.departments.add({
      id: deptId,
      tabId,
      name,
      order: departments.length,
      isExpanded: true,
    });
    // Add default section
    await db.policySections.add({
      id: generateId(),
      departmentId: deptId,
      tabId,
      title: 'General',
      content: '',
      order: 0,
      updatedAt: new Date().toISOString(),
    });
  }

  async function renameDepartment(id: string, name: string) {
    await db.departments.update(id, { name });
  }

  async function deleteDepartment(id: string) {
    await db.transaction('rw', [db.departments, db.policySections, db.fileAttachments], async () => {
      const deptSections = sections.filter((s) => s.departmentId === id);
      for (const s of deptSections) {
        await db.fileAttachments.where('parentId').equals(s.id).delete();
      }
      await db.policySections.where('departmentId').equals(id).delete();
      await db.departments.delete(id);
    });
  }

  async function toggleDepartment(id: string) {
    const dept = departments.find((d) => d.id === id);
    if (dept) {
      await db.departments.update(id, { isExpanded: !dept.isExpanded });
    }
  }

  async function addSection(departmentId: string, title: string) {
    if (!tabId) return;
    const deptSections = getSectionsForDept(departmentId);
    await db.policySections.add({
      id: generateId(),
      departmentId,
      tabId,
      title,
      content: '',
      order: deptSections.length,
      updatedAt: new Date().toISOString(),
    });
  }

  async function renameSection(id: string, title: string) {
    await db.policySections.update(id, { title, updatedAt: new Date().toISOString() });
  }

  async function updateSectionContent(id: string, content: string) {
    await db.policySections.update(id, { content, updatedAt: new Date().toISOString() });
  }

  async function deleteSection(id: string) {
    await db.fileAttachments.where('parentId').equals(id).delete();
    await db.policySections.delete(id);
  }

  return {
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
  };
}
