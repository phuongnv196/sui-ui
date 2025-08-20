import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { BaseProps } from '../../types/common';
import styles from './Drawer.module.css';

export interface DrawerProps extends BaseProps {
  isOpen: boolean;
  onClose: () => void;
  placement?: 'left' | 'right' | 'top' | 'bottom';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlayClick?: boolean;
  closeOnEsc?: boolean;
  showOverlay?: boolean;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  placement = 'right',
  size = 'md',
  closeOnOverlayClick = true,
  closeOnEsc = true,
  showOverlay = true,
  header,
  footer,
  children,
  className = '',
  style,
  ...props
}) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && closeOnEsc) {
        onClose();
      }
    };

    if (isOpen) {
      // Store the currently focused element
      previousActiveElement.current = document.activeElement as HTMLElement;
      
      // Add event listener for ESC key
      document.addEventListener('keydown', handleEscKey);
      
      // Focus the drawer
      drawerRef.current?.focus();
      
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
    } else {
      // Remove event listener
      document.removeEventListener('keydown', handleEscKey);
      
      // Restore focus to the previous element
      previousActiveElement.current?.focus();
      
      // Restore body scroll
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeOnEsc, onClose]);

  const handleOverlayClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget && closeOnOverlayClick) {
      onClose();
    }
  };

  const drawerClass = [
    styles.drawer,
    styles[`placement-${placement}`],
    styles[`size-${size}`],
    isOpen && styles.open,
    className
  ].filter(Boolean).join(' ');

  const overlayClass = [
    styles.overlay,
    isOpen && styles.open
  ].filter(Boolean).join(' ');

  const content = (
    <div 
      className={overlayClass} 
      onClick={handleOverlayClick}
      style={{ visibility: showOverlay ? 'visible' : 'hidden' }}
    >
      <div
        ref={drawerRef}
        className={drawerClass}
        style={style}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        {...props}
      >
        {header && (
          <div className={styles.header}>
            {header}
            <button 
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Close drawer"
            >
              ×
            </button>
          </div>
        )}
        
        <div className={styles.body}>
          {children}
        </div>

        {footer && (
          <div className={styles.footer}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  // Only create portal if we're in the browser and drawer is open
  if (typeof window === 'undefined' || !isOpen) return null;
  return createPortal(content, document.body);
}; 