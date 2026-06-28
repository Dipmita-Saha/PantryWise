import { cn, getInitials } from '../../utils/helpers';
import { memo } from 'react';

const Avatar = memo(function Avatar({
  src,
  name = '',
  size = 'md',
  className = '',
  ...props
}) {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
  };

  return (
    <div
      className={cn(
        'relative inline-flex items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-medium flex-shrink-0 overflow-hidden',
        sizes[size],
        className
      )}
      {...props}
    >
      {src ? (
        <img
          src={src}
          alt={name || 'Avatar'}
          className="w-full h-full object-cover rounded-full"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
      ) : null}
      <span
        className={cn(
          'items-center justify-center',
          src ? 'hidden' : 'flex'
        )}
      >
        {getInitials(name)}
      </span>
    </div>
  );
});

export default Avatar;
