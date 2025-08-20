import { themeColors } from '../styles/theme';

export type Color = keyof typeof themeColors;

export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type Variant = 'solid' | 'outline' | 'ghost' | 'link';

export type Position = 'top' | 'right' | 'bottom' | 'left';

export interface BaseProps {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export type WithColor<T = {}> = T & {
  color?: 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger';
};

export type WithSize<T = {}> = T & {
  size?: Size;
};

export type WithVariant<T = {}> = T & {
  variant?: 'solid' | 'outline' | 'subtle' | 'ghost' | 'link';
};

export type WithPosition<T = {}> = T & {
  position?: Position;
}; 