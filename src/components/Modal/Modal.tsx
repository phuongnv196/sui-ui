import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { BaseProps } from '../../types/common';
import { Button } from '../Button/Button';
import styles from './Modal.module.css';

export interface ModalProps extends BaseProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlayClick?: boolean;
  closeOnEsc?: boolean;
  showCloseButton?: boolean;
  footer?: React.ReactNode;
  centered?: boolean;
  scrollBehavior?: 'inside' | 'outside';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  closeOnOverlayClick = true,
  closeOnEsc = true,
  showCloseButton = true,
  footer,
  centered = true,
  scrollBehavior = 'inside',
  className = '',
  style,
  ...props
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (isOpen && closeOnEsc && event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeOnEsc, onClose]);

  useEffect(() => {
    if (isOpen && bodyRef.current) {
      const focusableElements = bodyRef.current.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements.length > 0) {
        (focusableElements[0] as HTMLElement).focus();
      } else {
        // If no focusable elements in body, focus the modal container for keyboard navigation
        contentRef.current?.focus();
      }
    }
  }, [isOpen]);

  const handleOverlayClick = (event: React.MouseEvent) => {
    if (closeOnOverlayClick && event.target === modalRef.current) {
      onClose();
    }
  };

  const modalClass = [
    styles.modal,
    styles[`size-${size}`],
    centered && styles.centered,
    scrollBehavior === 'inside' && styles.scrollInside,
    className
  ].filter(Boolean).join(' ');

  const modalContent = (
    <div
      ref={modalRef}
      className={styles.overlay}
      onClick={handleOverlayClick}
      aria-modal="true"
      role="dialog"
      {...props}
    >
      <div
        ref={contentRef}
        className={modalClass}
        style={style}
        role="document"
        tabIndex={-1}
      >
        <div className={styles.header}>
          {title && (
            <div className={styles.title}>
              {title}
            </div>
          )}
          {showCloseButton && (
            <Button
              variant="ghost"
              size="sm"
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Close modal"
              tabIndex={0}
            >
              ✕
            </Button>
          )}
        </div>

        <div ref={bodyRef} className={styles.body}>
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

  return isOpen ? createPortal(modalContent, document.body) : null;
}; 