import { useEffect, useState } from "react";

const WindowResize = () => {
  const [windowSize, setWindowSize] = useState({
    height: undefined || 0,
    width: undefined || 0,
  });

  useEffect(() => {
    const resize = () => {
      setWindowSize({
        height: window.innerHeight,
        width: window.innerWidth,
      });
    };
    window.addEventListener("resize", resize);
    resize();
    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);
  return windowSize;
};

export default WindowResize;
