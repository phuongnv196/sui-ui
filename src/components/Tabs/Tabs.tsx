import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { BaseProps } from '../../types/common';
import styles from './Tabs.module.css';

export interface TabItem {
  id: string | number;
  label: React.ReactNode;
  icon?: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps extends BaseProps {
  items: TabItem[];
  defaultActiveId?: string | number;
  variant?: 'line' | 'enclosed' | 'soft-rounded' | 'solid-rounded';
  size?: 'sm' | 'md' | 'lg';
  align?: 'start' | 'center' | 'end';
  fitted?: boolean;
  onChange?: (id: string | number) => void;
}

export const Tabs: React.FC<TabsProps> = ({
  items,
  defaultActiveId,
  variant = 'line',
  size = 'md',
  align = 'start',
  fitted = false,
  onChange,
  className = '',
  style,
  ...props
}) => {
  const [activeId, setActiveId] = useState(defaultActiveId || items[0]?.id);
  const [indicatorStyle, setIndicatorStyle] = useState({});
  const tabsRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);

  const updateIndicator = useCallback(() => {
    if (variant !== 'line' || !activeTabRef.current || !tabsRef.current) return;

    const tabsRect = tabsRef.current.getBoundingClientRect();
    const activeTabRect = activeTabRef.current.getBoundingClientRect();

    setIndicatorStyle({
      width: `${activeTabRect.width}px`,
      transform: `translateX(${activeTabRect.left - tabsRect.left}px)`
    });
  }, [variant]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeId, variant, updateIndicator]);

  const handleTabClick = (item: TabItem) => {
    if (item.disabled) return;
    setActiveId(item.id);
    onChange?.(item.id);
  };

  const tabsClass = [
    styles.tabs,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    styles[`align-${align}`],
    fitted && styles.fitted,
    className
  ].filter(Boolean).join(' ');

  const activeItem = items.find(item => item.id === activeId);

  return (
    <div className={styles.container} style={style} {...props}>
      <div className={styles.header}>
        <div ref={tabsRef} className={tabsClass} role="tablist">
          {items.map(item => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                ref={isActive ? activeTabRef : null}
                className={[
                  styles.tab,
                  isActive && styles.active,
                  item.disabled && styles.disabled
                ].filter(Boolean).join(' ')}
                role="tab"
                aria-selected={isActive}
                aria-disabled={item.disabled}
                onClick={() => handleTabClick(item)}
                tabIndex={isActive ? 0 : -1}
              >
                {item.icon && (
                  <span className={styles.icon}>{item.icon}</span>
                )}
                <span className={styles.label}>{item.label}</span>
              </button>
            );
          })}
          {variant === 'line' && (
            <div className={styles.indicator} style={indicatorStyle} />
          )}
        </div>
      </div>

      <div className={styles.content} role="tabpanel">
        {activeItem?.content}
      </div>
    </div>
  );
}; 