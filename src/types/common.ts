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

export type WithColor<T = Record<string, unknown>> = T & {
  color?: 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger';
};

export type WithSize<T = Record<string, unknown>> = T & {
  size?: Size;
};

export type WithVariant<T = Record<string, unknown>> = T & {
  variant?: 'solid' | 'outline' | 'subtle' | 'ghost' | 'link';
};

export type WithPosition<T = Record<string, unknown>> = T & {
  position?: Position;
}; 