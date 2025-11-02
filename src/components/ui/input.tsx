import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input: React.FC<InputProps> = ({
  className = '',
  error = false,
  ...props
}) => {
  const baseClasses = 'w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors';
  const defaultClasses = 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white focus:ring-primary';
  const errorClasses = 'border-red-500 focus:ring-red-500';
  
  return (
    <input
      className={`${baseClasses} ${defaultClasses} ${error ? errorClasses : ''} ${className}`}
      {...props}
    />
  );
};