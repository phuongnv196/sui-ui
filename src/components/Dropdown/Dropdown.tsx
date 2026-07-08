import React, { useState, useRef, useEffect } from 'react';
import type { BaseProps } from '../../types/common';
import styles from './Dropdown.module.css';

export type DropdownItemBase = {
  id: string | number;
};

export type DropdownItemContent = DropdownItemBase & {
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  danger?: boolean;
  onClick?: () => void;
  divider?: never;
};

export type DropdownItemDivider = DropdownItemBase & {
  divider: true;
  label?: never;
  icon?: never;
  disabled?: never;
  danger?: never;
  onClick?: never;
};

export type DropdownItem = DropdownItemContent | DropdownItemDivider;

export interface DropdownProps extends BaseProps {
  trigger: React.ReactNode;
  items?: DropdownItem[];
  placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
  width?: number;
  closeOnSelect?: boolean;
  closeOnClickOutside?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

export const Dropdown: React.FC<DropdownProps> = ({
  trigger,
  items = [],
  placement = 'bottom-start',
  width = 200,
  closeOnSelect = true,
  closeOnClickOutside = true,
  disabled = false,
  className = '',
  style,
  children,
  onOpenChange,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(props.isOpen || false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        closeOnClickOutside &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, closeOnClickOutside]);

  const handleTriggerClick = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
      if (onOpenChange) {
        onOpenChange(!isOpen);
      }
    }
  };

  const handleItemClick = (item: DropdownItem) => {
    if ('divider' in item) return;
    if (item.disabled) return;

    if (closeOnSelect) {
      setIsOpen(false);
    }

    item.onClick?.();
  };

  const dropdownClass = [
    styles.dropdown,
    styles[`placement-${placement}`],
    disabled && styles.disabled,
    className
  ].filter(Boolean).join(' ');

  const menuClass = [
    styles.menu,
    isOpen && styles.menuOpen
  ].filter(Boolean).join(' ');

  return (
    <div 
      ref={dropdownRef}
      className={dropdownClass}
      style={style}
      {...props}
    >
      <div
        ref={triggerRef}
        className={styles.trigger}
        onClick={handleTriggerClick}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {trigger}
      </div>

      <div 
        className={menuClass}
        style={{ width }}
        role="menu"
      >
        {children ? (
          children
        ) : (
          items.map((item) => (
            <React.Fragment key={item.id}>
              {'divider' in item ? (
                <div className={styles.divider} role="separator" />
              ) : (
                <div
                  className={[
                    styles.item,
                    item.disabled && styles.itemDisabled,
                    item.danger && styles.itemDanger
                  ].filter(Boolean).join(' ')}
                  onClick={() => handleItemClick(item)}
                  role="menuitem"
                  tabIndex={item.disabled ? -1 : 0}
                >
                  {item.icon && (
                    <span className={styles.itemIcon}>{item.icon}</span>
                  )}
                  <span className={styles.itemLabel}>{item.label}</span>
                </div>
              )}
            </React.Fragment>
          ))
        )}
      </div>
    </div>
  );
}; 