import { useState, useEffect, useCallback, useRef } from "react";

export const useDebouncing = (delay = 2000) => {
  const [inputVal, setInputVal] = useState("");
  const [executeBounce, setExecuteBounce] = useState(false);

  const timerRef = useRef(null);

  const debounce = useCallback((cb, delay) => {
    return (...args) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        cb(...args);
      }, delay);
    };
  }, []);

  // debounced version of setting executeBounce
  const debouncedTrigger = useCallback(
    debounce(() => setExecuteBounce(true), delay),
    [debounce, delay]
  );

  const updateInput = (e) => {
    setInputVal(e.target.value);
    debouncedTrigger(e.target.value);
  };

  useEffect(() => {
    if (executeBounce) {
      // this tells the user debouncing finished
      setExecuteBounce(false);
    }
  }, [executeBounce]);

  return {
    inputVal,
    executeBounce, // tells user WHEN debouncing finished
    updateInput, // to attach on input
  };
};
