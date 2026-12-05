import test from 'node:test';
import assert from 'node:assert/strict';
import { formatExperienceDate } from '../lib/experience-dates.mjs';

test('supports the assistantship’s exact start date and ongoing end date', () => {
  assert.equal(formatExperienceDate('2026-08-17'), 'Aug 17, 2026');
  assert.equal(formatExperienceDate(null), 'Present');
});

test('preserves month-only dates for historical experience', () => {
  assert.equal(formatExperienceDate('2026-02'), 'Feb 2026');
  assert.throws(() => formatExperienceDate('Present'), TypeError);
});
