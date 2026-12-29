import { useCallback, useState } from "react";

/**
 * Custom hook returning a TUPLE. `as const` is the trick: without it TS widens
 * the return to `(boolean | (() => void))[]`; with it the type is the precise
 * tuple `readonly [boolean, () => void]`, so destructuring keeps exact types:
 *   const [on, toggle] = useToggle();
 */
export function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = useCallback(() => setOn((o) => !o), []);
  return [on, toggle] as const;
}
