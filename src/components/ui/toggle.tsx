import React from 'react';

interface ToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  pressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

export const Toggle: React.FC<ToggleProps> = ({
  children,
  pressed = false,
  onPressedChange,
  className = '',
  ...props
}) => {
  const baseClasses = 'rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  const defaultClasses = 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700';
  const pressedClasses = 'bg-primary text-white hover:bg-primary/90';
  
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    props.onClick?.(e);
    if (!e.defaultPrevented) {
      onPressedChange?.(!pressed);
    }
  };
  
  return (
    <button
      className={`${baseClasses} ${pressed ? pressedClasses : defaultClasses} ${className}`}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
};