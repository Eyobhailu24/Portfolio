import { DeductionText } from './DeductionText';

const phrases = /(thoughtful interfaces|reliable APIs|connected applications|AI-assisted research|computer-vision models|accessible interfaces|real-time features|reliable data|reusable|research|maintainable code|responsive|cross-platform|structured data|agricultural|full-stack)/gi;

/** Curated emphasis without changing the portfolio's factual source content. */
export function EvidenceText({ children, terms }: { children: string; terms?: string[] }) {
  const selected = terms?.filter(Boolean);
  const pattern = selected?.length
    ? new RegExp(`(${selected.map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
    : phrases;
  let count = 0;
  return children.split(pattern).map((part, index) => {
    if (index % 2 === 0 || count >= 2) return part;
    count++;
    return <DeductionText key={index} effect={count === 1 ? 'redact' : 'decode'} annotate={count === 1}>{part}</DeductionText>;
  });
}
