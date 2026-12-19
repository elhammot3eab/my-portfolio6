import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import content from '../i18n/content.js';

const AppContext = createContext(null);

const read = (key, fallback) => {
  try {
    return localStorage.getItem(key) || fallback;
  } catch (e) {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    /* storage unavailable */
  }
};

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => (read('lang', 'en') === 'ar' ? 'ar' : 'en'));
  const [theme, setTheme] = useState(() => (read('theme', 'dark') === 'light' ? 'light' : 'dark'));

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    write('lang', lang);
    document.title = content[lang].meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', content[lang].meta.description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', content[lang].meta.title);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    write('theme', theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#1a0610' : '#FFF0F3');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add('theme-anim');
    window.setTimeout(() => root.classList.remove('theme-anim'), 800);
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleLang = useCallback(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), []);

  const value = useMemo(
    () => ({ lang, theme, t: content[lang], rtl: lang === 'ar', toggleLang, toggleTheme }),
    [lang, theme, toggleLang, toggleTheme]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
