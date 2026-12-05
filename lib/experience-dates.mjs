/** Accept existing month-only dates and full dates; null represents an ongoing role. */
export function formatExperienceDate(value) {
  if (value === null) return 'Present';
  if (!/^\d{4}-\d{2}(?:-\d{2})?$/.test(value)) throw new TypeError('Expected an ISO month or date');
  const fullDate = value.length === 10;
  const date = new Date(`${fullDate ? value : `${value}-01`}T00:00:00Z`);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', ...(fullDate ? { day: 'numeric' } : {}), year: 'numeric', timeZone: 'UTC',
  }).format(date);
}
