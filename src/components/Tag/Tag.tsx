import React from 'react';
import type { BaseProps, WithColor, WithSize, WithVariant } from '../../types/common';
import styles from './Tag.module.css';

export interface TagProps extends BaseProps {
  color?: WithColor['color'];
  size?: WithSize['size'];
  variant?: Extract<WithVariant['variant'], 'solid' | 'outline' | 'subtle'>;
  onClose?: () => void;
  closable?: boolean;
  icon?: React.ReactNode;
}

export const Tag: React.FC<TagProps> = ({
  children,
  color = 'primary',
  size = 'md',
  variant = 'solid',
  onClose,
  closable,
  icon,
  className = '',
  style,
  ...props
}) => {
  const tagClass = [
    styles.tag,
    styles[`tag-${variant}`],
    styles[`tag-${color}`],
    styles[`size-${size}`],
    className
  ].filter(Boolean).join(' ');

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClose?.();
  };

  return (
    <span className={tagClass} style={style} {...props}>
      {icon && <span className={styles.icon}>{icon}</span>}
      <span className={styles.content}>{children}</span>
      {closable && (
        <button 
          className={styles.closeButton}
          onClick={handleClose}
          type="button"
          aria-label="Remove tag"
        >
          ×
        </button>
      )}
    </span>
  );
}; 