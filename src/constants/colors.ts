export interface ColorOption {
  hex: string;
  label: string;
}

export interface ColorFamily {
  name: string;
  colors: ColorOption[];
}

export const COLOR_FAMILIES: ColorFamily[] = [
  {
    name: 'Neutrals',
    colors: [
      { hex: '#797979', label: 'Slate' },
      { hex: '#C6C4C0', label: 'Ash' },
      { hex: '#DAD8D4', label: 'Linen' },
    ],
  },
  {
    name: 'Sage & Green',
    colors: [
      { hex: '#D2D49E', label: 'Soft Sage' },
      { hex: '#B9BB74', label: 'Olive' },
      { hex: '#8F9B67', label: 'Moss' },
      { hex: '#B5C6A3', label: 'Fern' },
      { hex: '#A2BF83', label: 'Spring' },
    ],
  },
  {
    name: 'Blue',
    colors: [
      { hex: '#A8C1D6', label: 'Sky' },
      { hex: '#ACCCD8', label: 'Seafoam' },
      { hex: '#7E9EAB', label: 'Steel' },
    ],
  },
  {
    name: 'Lavender & Purple',
    colors: [
      { hex: '#B0A2B8', label: 'Lavender' },
      { hex: '#907EA2', label: 'Wisteria' },
      { hex: '#6F749B', label: 'Periwinkle' },
      { hex: '#7D4C80', label: 'Plum' },
    ],
  },
  {
    name: 'Pink & Blush',
    colors: [
      { hex: '#D698BB', label: 'Rose' },
      { hex: '#DD7FAD', label: 'Peony' },
      { hex: '#EEC4DC', label: 'Blush' },
      { hex: '#EDBBB4', label: 'Petal' },
      { hex: '#F6D7D8', label: 'Ballet' },
    ],
  },
  {
    name: 'Peach, Coral & Red',
    colors: [
      { hex: '#F8CEB6', label: 'Peach' },
      { hex: '#EC8F6A', label: 'Apricot' },
      { hex: '#E47575', label: 'Coral' },
      { hex: '#D25959', label: 'Berry' },
      { hex: '#C65F64', label: 'Terracotta' },
    ],
  },
];

export const ALL_COLORS: ColorOption[] = COLOR_FAMILIES.flatMap((f) => f.colors);

export const CATEGORY_COLORS = {
  caseConference: '#A8C1D6',
  meeting: '#D2D49E',
  note: '#B5C6A3',
  orientation: '#EEC4DC',
} as const;

export type CategoryType = keyof typeof CATEGORY_COLORS;

export const CATEGORY_LABELS: Record<CategoryType, string> = {
  caseConference: 'Case Conference',
  meeting: 'Meeting',
  note: 'Note',
  orientation: 'Orientation',
};
