import React, { useEffect, useState, useCallback } from "react";
import { useDebouncing } from "../../hooks/useDebounsing";

const DebouncingContainer = () => {
  const { inputValue, updateInputValue, exchange } = useDebouncing();

  useEffect(() => {
    if (exchange) {
      alert(inputValue);
    }
  }, [exchange, inputValue]);
  //   const [inputValue, setInputValue] = useState("");
  //   const [exchange, setExchange] = useState(false);

  //   useEffect(() => {
  //     if (exchange == true) {
  //       console.log(inputValue);
  //       alert(inputValue);
  //       setExchange(false);
  //     }
  //   }, [exchange]);

  //   const updateInputValue = (e) => {
  //     setInputValue(e.target.value);
  //     useDebouncing();
  //   };

  //   const debouncing = (cb, delay) => {
  //     let timer;
  //     return function (...args) {
  //       if (timer) clearTimeout(timer);
  //       timer = setTimeout(() => {
  //         cb(...args);
  //       }, delay);
  //     };
  //   };

  //   const useDebouncing = useCallback(
  //     debouncing(() => setExchange(true), 3000),
  //     []
  //   );

  return (
    <div>
      <input value={inputValue} onChange={(e) => updateInputValue(e)} />
      <p>{inputValue}</p>
    </div>
  );
};

export default DebouncingContainer;
