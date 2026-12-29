import { useEffect, useState, useRef, useLayoutEffect } from "react";

const LayoutEffect = () => {
  const [show, setShow] = useState(false);
  const [top, setTop] = useState(0);
  const buttonRef = useRef(null);

  // useEffect(() => {
  //   // if (buttonRef.current === null || !show) return setTop(0);
  //   if(!show){
  //     setTop(0)
  //   }
  //   const { bottom } = buttonRef.current.getBoundingClientRect();
  //   setTop(30);
  //   // setTop(bottom + 30)
  // }, [show]);

  useLayoutEffect(() => {
    if (buttonRef.current === null || !show) return setTop(0);
    const { bottom } = buttonRef.current.getBoundingClientRect();
    setTop(bottom + 30);
  }, [show]);

  const now = performance.now();
  while (now > performance.now() - 200) {
    //Do something
  }

  return (
    <>
      <button ref={buttonRef} onClick={() => setShow((s) => !s)}>
        Show
      </button>
      {show && (
        <div
          className="tooltip"
          style={{
            top: `${top}px`,
          }}
        >
          Some text ...
        </div>
      )}
    </>
  );
};

export default LayoutEffect;
