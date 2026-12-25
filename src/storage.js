import { useEffect, useState } from 'react';
import { art } from './art.js';

export function artworkIds(value) {
  if (!Array.isArray(value)) return [];
  return art.filter((item) => value.includes(item.id)).map((item) => item.id);
}

export function useStoredState(key, normalize) {
  const [value, setValue] = useState(() => {
    let stored;
    try {
      stored = JSON.parse(localStorage.getItem(key));
    } catch {
      // Storage may be blocked or contain invalid JSON.
    }
    return normalize(stored);
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Keep the gallery usable in memory when storage is unavailable.
    }
  }, [key, value]);

  return [value, setValue];
}
