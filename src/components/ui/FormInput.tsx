import React from 'react';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
  /** Extra wrapper classes for layout control */
  wrapperClassName?: string;
}

/**
 * Smart Input component for SafeApply.
 * - Handles labels, helper text, and error states consistently.
 * - Provides large touch targets and accessible focus styles.
 */
export function FormInput({
  label,
  error,
  helperText,
  className,
  wrapperClassName,
  id,
  ...props
}: FormInputProps) {
  const inputId = id || props.name || undefined;

  return (
    <div className={`mb-6 ${wrapperClassName ?? ''}`}>
      {/* Principle #5: Clear, legible labels (gray-700) */}
      <label
        htmlFor={inputId}
        className="block text-sm font-semibold text-slate-700 mb-2"
      >
        {label}
      </label>

      {/* Principle #7: Minimize user effort (tall hit targets) */}
      <input
        id={inputId}
        className={`
          w-full px-4 py-3.5 rounded-lg border bg-white text-slate-900 placeholder-slate-400
          transition-all duration-200 ease-in-out text-sm
          focus:outline-none focus:ring-4 focus:ring-blue-500/20
          ${error
            ? 'border-red-500 focus:border-red-500'
            : 'border-slate-200 hover:border-slate-300 focus:border-blue-500'}
          ${className ?? ''}
        `}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={helperText || error ? `${inputId}-hint` : undefined}
        {...props}
      />

      {/* Principle #1: Don't hide important info (helper text) */}
      {helperText && !error && (
        <p
          id={inputId ? `${inputId}-hint` : undefined}
          className="mt-2 text-xs text-slate-500 leading-relaxed"
        >
          {helperText}
        </p>
      )}

      {/* #8 Feedback: Immediate error validation */}
      {error && (
        <p
          id={inputId ? `${inputId}-hint` : undefined}
          className="mt-2 text-sm text-red-600 font-medium flex items-center gap-1"
        >
          <span role="img" aria-label="error">
            ⚠️
          </span>
          {error}
        </p>
      )}
    </div>
  );
}


