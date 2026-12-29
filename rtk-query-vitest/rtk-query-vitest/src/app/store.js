import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { apiSlice } from "../features/api/apiSlice";
import cartReducer from "../features/cart/cartSlice";

/**
 * One store holds BOTH worlds:
 *   - apiSlice.reducer  -> RTK Query's cache (server data)
 *   - cartReducer       -> your local cart state
 *
 * RTK Query also needs its middleware added — that's what runs the fetching,
 * caching and invalidation.
 *
 * makeStore() is exported so tests can spin up a fresh, isolated store each time.
 */
export function makeStore(preloadedState) {
  const store = configureStore({
    reducer: {
      [apiSlice.reducerPath]: apiSlice.reducer,
      cart: cartReducer,
    },
    middleware: (getDefault) => getDefault().concat(apiSlice.middleware),
    preloadedState,
  });
  setupListeners(store.dispatch); // enables refetchOnFocus / refetchOnReconnect
  return store;
}

export const store = makeStore();
