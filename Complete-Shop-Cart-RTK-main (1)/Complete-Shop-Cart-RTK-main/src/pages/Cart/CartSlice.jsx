import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
};

const CartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addCart: (state, action) => {
      return {
        ...state,
        cart: action.payload,
      };
    },
    removeCart: (state, action) => {
      return {
        ...state,
        cart: action.payload,
      };
    },
    updateCart: (state, action) => {
      return {
        ...state,
        cart: action.payload,
      };
    },
  },
});

export const { addCart, removeCart, updateCart } = CartSlice.actions;
export default CartSlice.reducer;
