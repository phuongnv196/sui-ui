import React from 'react';
import type { BaseProps, WithColor, WithSize, WithVariant } from '../../types/common';
import styles from './Button.module.css';

export interface ButtonProps extends 
  BaseProps,
  WithSize,
  WithVariant,
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps | 'color'> {
  isLoading?: boolean;
  isDisabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  color?: WithColor['color'];
}

export const Button: React.FC<ButtonProps> = ({
  children,
  color = 'primary',
  size = 'md',
  variant = 'solid',
  className = '',
  style,
  isLoading = false,
  isDisabled = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  type = 'button',
  ...props
}) => {
  const buttonClass = [
    styles.button,
    styles[`button-${variant}`],
    styles[`button-${color}`],
    styles[`size-${size}`],
    fullWidth && styles.fullWidth,
    isLoading && styles.loading,
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      className={buttonClass}
      style={style}
      disabled={isDisabled || isLoading}
      type={type}
      {...props}
    >
      {isLoading && <span className={styles.spinner} />}
      {leftIcon && <span className={styles.leftIcon}>{leftIcon}</span>}
      {children}
      {rightIcon && <span className={styles.rightIcon}>{rightIcon}</span>}
    </button>
  );
}; 