export interface FontOption {
  label: string;
  value: string;
  decorative: boolean;
}

export const FONT_OPTIONS: FontOption[] = [
  { label: 'Raily', value: "'Raleway', sans-serif", decorative: false },
  { label: 'Le Petite Cochon', value: "'Caveat', cursive", decorative: true },
  { label: 'Handyman', value: "'Just Another Hand', cursive", decorative: true },
  { label: 'Pecita', value: "'Indie Flower', cursive", decorative: true },
  { label: 'More Sugar', value: "'Sour Gummy', sans-serif", decorative: true },
  { label: 'Bryndan Write', value: "'Fredoka', sans-serif", decorative: false },
  { label: 'Lazydog', value: "'Nunito', sans-serif", decorative: false },
  { label: 'Balabeloo', value: "'Baloo 2', sans-serif", decorative: false },
  { label: 'Made Barista', value: "'Playfair Display', serif", decorative: false },
  { label: 'Core Bandi', value: "'Pacifico', cursive", decorative: true },
  { label: 'Pirou', value: "'Cormorant Garamond', serif", decorative: false },
  { label: 'Gamja Flower', value: "'Gamja Flower', cursive", decorative: true },
];

export const DEFAULT_FONT = "'Nunito', sans-serif";
