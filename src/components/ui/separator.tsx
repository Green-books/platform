import React from 'react';

interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
}

export const Separator: React.FC<SeparatorProps> = ({
  orientation = 'horizontal',
  className = '',
  ...props
}) => {
  const baseClasses = 'bg-gray-200 dark:bg-gray-700';
  
  const orientationClasses = {
    horizontal: 'w-full h-px',
    vertical: 'h-full w-px'
  };
  
  return (
    <div
      className={`${baseClasses} ${orientationClasses[orientation]} ${className}`}
      {...props}
    />
  );
};