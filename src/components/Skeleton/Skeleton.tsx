import React from 'react';
import type { BaseProps } from '../../types/common';
import styles from './Skeleton.module.css';

export interface SkeletonProps extends BaseProps {
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
  animation?: 'pulse' | 'wave' | 'none';
  width?: string | number;
  height?: string | number;
  repeat?: number;
  gap?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'text',
  animation = 'pulse',
  width,
  height,
  repeat = 1,
  gap = 0.5,
  className = '',
  style,
  ...props
}) => {
  const skeletonClass = [
    styles.skeleton,
    styles[`variant-${variant}`],
    animation !== 'none' && styles[`animation-${animation}`],
    className
  ].filter(Boolean).join(' ');

  const items = Array.from({ length: repeat }, (_, index) => {
    const itemStyle = {
      ...style,
      width: width ?? (variant === 'text' ? '100%' : undefined),
      height: height ?? (
        variant === 'text' 
          ? '1em'
          : variant === 'circular'
          ? '2.5rem'
          : '4rem'
      ),
      marginBottom: index < repeat - 1 ? `${gap}rem` : undefined
    };

    return (
      <div
        key={index}
        className={skeletonClass}
        style={itemStyle}
        {...props}
      />
    );
  });

  return repeat === 1 ? items[0] : <div className={styles.container}>{items}</div>;
};

export const SkeletonText: React.FC<Omit<SkeletonProps, 'variant'>> = (props) => (
  <Skeleton variant="text" {...props} />
);

export const SkeletonCircular: React.FC<Omit<SkeletonProps, 'variant'>> = (props) => (
  <Skeleton variant="circular" {...props} />
);

export const SkeletonRectangular: React.FC<Omit<SkeletonProps, 'variant'>> = (props) => (
  <Skeleton variant="rectangular" {...props} />
);

export const SkeletonRounded: React.FC<Omit<SkeletonProps, 'variant'>> = (props) => (
  <Skeleton variant="rounded" {...props} />
);

// Predefined skeleton layouts
export const SkeletonCard: React.FC<BaseProps> = ({ className = '', style, ...props }) => {
  const cardClass = [styles.card, className].filter(Boolean).join(' ');

  return (
    <div className={cardClass} style={style} {...props}>
      <Skeleton variant="rectangular" height={200} />
      <div className={styles.cardContent}>
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" repeat={3} />
      </div>
    </div>
  );
};

export const SkeletonAvatar: React.FC<BaseProps & { size?: number }> = ({
  size = 40,
  className = '',
  style,
  ...props
}) => (
  <Skeleton
    variant="circular"
    width={size}
    height={size}
    className={className}
    style={style}
    {...props}
  />
);

export const SkeletonList: React.FC<BaseProps & { items?: number }> = ({
  items = 3,
  className = '',
  style,
  ...props
}) => {
  const listClass = [styles.list, className].filter(Boolean).join(' ');

  return (
    <div className={listClass} style={style} {...props}>
      {Array.from({ length: items }, (_, index) => (
        <div key={index} className={styles.listItem}>
          <SkeletonAvatar />
          <div className={styles.listContent}>
            <Skeleton variant="text" width="40%" />
            <Skeleton variant="text" width="80%" />
          </div>
        </div>
      ))}
    </div>
  );
}; 