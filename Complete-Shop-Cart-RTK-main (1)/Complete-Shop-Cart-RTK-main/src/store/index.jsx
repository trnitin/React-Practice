import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import sessionStorage from "redux-persist/es/storage/session";
import createReducer from "./store.jsx";

const persistConfig = {
  key: "root",
  storage: sessionStorage,
  whitelist: ["cart"], // ONLY persist cart slice
};

export const rootReducer = persistReducer(persistConfig, createReducer());

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false, // disable thunk
      serializableCheck: false, // required for redux-persist
    }),
});

export const persistor = persistStore(store);
