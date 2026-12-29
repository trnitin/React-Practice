import React, { useState, useCallback, useEffect, useRef } from "react";

const Debouncing = () => {
  const [inputVal, setInputVal] = useState("");
  const [executeBounce, setExecuteBounce] = useState(false);

  const timerRef = useRef(null);

  const debounce = useCallback((cb, delay) => {
    return (...args) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => cb(...args), delay);
    };
  }, []);

  const debouncedSearch = useCallback(
    debounce(() => setExecuteBounce(true), 2000),
    [debounce]
  );

  useEffect(() => {
    if (executeBounce) {
      alert(inputVal);
      setExecuteBounce(false);
    }
  }, [executeBounce, inputVal]);

  const updateInput = (e) => {
    setInputVal(e.target.value);
    debouncedSearch();
  };

  return <input type="search" value={inputVal} onChange={updateInput} />;
};

export default Debouncing;
