export interface Department {
  id: string;
  tabId: string;
  name: string;
  order: number;
  isExpanded: boolean;
}

export interface PolicySection {
  id: string;
  departmentId: string;
  tabId: string;
  title: string;
  content: string; // TipTap JSON string
  order: number;
  updatedAt: string;
}
