import { useState, useEffect } from "react";

export const useSliderHook = (number, time) => {
  const [activePage, setActivePage] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActivePage((prev) => {
        if (prev >= number) {
          return 0;
        } else {
          return prev + 1;
        }
      });
    }, time);
    return () => clearInterval(id);
  }, []);
  return { activePage };
};
