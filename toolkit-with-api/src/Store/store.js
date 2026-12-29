import { configureStore } from "@reduxjs/toolkit";
import CounterSlice from "../Containers/Counter/CounterSlice";
export const store = configureStore({
  reducer: { counter: CounterSlice }
});
