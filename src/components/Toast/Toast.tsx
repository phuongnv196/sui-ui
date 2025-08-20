import React, { useEffect, useState } from 'react';
import styles from './Toast.module.css';

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';
export type ToastPosition = 
  | 'top-right' 
  | 'top-left' 
  | 'bottom-right' 
  | 'bottom-left'
  | 'top-center'
  | 'bottom-center';

export interface ToastProps {
  message: string;
  variant?: ToastVariant;
  position?: ToastPosition;
  duration?: number;
  onClose?: () => void;
  showProgress?: boolean;
  icon?: React.ReactNode;
  title?: string;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  variant = 'info',
  position = 'top-right',
  duration = 5000,
  onClose,
  showProgress = true,
  icon,
  title,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (duration) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, duration);

      // Progress bar animation
      const startTime = Date.now();
      const updateProgress = () => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, (duration - elapsed) / duration) * 100;
        setProgress(remaining);

        if (remaining > 0) {
          requestAnimationFrame(updateProgress);
        }
      };

      if (showProgress) {
        requestAnimationFrame(updateProgress);
      }

      return () => {
        clearTimeout(timer);
      };
    }
  }, [duration, onClose, showProgress]);

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  if (!isVisible) return null;

  return (
    <div 
      className={`${styles.toast} ${styles[`variant-${variant}`]} ${styles[`position-${position}`]}`}
      role="alert"
    >
      <div className={styles.content}>
        {icon && <div className={styles.icon}>{icon}</div>}
        <div className={styles.message}>
          {title && <div className={styles.title}>{title}</div>}
          <div>{message}</div>
        </div>
        <button 
          className={styles.closeButton}
          onClick={handleClose}
          aria-label="Close notification"
        >
          ×
        </button>
      </div>
      {showProgress && (
        <div 
          className={styles.progressBar}
          style={{ width: `${progress}%` }}
        />
      )}
    </div>
  );
}; 