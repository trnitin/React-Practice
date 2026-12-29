import { useState, useEffect } from "react";

export const useCarousel = (length, time) => {
  const [activeImage, setActiveImage] = useState(0);
  useEffect(() => {
    let interval = setInterval(() => {
      setActiveImage((prev) => {
        if (prev >= length) {
          return 0;
        } else {
          return prev + 1;
        }
      });
    }, time);
    return () => clearInterval(interval);
  }, []);
  return { activeImage };
};
