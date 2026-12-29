import { useState } from "react";
const HOC = (Component) => {
  const NewComp = () => {
    const [count, setCount] = useState(0);
    const handleCount = () => {
      setCount(count + 1);
    };
    return (
      <div>
        Wrapped
        <Component count={count} handleCount={handleCount} />
      </div>
    );
  };
  return NewComp;
};

export default HOC;
