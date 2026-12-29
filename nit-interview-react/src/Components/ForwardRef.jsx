import React, { useRef, forwardRef } from "react";

function ForwardRefs() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <CustomInput ref={inputRef} placeholder="Type here..." />
      <button onClick={handleFocus}>Focus the input</button>
    </div>
  );
}
export const CustomInput = forwardRef((props, ref) => {
  return <input ref={ref} {...props} />;
});

export default ForwardRefs;
