import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/components/ui/Section';

export type ButtonVariant = 'primary' | 'secondary' | 'whatsapp' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  icon?: React.ReactNode;
  showArrow?: boolean;
  fullWidth?: boolean;
  isLoading?: boolean;
  target?: string;
  rel?: string;
}

const BASE =
  'group inline-flex items-center justify-center font-sans font-semibold uppercase tracking-[0.18em] transition-all duration-300 ease-out-expo select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100';

/* 12px floor: these are uppercase tracked labels, anything smaller stops being
   legible (and fails WCAG 1.4.4 at 200% zoom). */
const SIZES: Record<ButtonSize, string> = {
  sm: 'text-xs px-4 py-2 gap-1.5',
  md: 'text-xs px-6 py-3.5 gap-2',
  lg: 'text-xs sm:text-[13px] px-8 py-4 gap-2.5',
};

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-forest text-ivory border border-transparent shadow-sm hover:bg-forest-light hover:shadow-card focus-visible:ring-forest',
  secondary:
    'bg-transparent text-forest border border-forest/35 hover:bg-forest hover:text-ivory hover:border-forest focus-visible:ring-forest',
  whatsapp:
    'bg-[#128C4A] text-white border border-transparent shadow-sm hover:bg-[#0E7A40] hover:shadow-md focus-visible:ring-[#128C4A]',
  ghost:
    'bg-transparent text-forest border border-transparent hover:bg-forest/5 focus-visible:ring-forest',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  icon,
  showArrow = false,
  fullWidth = false,
  isLoading = false,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const classes = cn(BASE, SIZES[size], VARIANTS[variant], fullWidth && 'w-full', className);

  const content = (
    <>
      {isLoading ? (
        <span
          className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      ) : (
        icon && <span className="shrink-0">{icon}</span>
      )}
      <span>{children}</span>
      {showArrow && !isLoading && (
        <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      )}
    </>
  );

  if (href) {
    const external = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target={props.target}
          rel={props.rel ?? (href.startsWith('http') ? 'noopener noreferrer' : undefined)}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} disabled={disabled || isLoading} {...props}>
      {content}
    </button>
  );
}
