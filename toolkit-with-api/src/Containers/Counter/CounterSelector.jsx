import { createSelector } from "@reduxjs/toolkit";
import { initialState } from "./CounterSlice";

const selectCounter = (state) => state.counter || initialState;

const makeSelectCount = () =>
  createSelector(selectCounter, (counterState) => counterState.count);

const makeSelectData = () => {
  createSelector(selectCounter, (counterState) => counterState.data);
};

export { selectCounter, makeSelectCount, makeSelectData };
