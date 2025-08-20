import React from 'react';
import type { BaseProps } from '../../types/common';
import styles from './Card.module.css';

export interface CardProps extends BaseProps {
  bordered?: boolean;
  hoverable?: boolean;
  shadow?: 'none' | 'sm' | 'md' | 'lg';
}

export interface CardHeaderProps extends BaseProps {}
export interface CardBodyProps extends BaseProps {}
export interface CardFooterProps extends BaseProps {}

export const Card: React.FC<CardProps> & {
  Header: React.FC<CardHeaderProps>;
  Body: React.FC<CardBodyProps>;
  Footer: React.FC<CardFooterProps>;
} = ({
  children,
  bordered = true,
  hoverable = false,
  shadow = 'none',
  className = '',
  style,
}) => {
  const cardClass = [
    styles.card,
    bordered && styles.bordered,
    hoverable && styles.hoverable,
    shadow !== 'none' && styles[`shadow-${shadow}`],
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClass} style={style}>
      {children}
    </div>
  );
};

const CardHeader: React.FC<CardHeaderProps> = ({
  children,
  className = '',
  style,
}) => {
  const headerClass = [styles.cardHeader, className].filter(Boolean).join(' ');
  return (
    <div className={headerClass} style={style}>
      {children}
    </div>
  );
};

const CardBody: React.FC<CardBodyProps> = ({
  children,
  className = '',
  style,
}) => {
  const bodyClass = [styles.cardBody, className].filter(Boolean).join(' ');
  return (
    <div className={bodyClass} style={style}>
      {children}
    </div>
  );
};

const CardFooter: React.FC<CardFooterProps> = ({
  children,
  className = '',
  style,
}) => {
  const footerClass = [styles.cardFooter, className].filter(Boolean).join(' ');
  return (
    <div className={footerClass} style={style}>
      {children}
    </div>
  );
};

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card; 