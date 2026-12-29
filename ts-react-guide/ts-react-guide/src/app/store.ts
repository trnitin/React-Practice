import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { apiSlice } from "../features/api/apiSlice";
import cartReducer from "../features/cart/cartSlice";

export function makeStore() {
  const store = configureStore({
    reducer: {
      [apiSlice.reducerPath]: apiSlice.reducer,
      cart: cartReducer,
    },
    middleware: (getDefault) => getDefault().concat(apiSlice.middleware),
  });
  setupListeners(store.dispatch);
  return store;
}

export const store = makeStore();

// These two inferred types are the backbone of typed Redux.
// RootState is the shape of the whole store; AppDispatch knows about thunks/RTKQ.
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
