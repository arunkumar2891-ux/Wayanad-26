import { useCallback, useEffect, useState } from 'react';

const PREFIX = 'wayanad-2027:';

export function useLocalStorage<T>(key: string, initial: T, migrate?: (stored: unknown) => T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      if (raw === null) return initial;
      const parsed: unknown = JSON.parse(raw);
      return migrate ? migrate(parsed) : (parsed as T);
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // storage full or unavailable — keep working in memory
    }
  }, [key, value]);

  return [value, setValue] as const;
}

type Theme = 'light' | 'dark';
const THEME_KEY = PREFIX + 'theme';

function storedTheme(): Theme | null {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    const value = raw === null ? null : JSON.parse(raw);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * The `dark` class on <html> is the single source of truth: Tailwind (`darkMode: 'class'`) and the
 * custom `.dark` rules both read it. A stored choice wins; otherwise the system preference applies
 * and is not saved, so it keeps following the system until the user toggles.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => storedTheme() ?? systemTheme());

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const query = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!query) return;
    const onChange = () => {
      if (storedTheme() === null) setTheme(query.matches ? 'dark' : 'light');
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next: Theme = t === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_KEY, JSON.stringify(next));
      } catch {
        // storage unavailable — the choice still applies for this session
      }
      return next;
    });
  }, []);
  return { theme, toggle };
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>('bookmarks', []);
  const toggleBookmark = useCallback(
    (id: string) =>
      setBookmarks((prev) =>
        prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
      ),
    [setBookmarks]
  );
  return { bookmarks, toggleBookmark };
}

export function useVisited() {
  const [visited, setVisited] = useLocalStorage<string[]>('visited', []);
  const toggleVisited = useCallback(
    (key: string) =>
      setVisited((prev) =>
        prev.includes(key) ? prev.filter((v) => v !== key) : [...prev, key]
      ),
    [setVisited]
  );
  return { visited, toggleVisited };
}
