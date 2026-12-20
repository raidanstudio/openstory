import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  DEFAULT_LOCALE,
  directionFor,
  isLocale,
  locales,
  parseLocale,
  translate,
  type Locale,
  type MessageKey,
} from './messages';

const STORAGE_KEY = 'openstory:locale';
const LocaleContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void }>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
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
  return (
    <select
      aria-label={t('Language')}
      className="shrink-0 rounded-md border bg-background px-2 py-1 text-sm focus-visible:ring-2"
      value={locale}
      onChange={(event) => {
        const value = event.currentTarget.value;
        if (isLocale(value)) setLocale(value);
      }}
    >
      {Object.entries(locales).map(([code, definition]) => (
        <option key={code} value={code} lang={code} dir={definition.direction}>
          {definition.label}
        </option>
      ))}
    </select>
  );
}
