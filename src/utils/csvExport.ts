import type { ColumnDef, CaseConferenceRow } from '../types';
import { format } from 'date-fns';

function escapeCell(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function exportCaseConferenceCsv(columns: ColumnDef[], rows: CaseConferenceRow[]) {
  const header = columns.map((c) => escapeCell(c.label)).join(',');
  const dataRows = rows.map((row) =>
    columns.map((col) => escapeCell(row.cells[col.id]?.value ?? '')).join(',')
  );

  const csv = [header, ...dataRows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `case-conference-${format(new Date(), 'yyyy-MM-dd')}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
