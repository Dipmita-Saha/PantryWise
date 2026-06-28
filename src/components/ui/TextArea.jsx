import { forwardRef, useState } from 'react';
import { cn } from '../../utils/helpers';

const TextArea = forwardRef(
  ({ label, error, helperText, maxLength, className = '', id, ...props }, ref) => {
    const [charCount, setCharCount] = useState(
      (props.defaultValue || props.value || '').length
    );
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          maxLength={maxLength}
          className={cn(
            'w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900',
            'placeholder:text-slate-400',
            'dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500',
            'focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500',
            'transition-colors duration-150 resize-none',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error
              ? 'border-red-300 dark:border-red-600 focus:ring-red-500 focus:border-red-500'
              : 'border-slate-200 dark:border-slate-700',
            className
          )}
          onChange={(e) => {
            setCharCount(e.target.value.length);
            props.onChange?.(e);
          }}
          {...props}
        />
        <div className="flex justify-between mt-1.5">
          <div>
            {error && (
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            )}
            {helperText && !error && (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {helperText}
              </p>
            )}
          </div>
          {maxLength && (
            <p className="text-sm text-slate-400 dark:text-slate-500">
              {charCount}/{maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

TextArea.displayName = 'TextArea';

export default TextArea;
