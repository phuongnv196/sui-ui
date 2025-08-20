import React from 'react';
import type { BaseProps, WithColor, WithVariant } from '../../types/common';
import styles from './Badge.module.css';

export interface BadgeProps extends BaseProps, Omit<React.HTMLAttributes<HTMLSpanElement>, keyof BaseProps> {
  color?: WithColor['color'];
  variant?: Extract<WithVariant['variant'], 'solid' | 'outline'>;
  rounded?: boolean;
  pill?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  color = 'primary',
  variant = 'solid',
  rounded = true,
  pill = false,
  className = '',
  style,
  ...props
}) => {
  const badgeClass = [
    styles.badge,
    styles[`badge-${variant}`],
    styles[`badge-${color}`],
    rounded && styles.rounded,
    pill && styles.pill,
    className
  ].filter(Boolean).join(' ');

  return (
    <span
      className={badgeClass}
      style={style}
      {...props}
    >
      {children}
    </span>
  );
}; 