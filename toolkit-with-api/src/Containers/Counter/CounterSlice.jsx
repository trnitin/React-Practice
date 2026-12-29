import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [],
  count: 0
};

export const CounterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.count += 1;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    updateData: (state, val) => {
      state.data = val.payload;
    }
  }
});

export const { increment, decrement, updateData } = CounterSlice.actions;
export default CounterSlice.reducer;
