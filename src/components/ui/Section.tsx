import type { ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Standard horizontal rhythm. Replaces ~15 hand-written `max-w-7xl mx-auto px-6` blocks. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn('mx-auto w-full max-w-7xl px-6 sm:px-8', className)}>{children}</div>;
}

type Tone = 'ivory' | 'ivory-pure' | 'sage' | 'sage-light' | 'forest';

const TONE_CLASSES: Record<Tone, string> = {
  ivory: 'bg-ivory text-charcoal',
  'ivory-pure': 'bg-ivory-pure text-charcoal',
  sage: 'bg-sage text-charcoal',
  'sage-light': 'bg-sage-light text-charcoal',
  forest: 'bg-forest text-ivory',
};

/**
 * A full-bleed section band.
 *
 * Renders edge-to-edge (no horizontal padding of its own) so a section placed
 * inside or outside a padded container never produces the "floating hairline"
 * artefact the old markup did. Vertical rhythm is standardised on
 * `py-20 sm:py-24 lg:py-32`.
 */
export function Section({
  id,
  tone = 'ivory',
  className,
  children,
  containerClassName,
  reveal = 'fade',
  as: Tag = 'section',
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
  containerClassName?: string;
  /** `false` disables the scroll-reveal for above-the-fold sections. */
  reveal?: 'fade' | 'left' | 'right' | 'scale' | false;
  as?: 'section' | 'div' | 'main' | 'article';
}) {
  return (
    <Tag
      id={id}
      data-reveal={reveal === false ? undefined : reveal}
      className={cn(
        'relative w-full py-20 sm:py-24 lg:py-32',
        TONE_CLASSES[tone],
        className
      )}
    >
      <Container className={containerClassName}>{children}</Container>
    </Tag>
  );
}

/** Small uppercase eyebrow. Uses `earth` for decorative rules, forest for text. */
export function Eyebrow({
  children,
  className,
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em]',
        dark ? 'text-earth-light' : 'text-forest',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="h-px w-8 bg-earth"
      />
      {children}
    </span>
  );
}

/**
 * Consistent section heading block — the pattern that was previously
 * copy-pasted six times with different margins and heading sizes.
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'light',
  id,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  id?: string;
  className?: string;
}) {
  const dark = tone === 'dark';
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      <Eyebrow dark={dark} className={align === 'center' ? 'justify-center' : undefined}>
        {eyebrow}
      </Eyebrow>

      <h2
        id={id}
        className={cn(
          'mt-5 font-serif text-title-1',
          dark ? 'text-ivory' : 'text-forest'
        )}
      >
        {title}
      </h2>

      <div
        aria-hidden="true"
        className={cn(
          'mt-6 h-px w-16 bg-earth',
          align === 'center' && 'mx-auto'
        )}
      />

      {intro ? (
        <p
          className={cn(
            'mt-6 text-base leading-relaxed sm:text-lg',
            align === 'center' && 'mx-auto',
            dark ? 'text-sage-dark' : 'text-charcoal/80'
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
