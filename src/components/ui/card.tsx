import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`border rounded-lg bg-white dark:bg-gray-800 shadow-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};