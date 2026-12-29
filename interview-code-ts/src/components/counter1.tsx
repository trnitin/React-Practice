import HOC from "./HOC";
import { InjectedProps } from "./HOC";

// type Props = {
//   count: Number;
//   handleCount: () => void;
// };

const Counter1 = ({ count, handleCount }: InjectedProps) => {
  return (
    <div>
      <h1>{+count}</h1>
      <button onClick={handleCount}>click</button>
    </div>
  );
};
export default HOC(Counter1);

// here i can remove the Number type on useState and everything would work normally
// but if i put the type then also it works but error in prev and count display
// adding a + symbul before them allows it to be read ad number by ts hence the
// console error disappears

// import { useState } from "react";

// const Counter1 = () => {
//   const [count, setCount] = useState<Number>(0);

//   const handleCount = () => {
//     setCount((prev) => +prev + 1);
//   };
//   return (
//     <div>
//       <h1>{+count}</h1>
//       <button onClick={handleCount}>click</button>
//     </div>
//   );
// };

// export default Counter1;
