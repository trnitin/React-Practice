import React, { useEffect } from "react";
import { useDebouncing } from "../hooks/useDebouncing";

const DebounceImplment = () => {
  const { inputVal, executeBounce, updateInput } = useDebouncing(2000);

  useEffect(() => {
    if (executeBounce) {
      alert(inputVal);
    }
  }, [executeBounce, inputVal]);

  return <input value={inputVal} onChange={updateInput} />;
};

export default DebounceImplment;
