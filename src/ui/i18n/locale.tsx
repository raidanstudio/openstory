import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { directionFor, parseLocale, translate, type Locale, type MessageKey } from './messages';

const STORAGE_KEY = 'openstory:locale';
const LocaleContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void }>({
  locale: 'en',
  setLocale: () => {},
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  useEffect(() => {
    try {
      setLocaleState(parseLocale(localStorage.getItem(STORAGE_KEY)));
    } catch {
      // Storage is optional; language switching still works in this session.
    }
  }, []);
  function setLocale(next: Locale) {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage may be disabled.
    }
  }
  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const { locale, setLocale } = useContext(LocaleContext);
  return { locale, setLocale, dir: directionFor(locale), t: (key: MessageKey) => translate(locale, key) };
}

export function LanguageToggle() {
  const { locale, setLocale, t } = useLocale();
  const target = locale === 'ar' ? 'en' : 'ar';
  return (
    <button type="button" className="shrink-0 rounded-md border px-2 py-1 text-sm hover:bg-accent focus-visible:ring-2" aria-label={t('Language') + ': ' + (target === 'ar' ? 'العربية' : 'English')} onClick={() => setLocale(target)}>
      <span lang={target} dir={directionFor(target)}>{target === 'ar' ? 'العربية' : 'English'}</span>
    </button>
  );
}
