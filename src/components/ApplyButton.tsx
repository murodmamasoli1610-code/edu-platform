import { ArrowUpRight } from 'lucide-react';
import { GOOGLE_FORM_URL } from '../data/platformConfig';

interface ApplyButtonProps {
  label?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showIcon?: boolean;
  onClick?: () => void;
}

const variantClasses: Record<NonNullable<ApplyButtonProps['variant']>, string> = {
  primary:
    'bg-blue-700 text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 shadow-sm',
  secondary:
    'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white',
  ghost:
    'border border-slate-300 text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800',
  light:
    'bg-white text-slate-950 hover:bg-slate-100 shadow-sm',
};

const sizeClasses: Record<NonNullable<ApplyButtonProps['size']>, string> = {
  sm: 'min-h-10 px-4 py-2 text-sm',
  md: 'min-h-11 px-5 py-2.5 text-sm',
  lg: 'min-h-12 px-6 py-3 text-base',
};

/**
 * Barcha "Ariza topshirish" tugmalari uchun yagona komponent.
 * Rasmiy Google Forms havolasini yangi oynada ochadi.
 */
export function ApplyButton({
  label = 'Ariza topshirish',
  variant = 'primary',
  size = 'md',
  className = '',
  showIcon = true,
  onClick,
}: ApplyButtonProps) {
  return (
    <a
      href={GOOGLE_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      <span>{label}</span>
      {showIcon && <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span className="sr-only"> (yangi oynada Google Forms ochiladi)</span>
    </a>
  );
}
