import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { makeStore } from "../app/store";

/**
 * Helper used by every component test. Anything connected to Redux needs a
 * <Provider store=...>. We build a FRESH store per render so tests never leak
 * state into one another. Returns the store too, so a test can assert on it.
 */
export function renderWithProviders(ui, { store = makeStore(), ...options } = {}) {
  function Wrapper({ children }) {
    return <Provider store={store}>{children}</Provider>;
  }
  return { store, ...render(ui, { wrapper: Wrapper, ...options }) };
}
