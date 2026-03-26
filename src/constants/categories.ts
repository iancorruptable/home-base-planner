import { CATEGORY_COLORS, CATEGORY_LABELS, type CategoryType } from './colors';

export interface CategoryDefinition {
  id: CategoryType;
  label: string;
  color: string;
}

export const DEFAULT_CATEGORIES: CategoryDefinition[] = (
  Object.keys(CATEGORY_COLORS) as CategoryType[]
).map((id) => ({
  id,
  label: CATEGORY_LABELS[id],
  color: CATEGORY_COLORS[id],
}));
