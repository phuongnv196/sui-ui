import React from 'react';
import type { BaseProps } from '../../types/common';
import styles from './Grid.module.css';

type GridGap = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16;
type GridCols = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
type GridResponsive = {
  sm?: GridCols;
  md?: GridCols;
  lg?: GridCols;
  xl?: GridCols;
  xxl?: GridCols;
};

export interface GridProps extends BaseProps {
  cols?: GridCols | GridResponsive;
  gap?: GridGap;
  rowGap?: GridGap;
  columnGap?: GridGap;
}

export const Grid: React.FC<GridProps> = ({
  children,
  cols = 12,
  gap,
  rowGap,
  columnGap,
  className = '',
  style,
}) => {
  const gridClass = [
    styles.grid,
    typeof cols === 'number' ? styles[`cols-${cols}`] : '',
    gap !== undefined ? styles[`gap-${gap}`] : '',
    rowGap !== undefined ? styles[`row-gap-${rowGap}`] : '',
    columnGap !== undefined ? styles[`col-gap-${columnGap}`] : '',
    className
  ].filter(Boolean).join(' ');

  const responsiveClasses = typeof cols === 'object' ? Object.entries(cols)
    .map(([breakpoint, value]) => styles[`cols-${breakpoint}-${value}`])
    .filter(Boolean)
    .join(' ') : '';

  return (
    <div 
      className={`${gridClass} ${responsiveClasses}`}
      style={style}
    >
      {children}
    </div>
  );
}; 