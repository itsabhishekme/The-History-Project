'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      label,
      error,
      helperText,
      id,
      disabled,
      required,
      ...props
    },
    ref
  ) => {
    const inputId =
      id || `input-${Math.random().toString(36).substring(2, 9)}`;

    return (
      <div className="w-full space-y-2">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-semibold text-gray-800 dark:text-gray-200"
          >
            {label}
            {required && (
              <span className="ml-1 text-red-500">*</span>
            )}
          </label>
        )}

        <input
          id={inputId}
          ref={ref}
          type={type}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={
            error
              ? `${inputId}-error`
              : helperText
              ? `${inputId}-helper`
              : undefined
          }
          className={cn(
            'flex h-11 w-full rounded-lg border bg-white px-4 py-2 text-sm text-gray-900 placeholder:text-gray-400 transition-all duration-200 outline-none',
            'border-gray-300',
            'focus:border-blue-600 focus:ring-2 focus:ring-blue-200',
            'dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500',
            'dark:focus:border-blue-500 dark:focus:ring-blue-900',
            disabled &&
              'cursor-not-allowed opacity-60 bg-gray-100 dark:bg-gray-800',
            error &&
              'border-red-500 focus:border-red-500 focus:ring-red-200 dark:border-red-500 dark:focus:ring-red-900',
            className
          )}
          {...props}
        />

        {helperText && !error && (
          <p
            id={`${inputId}-helper`}
            className="text-xs text-gray-500 dark:text-gray-400"
          >
            {helperText}
          </p>
        )}

        {error && (
          <p
            id={`${inputId}-error`}
            className="text-xs font-medium text-red-600 dark:text-red-400"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;