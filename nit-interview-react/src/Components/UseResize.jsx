import WindowResize from "./WindowResize";

const useResize = () => {
  const size = WindowResize();
  console.log(size);
  return (
    <div>
      <p>{size.height}</p>
      <p>{size.width}</p>
    </div>
  );
};
export default useResize;
