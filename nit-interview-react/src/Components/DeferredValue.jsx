import { useState, useDeferredValue } from "react";

const DeferredValue = () => {
  const [keyword, setKeyword] = useState("");
  const deferredKeyword = useDeferredValue(keyword);
  return (
    <>
      <input value={keyword} onChange={(e) => setKeyword(e.target.value)} />
      {/* <HeavyComponent keyword={keyword} /> */}
      <HeavyComponent keyword={deferredKeyword} />
    </>
  );
};

export const HeavyComponent = ({ keyword }) => {
  const init = performance.now();
  while (init > performance.now() - 200) {
    //Slowing down the component on purpose.
  }
  return (
    <>
      <h2>I am a slow component</h2>
      {keyword}
    </>
  );
};

export default DeferredValue;
