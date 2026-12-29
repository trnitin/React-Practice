import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

/**
 * A GENERIC custom hook. <T> flows from the initial value through to the
 * returned setter, so `useLocalStorage("theme", "dark")` gives you a string
 * state, while `useLocalStorage("count", 0)` gives you a number — same hook.
 */
export function useLocalStorage<T>(
  key: string,
  initial: T
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore quota/availability errors */
    }
  }, [key, value]);

  return [value, setValue];
}
