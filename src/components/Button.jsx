import React from 'react';
import './Button.css';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  style = {},
  ...props
}) {
  const buttonClass = `button button--${variant} button--${size} ${className}`;
  
  return (
    <button
      className={buttonClass}
      onClick={onClick}
      style={style}
      {...props}
    >
      {children}
    </button>
  );
}
