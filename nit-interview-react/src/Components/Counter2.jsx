import HOC from "./Hoc";

const Counter2 = ({ count, handleCount }) => {
  return (
    <div>
      <p>{count}</p>
      <button onClick={handleCount}>click</button>
    </div>
  );
};

export default HOC(Counter2);
