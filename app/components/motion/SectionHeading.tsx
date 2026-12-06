import type { ReactNode } from 'react';
import { Reveal } from '@/app/components/motion/Reveal';
import { cn } from '@/lib/utils';
import { DeductionText } from './DeductionText';

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
};

/** Shared file label, deciphered heading, and drawn document rule. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      from="left"
      className={cn(
        'dossier-heading mx-auto mb-14 max-w-2xl',
        align === 'center' ? 'text-center' : 'max-w-none text-left',
        className
      )}
    >
      <p className="text-brand mb-3 font-mono text-xs font-medium tracking-[0.2em] uppercase">
        <span aria-hidden className="dossier-index">FILE / </span>{eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{typeof title === 'string' ? <DeductionText annotate>{title}</DeductionText> : title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
      <svg aria-hidden="true" data-trace className="dossier-heading-rule" viewBox="0 0 120 12" fill="none"><path d="M0 6h48m24 0h48" pathLength="1" /><circle cx="60" cy="6" r="3" /></svg>
    </Reveal>
  );
}
