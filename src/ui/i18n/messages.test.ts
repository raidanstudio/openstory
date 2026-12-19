import { describe, expect, it } from 'vitest';
import { arabicMessages, directionFor, parseLocale, translate } from './messages';

describe('Arabic UI messages', () => {
  it('keeps English and selects Arabic only when requested', () => {
    expect(parseLocale(null)).toBe('en');
    expect(parseLocale('invalid')).toBe('en');
    expect(parseLocale('ar')).toBe('ar');
    expect(directionFor('ar')).toBe('rtl');
    expect(directionFor('en')).toBe('ltr');
    expect(translate('en', 'Sequences')).toBe('Sequences');
    expect(translate('ar', 'Sequences')).toBe('تسلسلات المشاهد');
  });
  it('has non-empty Arabic translations for every initial message', () => {
    for (const translation of Object.values(arabicMessages)) {
      expect(translation).toMatch(/[\u0600-\u06ff]/);
    }
  });
});
