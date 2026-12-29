// import {useState} from 'react';

// const Debouncing = () => {
//   const [inputValue,setInputValue] = useState("");

//   const updateValue = (e) => {
//     setInputValue(e.target.value)
//     const debounced = debounce(delayedValues,2000);
//     debounced(e.target.value)
//   }

//   const delayedValues = (e) => {
//     console.log(e)
//   }

//   const debounce = (cb,delay) => {
//     let timer;
//     return function(...args){
//       if(timer) clearTimeout(timer)
//       timer = setTimeout(() => {
//          cb(...args)
//       }, delay);
//     }
//   }
//   return(
//     <input type="search" value={inputValue} onChange={updateValue}/>
//   )
// }
// export default Debouncing;

import React, { useState, useCallback, useEffect } from "react";

const Debouncing = () => {
  const [inputVal, setInputVal] = useState("");
  const [executeBounce, setExecuteBounce] = useState(false);

  useEffect(() => {
    if (executeBounce == true) {
      alert(inputVal);
      setExecuteBounce(false);
    }
  }, [executeBounce]);

  const updateInput = (e) => {
    setInputVal(e.target.value);
    debouncedSearch(e.target.value);
  };

  const debounce = (cb, delay) => {
    let timer;
    return function (...args) {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        cb(...args);
      }, delay);
    };
  };

  const debouncedSearch = useCallback(
    debounce(() => setExecuteBounce(true), 2000),
    []
  );

  return <input type="search" value={inputVal} onChange={updateInput} />;
};

export default Debouncing;
