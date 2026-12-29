import { useDispatch, useSelector } from "react-redux";
import { useEffect, useCallback, memo } from "react";
// import { makeSelectCount, makeSelectData } from "./CounterSelector";
import { increment, decrement, updateData } from "./CounterSlice";
import { isEqual } from "lodash";
const Counter = () => {
  const count = useSelector((state) => state.counter.count);
  const data = useSelector((state) => state.counter.data);
  const dispatch = useDispatch();

  useEffect(() => {
    if (data?.length === 0) {
      fetch("https://jsonplaceholder.typicode.com/todos")
        .then((response) => response.json())
        .then((result) => {
          console.log(result);
          dispatch(updateData(result));
        });
    }
  });

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => dispatch(increment())}>increment</button>
      <button onClick={useCallback(() => dispatch(decrement()), [])}>
        decrement
      </button>
    </div>
  );
};

export default memo(Counter, isEqual);
