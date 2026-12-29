import { render, type RenderOptions } from "@testing-library/react";
import { Provider } from "react-redux";
import type { ReactElement, ReactNode } from "react";
import { makeStore, type AppStore } from "../app/store";

/**
 * Typed render helper. Options extend RTL's own options and add `store`, so a
 * test can pass a preloaded store or let us build a fresh one.
 */
interface Options extends Omit<RenderOptions, "wrapper"> {
  store?: AppStore;
}

export function renderWithProviders(ui: ReactElement, options: Options = {}) {
  const { store = makeStore(), ...renderOptions } = options;
  function Wrapper({ children }: { children: ReactNode }) {
    return <Provider store={store}>{children}</Provider>;
  }
  return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
}
