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
  it('distinguishes cinematic concepts and preserves English preset values', () => {
    expect(translate('ar', 'Scene')).toBe('مشهد');
    expect(translate('ar', 'Shot')).toBe('لقطة');
    expect(translate('ar', 'Shot size')).toBe('حجم اللقطة');
    expect(translate('ar', 'pan')).toBe('دوران أفقي');
    expect(translate('ar', 'tilt')).toBe('دوران عمودي');
    expect(translate('en', 'close-up')).toBe('close-up');
  });
  it('has non-empty Arabic translations for every message', () => {
    for (const translation of Object.values(arabicMessages)) {
      expect(translation).toMatch(/[\u0600-\u06ff]/);
    }
  });
});
