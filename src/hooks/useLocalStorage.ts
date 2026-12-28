import { useCallback, useEffect, useState } from 'react';

const PREFIX = 'wayanad-2027:';

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw !== null ? (JSON.parse(raw) as T) : initial;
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

export function useTheme() {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  const toggle = useCallback(
    () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    [setTheme]
  );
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
