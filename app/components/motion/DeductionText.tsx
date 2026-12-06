import { cn } from '@/lib/utils';

type Props = {
  children: string;
  effect?: 'decode' | 'redact';
  annotate?: boolean;
  className?: string;
};

/** The real text is always in the HTML; only the decorative copy is scrambled. */
export function DeductionText({ children, effect = 'decode', annotate = false, className }: Props) {
  return (
    <span className={cn('deduction-text', annotate && 'deduction-annotated', className)} data-deduction={effect}>
      <span className="deduction-source">{children}</span>
      <span className="deduction-cipher" aria-hidden="true" />
    </span>
  );
}
