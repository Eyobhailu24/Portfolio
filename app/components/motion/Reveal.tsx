import type { ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: 'up' | 'left' | 'right' | 'none';
  as?: 'div' | 'li';
};

/** Content stays visible in server HTML, even without JavaScript. */
export function Reveal({ children, className, delay = 0, from = 'up', as: Tag = 'div' }: RevealProps) {
  return (
    <Tag className={className} data-reveal={from} data-reveal-delay={Math.min(Math.max(delay * 1000, 0), 140)}>
      {children}
    </Tag>
  );
}
