import React from 'react';
import type { BaseProps, WithSize } from '../../types/common';
import { Avatar } from './Avatar';
import type { AvatarProps } from './Avatar';
import styles from './AvatarGroup.module.css';

export interface AvatarGroupProps extends BaseProps {
  size?: WithSize['size'];
  max?: number;
  spacing?: number;
  children: React.ReactElement<AvatarProps>[] | React.ReactElement<AvatarProps>;
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({
  children,
  size = 'md',
  max,
  spacing = -0.5,
  className = '',
  style,
  ...props
}) => {
  // Convert single child to array if needed
  const childrenArray = React.Children.toArray(children);

  // Filter and validate children
  const validChildren = childrenArray.filter(
    (child): child is React.ReactElement<AvatarProps> => 
      React.isValidElement(child) && child.type === Avatar
  );

  if (validChildren.length !== childrenArray.length) {
    console.warn('AvatarGroup: All children must be Avatar components');
  }

  const totalAvatars = validChildren.length;
  const shouldLimit = typeof max === 'number' && max > 0 && max < totalAvatars;
  const visibleAvatars = shouldLimit ? validChildren.slice(0, max) : validChildren;
  const remainingAvatars = shouldLimit ? totalAvatars - max : 0;

  const groupClass = [
    styles.group,
    className
  ].filter(Boolean).join(' ');

  const groupStyle = {
    ...style,
    '--avatar-spacing': `${spacing}rem`
  } as React.CSSProperties;

  return (
    <div className={groupClass} style={groupStyle} {...props}>
      {visibleAvatars.map((child, index) => (
        React.cloneElement(child, {
          key: child.key || index,
          size: child.props.size || size,
          className: `${child.props.className || ''} ${styles.groupedAvatar}`,
          style: {
            ...child.props.style,
            zIndex: visibleAvatars.length - index
          }
        } as AvatarProps)
      ))}
      
      {remainingAvatars > 0 && (
        <Avatar
          size={size}
          className={styles.groupedAvatar}
          style={{ zIndex: 0 }}
        >
          +{remainingAvatars}
        </Avatar>
      )}
    </div>
  );
}; 