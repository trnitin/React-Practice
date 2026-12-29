import HOC from "./Hoc";

const Counter1 = ({ count, handleCount }) => {
  return (
    <div>
      <p>{count}</p>
      <button onClick={handleCount}>click</button>
    </div>
  );
};

export default HOC(Counter1);
