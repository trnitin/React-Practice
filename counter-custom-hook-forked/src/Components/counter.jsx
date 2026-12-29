const Counter = ({ increment, count, decrement }) => {
  return (
    <div>
      <h1> {count}</h1>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  );
};
export default Counter;
