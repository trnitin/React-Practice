import { memo, useMemo } from "react";
import { isEqual } from "lodash";
const Child = ({ count, click, values, arr }) => {
  // let childNumber = useMemo(() => {
  //   for (let i = 0; i < 10000000; i++) {}
  //   return values * values;
  // }, [values]);

  console.log("renderd", count);
  console.log("arr",arr)
  return (
    <div>
      <p>
        child div count is {values}
        <br />
        {count}
      </p>
      <button onClick={click}>click</button>
    </div>
  );
};

export default memo(Child, isEqual);
