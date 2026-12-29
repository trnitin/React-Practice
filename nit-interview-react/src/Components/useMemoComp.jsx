import React, { useState, useMemo } from "react";

export default function UseMemoComp() {
  const [inputVal, setInputVal] = useState();

  const squareNum = (num) => {
    console.log("function invoked");
    return Math.pow(num, 2);
  };
  const memoizeFn = (fn) => {
    let cache = {};
    return function (n) {
      if (cache[n]) {
        return cache[n];
      } else {
        let result = fn(n);
        cache[n] = result;
        return result;
      }
    };
  };
  const memoizedFn = memoizeFn(squareNum);
  const squaredNum = memoizedFn(inputVal);

  return (
    <div>
      <input
        type="text"
        onChange={(event) => setInputVal(event.target.value)}
        style={{ width: "50px" }}
      />
      <label>{squaredNum}</label>
    </div>
  );
}
