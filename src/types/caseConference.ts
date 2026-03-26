export interface ColumnDef {
  id: string;
  tabId: string;
  label: string;
  width: number;
  order: number;
  color?: string; // Column header/background color
}

export interface CaseConferenceRow {
  id: string;
  tabId: string;
  cells: Record<string, CellValue>;
  highlightColor?: string;
  order: number;
  detailContent?: string; // TipTap JSON string
}

export interface CellValue {
  value: string;
  bgColor?: string;
}
