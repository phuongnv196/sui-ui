import React from 'react';
import type { BaseProps } from '../../types/common';
import styles from './Breadcrumb.module.css';

export interface BreadcrumbItem {
  id: string | number;
  label: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
  isCurrent?: boolean;
}

export interface BreadcrumbProps extends BaseProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  maxItems?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'ghost';
  onClick?: (item: BreadcrumbItem) => void;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  separator = '/',
  maxItems,
  size = 'md',
  variant = 'default',
  onClick,
  className = '',
  style,
  ...props
}) => {
  const shouldTruncate = maxItems != null && items.length > maxItems;
  const visibleItems = shouldTruncate
    ? [
        ...items.slice(0, Math.ceil(maxItems / 2)),
        { id: 'ellipsis', label: '...', isCurrent: false },
        ...items.slice(items.length - Math.floor(maxItems / 2))
      ]
    : items;

  const breadcrumbClass = [
    styles.breadcrumb,
    styles[`size-${size}`],
    styles[`variant-${variant}`],
    className
  ].filter(Boolean).join(' ');

  return (
    <nav aria-label="Breadcrumb" className={breadcrumbClass} style={style} {...props}>
      <ol className={styles.list}>
        {visibleItems.map((item, index) => {
          const isLast = index === visibleItems.length - 1;
          const itemClass = [
            styles.item,
            item.isCurrent && styles.current,
            isLast && styles.last
          ].filter(Boolean).join(' ');

          const handleClick = (e: React.MouseEvent) => {
            if (!item.href) {
              e.preventDefault();
            }
            onClick?.(item);
          };

          const content = (
            <>
              {item.icon && <span className={styles.icon}>{item.icon}</span>}
              <span className={styles.label}>{item.label}</span>
            </>
          );

          return (
            <li key={item.id} className={itemClass}>
              {item.id === 'ellipsis' ? (
                content
              ) : item.href ? (
                <a
                  href={item.href}
                  className={styles.link}
                  onClick={handleClick}
                  aria-current={item.isCurrent ? 'page' : undefined}
                >
                  {content}
                </a>
              ) : (
                <span
                  className={styles.text}
                  onClick={handleClick}
                  aria-current={item.isCurrent ? 'page' : undefined}
                >
                  {content}
                </span>
              )}
              {!isLast && (
                <span className={styles.separator} aria-hidden="true">
                  {separator}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}; 