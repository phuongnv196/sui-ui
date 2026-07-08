import React from 'react';
import type { BaseProps, WithSize } from '../../types/common';
import styles from './Input.module.css';

export interface InputProps extends 
  BaseProps,
  Omit<React.InputHTMLAttributes<HTMLInputElement>, keyof BaseProps | 'size'> {
  size?: WithSize['size'];
  error?: boolean;
  errorMessage?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  label?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  size = 'md',
  error = false,
  errorMessage,
  leftIcon,
  rightIcon,
  label,
  helperText,
  className = '',
  style,
  id,
  ...props
}, ref) => {
  const generatedId = React.useId();
  const inputId = id || generatedId;
  
  const wrapperClass = [
    styles.wrapper,
    className
  ].filter(Boolean).join(' ');

  const inputWrapperClass = [
    styles.inputWrapper,
    styles[`size-${size}`],
    error && styles.error,
    leftIcon && styles.hasLeftIcon,
    rightIcon && styles.hasRightIcon
  ].filter(Boolean).join(' ');

  const inputClass = [
    styles.input,
    error && styles.inputError
  ].filter(Boolean).join(' ');

  return (
    <div className={wrapperClass} style={style}>
      {label && (
        <label 
          htmlFor={inputId}
          className={styles.label}
        >
          {label}
        </label>
      )}
      
      <div className={inputWrapperClass}>
        {leftIcon && (
          <span className={styles.leftIcon}>
            {leftIcon}
          </span>
        )}
        
        <input
          ref={ref}
          id={inputId}
          className={inputClass}
          aria-invalid={error}
          aria-describedby={
            error && errorMessage
              ? `${inputId}-error`
              : helperText
              ? `${inputId}-helper`
              : undefined
          }
          {...props}
        />

        {rightIcon && (
          <span className={styles.rightIcon}>
            {rightIcon}
          </span>
        )}
      </div>

      {error && errorMessage && (
        <div 
          id={`${inputId}-error`}
          className={styles.errorMessage}
        >
          {errorMessage}
        </div>
      )}

      {!error && helperText && (
        <div 
          id={`${inputId}-helper`}
          className={styles.helperText}
        >
          {helperText}
        </div>
      )}
    </div>
  );
}); 