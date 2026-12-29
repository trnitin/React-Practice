import React, { useEffect, useState, useCallback } from "react";

export const useDebouncing = () => {
  const [inputValue, setInputValue] = useState("");
  const [exchange, setExchange] = useState(false);

  useEffect(() => {
    if (exchange) {
      //   console.log(inputValue);
      //   alert(inputValue);
      setExchange(false);
    }
  }, [exchange]);

  const updateInputValue = (e) => {
    // console.log(e.target.value);
    setInputValue(e.target.value);
    useDebouncing();
  };

  const debouncing = (cb, delay) => {
    let timer;
    return function (...args) {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        cb(...args);
      }, delay);
    };
  };

  const useDebouncing = useCallback(
    debouncing(() => setExchange(true), 3000),
    []
  );

  return { inputValue, updateInputValue, exchange };
};
