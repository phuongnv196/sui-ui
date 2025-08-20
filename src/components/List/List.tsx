import React from 'react';
import styles from './List.module.css';

export interface ListItem {
  id: string | number;
  content: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  disabled?: boolean;
  selected?: boolean;
  divider?: boolean;
}

export interface ListProps {
  items: ListItem[];
  variant?: 'default' | 'bordered' | 'elevated';
  size?: 'sm' | 'md' | 'lg';
  spacing?: 'compact' | 'normal' | 'relaxed';
  hoverable?: boolean;
  selectable?: boolean;
  onItemClick?: (item: ListItem) => void;
  className?: string;
}

export const List: React.FC<ListProps> = ({
  items,
  variant = 'default',
  size = 'md',
  spacing = 'normal',
  hoverable = false,
  selectable = false,
  onItemClick,
  className = '',
}) => {
  const handleItemClick = (item: ListItem) => {
    if (!item.disabled && onItemClick) {
      onItemClick(item);
    }
  };

  return (
    <ul
      className={`${styles.list} ${styles[`variant-${variant}`]} ${
        styles[`size-${size}`]
      } ${styles[`spacing-${spacing}`]} ${hoverable ? styles.hoverable : ''} ${
        selectable ? styles.selectable : ''
      } ${className}`}
      role="list"
    >
      {items.map((item, index) => (
        <React.Fragment key={item.id}>
          <li
            className={`${styles.item} ${item.disabled ? styles.disabled : ''} ${
              item.selected ? styles.selected : ''
            }`}
            onClick={() => handleItemClick(item)}
            role={onItemClick ? 'button' : 'listitem'}
            tabIndex={item.disabled ? -1 : 0}
            aria-disabled={item.disabled}
          >
            {item.icon && <div className={styles.icon}>{item.icon}</div>}
            <div className={styles.content}>{item.content}</div>
            {item.action && <div className={styles.action}>{item.action}</div>}
          </li>
          {item.divider && !items[index + 1]?.divider && (
            <li className={styles.divider} role="separator" />
          )}
        </React.Fragment>
      ))}
    </ul>
  );
}; 