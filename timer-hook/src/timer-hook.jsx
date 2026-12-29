import { useState, useRef, useEffect } from "react";

export const useTimerHook = () => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const showTime = useRef();

  useEffect(() => {
    if (running) {
      showTime.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    } else {
      clearInterval(showTime.current);
    }
    return () => clearInterval(showTime.current);
  }, [running]);

  const timerStart = () => {
    if (!running) {
      setRunning(true);
    }
  };

  const timerStop = () => {
    setRunning(false);
  };

  return { time, timerStart, timerStop };
};
