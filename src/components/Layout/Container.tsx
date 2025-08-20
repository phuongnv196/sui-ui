import React from 'react';
import type { BaseProps } from '../../types/common';
import styles from './Container.module.css';

export interface ContainerProps extends BaseProps {
  fluid?: boolean;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
}

export const Container: React.FC<ContainerProps> = ({
  children,
  fluid = false,
  maxWidth = 'xl',
  className = '',
  style,
}) => {
  const containerClass = [
    styles.container,
    fluid ? styles.fluid : styles[`max-${maxWidth}`],
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClass} style={style}>
      {children}
    </div>
  );
}; 