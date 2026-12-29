import { act, renderHook } from "@testing-library/react";
import { useToggle } from "../hooks/useToggle";

// Testing a hook in isolation with renderHook.
test("useToggle flips the boolean", () => {
  const { result } = renderHook(() => useToggle(false));

  // result.current is the tuple [boolean, () => void] — typed from `as const`
  expect(result.current[0]).toBe(false);

  act(() => result.current[1]()); // call toggle
  expect(result.current[0]).toBe(true);

  act(() => result.current[1]());
  expect(result.current[0]).toBe(false);
});
