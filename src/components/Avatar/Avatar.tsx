import React from 'react';
import type { BaseProps, WithSize } from '../../types/common';
import styles from './Avatar.module.css';

export interface AvatarProps extends BaseProps {
  size?: WithSize['size'];
  src?: string;
  alt?: string;
  name?: string;
  status?: 'online' | 'offline' | 'busy' | 'away';
  shape?: 'circle' | 'square';
}

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

const generateColor = (name: string) => {
  const colors = [
    '#4f46e5', // primary
    '#64748b', // secondary
    '#10b981', // success
    '#38bdf8', // info
    '#f59e0b', // warning
    '#ef4444', // danger
  ];
  
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  return colors[Math.abs(hash) % colors.length];
};

export const Avatar: React.FC<AvatarProps> = ({
  size = 'md',
  src,
  alt,
  name,
  status,
  shape = 'circle',
  className = '',
  style,
  ...props
}) => {
  const [imageError, setImageError] = React.useState(false);
  
  const avatarClass = [
    styles.avatar,
    styles[`size-${size}`],
    styles[`shape-${shape}`],
    className
  ].filter(Boolean).join(' ');

  const handleImageError = () => {
    setImageError(true);
  };

  const renderContent = () => {
    if (src && !imageError) {
      return (
        <img
          src={src}
          alt={alt || name || 'avatar'}
          className={styles.image}
          onError={handleImageError}
        />
      );
    }

    if (name) {
      const initials = getInitials(name);
      const backgroundColor = generateColor(name);
      return (
        <div 
          className={styles.initials}
          style={{ backgroundColor }}
        >
          {initials}
        </div>
      );
    }

    return (
      <div className={styles.placeholder}>
        <svg 
          viewBox="0 0 24 24" 
          fill="currentColor"
          className={styles.placeholderIcon}
        >
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
      </div>
    );
  };

  return (
    <div className={styles.wrapper} style={style} {...props}>
      <div className={avatarClass}>
        {renderContent()}
      </div>
      {status && (
        <span className={`${styles.status} ${styles[`status-${status}`]}`} />
      )}
    </div>
  );
}; 