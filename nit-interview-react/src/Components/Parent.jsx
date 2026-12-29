import { useState, useCallback, useMemo } from "react";
import Child from "./Child";
const Parent = () => {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);
  const [num, setNum] = useState(100);
  const handleCount = () => {
    setCount(count + 1);
  };
  const handleCount2 = useCallback(() => {
    setCount2(count2 + 1);
  }, [count2]);

  const childNumber = useMemo(() => {
    for (let i = 0; i < 10000000; i++) {}
    return num * num;
  }, [num]);

  const arr = useMemo(() => [1, 2], [num]);
  // let childNumber = 0;
  // for (let i = 0; i < 10000000; i++) {
  //   // console.log(num * num);
  //   childNumber = num * num;
  // }

  const changeNumber = (e) => {
    setNum(e.target.value);
  };
  return (
    <div>
      <p>count is {count}</p>
      <button onClick={handleCount}>click</button>
      <input type="number" onChange={changeNumber} />
      <Child
        count={count2}
        click={handleCount2}
        values={childNumber}
        arr={arr}
      />
    </div>
  );
};

export default Parent;
