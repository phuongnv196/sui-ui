import React, { useState } from 'react';
import type { BaseProps } from '../../types/common';
import styles from './Accordion.module.css';

export interface AccordionItem {
  id: string | number;
  title: React.ReactNode;
  content: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface AccordionProps extends BaseProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultExpandedIds?: (string | number)[];
  variant?: 'outline' | 'filled' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  iconPosition?: 'left' | 'right';
  onChange?: (expandedIds: (string | number)[]) => void;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  defaultExpandedIds = [],
  variant = 'outline',
  size = 'md',
  iconPosition = 'right',
  onChange,
  className = '',
  style,
  ...props
}) => {
  const [expandedIds, setExpandedIds] = useState<(string | number)[]>(defaultExpandedIds);

  const handleItemClick = (itemId: string | number) => {
    if (allowMultiple) {
      const newExpandedIds = expandedIds.includes(itemId)
        ? expandedIds.filter(id => id !== itemId)
        : [...expandedIds, itemId];
      setExpandedIds(newExpandedIds);
      onChange?.(newExpandedIds);
    } else {
      const newExpandedIds = expandedIds.includes(itemId) ? [] : [itemId];
      setExpandedIds(newExpandedIds);
      onChange?.(newExpandedIds);
    }
  };

  const accordionClass = [
    styles.accordion,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={accordionClass} style={style} {...props}>
      {items.map((item, index) => {
        const isExpanded = expandedIds.includes(item.id);
        const isLastItem = index === items.length - 1;

        return (
          <div
            key={item.id}
            className={[
              styles.item,
              isExpanded && styles.expanded,
              item.disabled && styles.disabled,
              !isLastItem && styles.hasBottomBorder
            ].filter(Boolean).join(' ')}
          >
            <button
              className={styles.trigger}
              onClick={() => !item.disabled && handleItemClick(item.id)}
              disabled={item.disabled}
              aria-expanded={isExpanded}
              type="button"
            >
              {iconPosition === 'left' && item.icon && (
                <span className={styles.icon}>{item.icon}</span>
              )}
              <span className={styles.title}>{item.title}</span>
              {iconPosition === 'right' && (
                <span className={[styles.icon, styles.chevron].join(' ')}>
                  {item.icon || (
                    <svg
                      viewBox="0 0 24 24"
                      width="1.25em"
                      height="1.25em"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  )}
                </span>
              )}
            </button>
            <div
              className={styles.content}
              role="region"
              aria-hidden={!isExpanded}
              style={{
                height: isExpanded ? 'auto' : 0,
                opacity: isExpanded ? 1 : 0,
                overflow: 'hidden'
              }}
            >
              <div className={styles.contentInner}>
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};