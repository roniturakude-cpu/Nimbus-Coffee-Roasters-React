import { useEffect, useState } from 'react';

/**
 * Persist React state in localStorage with safe JSON serialization.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        return JSON.parse(item);
      }
    } catch {
      // Fall back to initialValue if localStorage is unavailable or invalid JSON
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
