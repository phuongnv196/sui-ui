import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { BaseProps, WithColor } from '../../types/common';
import styles from './Tooltip.module.css';

export interface TooltipProps extends BaseProps {
  content: React.ReactNode;
  position?: 'top' | 'right' | 'bottom' | 'left';
  color?: WithColor['color'];
  delay?: number;
  arrow?: boolean;
  maxWidth?: number;
  trigger?: 'hover' | 'click';
  children: React.ReactElement;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  position = 'top',
  color = 'secondary',
  delay = 0,
  arrow = true,
  maxWidth = 200,
  trigger = 'hover',
  children,
  className = '',
  style,
  ...props
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | null>(null);

  const updatePosition = useCallback(() => {
    if (!triggerRef.current || !tooltipRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;

    let top = 0;
    let left = 0;

    switch (position) {
      case 'top':
        top = triggerRect.top + scrollY - tooltipRect.height - 8;
        left = triggerRect.left + scrollX + (triggerRect.width - tooltipRect.width) / 2;
        break;
      case 'bottom':
        top = triggerRect.bottom + scrollY + 8;
        left = triggerRect.left + scrollX + (triggerRect.width - tooltipRect.width) / 2;
        break;
      case 'left':
        top = triggerRect.top + scrollY + (triggerRect.height - tooltipRect.height) / 2;
        left = triggerRect.left + scrollX - tooltipRect.width - 8;
        break;
      case 'right':
        top = triggerRect.top + scrollY + (triggerRect.height - tooltipRect.height) / 2;
        left = triggerRect.right + scrollX + 8;
        break;
    }

    setCoords({ top, left });
  }, [position]);

  const showTooltip = () => {
    if (delay) {
      timeoutRef.current = window.setTimeout(() => {
        setIsVisible(true);
      }, delay);
    } else {
      setIsVisible(true);
    }
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  useEffect(() => {
    if (isVisible) {
      updatePosition();
      const handleScroll = () => {
        updatePosition();
      };
      window.addEventListener('scroll', handleScroll);
      window.addEventListener('resize', handleScroll);
      return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleScroll);
      };
    }
  }, [isVisible, updatePosition]);

  const tooltipClass = [
    styles.tooltip,
    styles[`tooltip-${color}`],
    arrow && styles[`arrow-${position}`],
    className
  ].filter(Boolean).join(' ');

  const events = trigger === 'hover' 
    ? {
        onMouseEnter: showTooltip,
        onMouseLeave: hideTooltip,
      }
    : {
        onClick: () => setIsVisible(!isVisible),
      };

  return (
    <>
      <div 
        ref={triggerRef}
        className={styles.trigger}
        {...events}
      >
        {children}
      </div>
      {isVisible && (
        <div
          ref={tooltipRef}
          className={tooltipClass}
          style={{
            ...style,
            top: coords.top,
            left: coords.left,
            maxWidth,
            position: 'absolute',
          }}
          {...props}
        >
          {content}
        </div>
      )}
    </>
  );
}; 