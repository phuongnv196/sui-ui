import React from 'react';
import type { BaseProps, WithColor, WithSize } from '../../types/common';
import styles from './Progress.module.css';

export interface ProgressProps extends BaseProps {
  value: number;
  max?: number;
  color?: WithColor['color'];
  size?: WithSize['size'];
  variant?: 'line' | 'circle';
  showValue?: boolean;
  striped?: boolean;
  animated?: boolean;
  label?: string;
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  color = 'primary',
  size = 'md',
  variant = 'line',
  showValue = false,
  striped = false,
  animated = false,
  label,
  className = '',
  style,
  ...props
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  if (variant === 'circle') {
    const radius = 42;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div 
        className={`${styles.circleWrapper} ${styles[`size-${size}`]} ${className}`}
        style={style}
        {...props}
      >
        <svg
          className={styles.circleSvg}
          viewBox="0 0 100 100"
        >
          <circle
            className={styles.circleBackground}
            cx="50"
            cy="50"
            r={radius}
            strokeWidth="8"
          />
          <circle
            className={`${styles.circleProgress} ${styles[`circle-${color}`]}`}
            cx="50"
            cy="50"
            r={radius}
            strokeWidth="8"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset
            }}
          />
        </svg>
        {(showValue || label) && (
          <div className={styles.circleContent}>
            {label && <div className={styles.label}>{label}</div>}
            {showValue && <div className={styles.value}>{Math.round(percentage)}%</div>}
          </div>
        )}
      </div>
    );
  }

  const progressClass = [
    styles.progress,
    styles[`size-${size}`],
    striped && styles.striped,
    animated && styles.animated,
    className
  ].filter(Boolean).join(' ');

  const barClass = [
    styles.bar,
    styles[`bar-${color}`],
    striped && styles.striped,
    animated && styles.animated
  ].filter(Boolean).join(' ');

  return (
    <div className={styles.wrapper} style={style} {...props}>
      {label && <div className={styles.label}>{label}</div>}
      <div className={progressClass}>
        <div 
          className={barClass}
          style={{ width: `${percentage}%` }}
        >
          {showValue && (
            <span className={styles.value}>{Math.round(percentage)}%</span>
          )}
        </div>
      </div>
    </div>
  );
}; 