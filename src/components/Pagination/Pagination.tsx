import React from 'react';
import type { BaseProps } from '../../types/common';
import styles from './Pagination.module.css';

export interface PaginationProps extends BaseProps {
  currentPage: number;
  totalPages: number;
  siblingCount?: number;
  boundaryCount?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'outline' | 'filled' | 'ghost';
  shape?: 'square' | 'rounded' | 'circle';
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  disabled?: boolean;
  onChange?: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  siblingCount = 1,
  boundaryCount = 1,
  size = 'md',
  variant = 'outline',
  shape = 'rounded',
  showFirstLast = true,
  showPrevNext = true,
  disabled = false,
  onChange,
  className = '',
  style,
  ...props
}) => {
  const range = (start: number, end: number) => {
    const length = end - start + 1;
    return Array.from({ length }, (_, i) => start + i);
  };

  const startPages = range(1, Math.min(boundaryCount, totalPages));
  const endPages = range(
    Math.max(totalPages - boundaryCount + 1, boundaryCount + 1),
    totalPages
  );

  const siblingsStart = Math.max(
    Math.min(
      currentPage - siblingCount,
      totalPages - boundaryCount - siblingCount * 2 - 1
    ),
    boundaryCount + 2
  );

  const siblingsEnd = Math.min(
    Math.max(currentPage + siblingCount, boundaryCount + siblingCount * 2 + 2),
    endPages.length > 0 ? endPages[0] - 2 : totalPages - 1
  );

  const itemList = [
    ...(showFirstLast ? ['first'] : []),
    ...(showPrevNext ? ['prev'] : []),
    ...startPages,
    ...(siblingsStart > boundaryCount + 2
      ? ['start-ellipsis']
      : boundaryCount + 1 < totalPages - boundaryCount
      ? [boundaryCount + 1]
      : []),
    ...range(siblingsStart, siblingsEnd),
    ...(siblingsEnd < totalPages - boundaryCount - 1
      ? ['end-ellipsis']
      : totalPages - boundaryCount > boundaryCount
      ? [totalPages - boundaryCount]
      : []),
    ...endPages,
    ...(showPrevNext ? ['next'] : []),
    ...(showFirstLast ? ['last'] : [])
  ];

  const handleClick = (value: number | string) => {
    if (disabled) return;

    let newPage = currentPage;

    switch (value) {
      case 'first':
        newPage = 1;
        break;
      case 'prev':
        newPage = currentPage - 1;
        break;
      case 'next':
        newPage = currentPage + 1;
        break;
      case 'last':
        newPage = totalPages;
        break;
      default:
        if (typeof value === 'number') {
          newPage = value;
        }
    }

    if (newPage !== currentPage && newPage >= 1 && newPage <= totalPages) {
      onChange?.(newPage);
    }
  };

  const renderItem = (item: number | string) => {
    const isButton = !['start-ellipsis', 'end-ellipsis'].includes(String(item));
    const isPage = typeof item === 'number';
    const isSelected = isPage && item === currentPage;
    const isDisabled =
      disabled ||
      (item === 'prev' && currentPage === 1) ||
      (item === 'next' && currentPage === totalPages) ||
      (item === 'first' && currentPage === 1) ||
      (item === 'last' && currentPage === totalPages);

    const itemClass = [
      styles.item,
      isButton && styles.button,
      isSelected && styles.selected,
      isDisabled && styles.disabled,
      styles[`shape-${shape}`]
    ].filter(Boolean).join(' ');

    let content: React.ReactNode = item;

    switch (item) {
      case 'first':
        content = '«';
        break;
      case 'prev':
        content = '‹';
        break;
      case 'next':
        content = '›';
        break;
      case 'last':
        content = '»';
        break;
      case 'start-ellipsis':
      case 'end-ellipsis':
        content = '...';
        break;
    }

    return (
      <li key={item} className={styles.listItem}>
        {isButton ? (
          <button
            type="button"
            className={itemClass}
            onClick={() => handleClick(item)}
            disabled={isDisabled}
            aria-current={isSelected ? 'page' : undefined}
          >
            {content}
          </button>
        ) : (
          <span className={itemClass}>{content}</span>
        )}
      </li>
    );
  };

  const paginationClass = [
    styles.pagination,
    styles[`size-${size}`],
    styles[`variant-${variant}`],
    disabled && styles.disabled,
    className
  ].filter(Boolean).join(' ');

  return (
    <nav aria-label="Pagination" className={paginationClass} style={style} {...props}>
      <ul className={styles.list}>
        {itemList.map(item => renderItem(item))}
      </ul>
    </nav>
  );
}; 