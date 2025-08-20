import React from 'react';
import type { BaseProps, WithColor } from '../../types/common';
import styles from './Alert.module.css';

export interface AlertProps extends BaseProps, Omit<React.HTMLAttributes<HTMLDivElement>, keyof BaseProps> {
  color?: WithColor['color'];
  variant?: 'solid' | 'outline' | 'subtle';
  icon?: React.ReactNode;
  onClose?: () => void;
  closable?: boolean;
  title?: string;
}

export const Alert: React.FC<AlertProps> = ({
  children,
  color = 'info',
  variant = 'subtle',
  className = '',
  style,
  icon,
  onClose,
  closable = false,
  title,
  ...props
}) => {
  const alertClass = [
    styles.alert,
    styles[`alert-${variant}`],
    styles[`alert-${color}`],
    className
  ].filter(Boolean).join(' ');

  return (
    <div
      role="alert"
      className={alertClass}
      style={style}
      {...props}
    >
      <div className={styles.alertContent}>
        {icon && <span className={styles.icon}>{icon}</span>}
        <div className={styles.alertBody}>
          {title && <div className={styles.alertTitle}>{title}</div>}
          <div className={styles.alertText}>{children}</div>
        </div>
        {closable && onClose && (
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close alert"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        )}
      </div>
    </div>
  );
}; 