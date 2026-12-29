import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store";

/**
 * Pre-typed versions of the Redux hooks. Use THESE everywhere instead of the
 * raw useDispatch/useSelector, so you never hand-annotate state in components:
 *   const items = useAppSelector((s) => s.cart.items); // s is RootState
 *   const dispatch = useAppDispatch();                 // knows about thunks
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
