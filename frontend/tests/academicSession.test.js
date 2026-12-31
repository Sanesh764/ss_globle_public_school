import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { CURRENT_ACADEMIC_SESSION, SCHOOL_DEFAULTS } from '../src/utils/constants.js';
import { HERO_SLIDES_FALLBACK } from '../src/config/fallbackData.js';

describe('Current Academic Session (2027-2028) Regression Tests', () => {
  test('CURRENT_ACADEMIC_SESSION is set to 2027-2028', () => {
    assert.equal(CURRENT_ACADEMIC_SESSION, '2027-2028');
  });

  test('SCHOOL_DEFAULTS admissionButtonText uses 2027-2028', () => {
    assert.match(SCHOOL_DEFAULTS.admissionButtonText, /2027-2028/);
  });

  test('HERO_SLIDES_FALLBACK uses 2027-2028 and contains no 2026-2027', () => {
    const badges = HERO_SLIDES_FALLBACK.map((s) => s.badge).join(' ');
    assert.match(badges, /2027-2028/);
    assert.doesNotMatch(badges, /2026[-–]20?27/);
  });
});
