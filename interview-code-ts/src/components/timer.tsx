import { useState, useRef, useEffect } from "react";

const Timer = () => {
  const [time, setTime] = useState<Number>(0);
  const [running, setRunning] = useState<Boolean>(false);
  const timerRef = useRef(0);

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => {
        setTime((prev) => +prev + 10);
      }, 10);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [running]);

  const clickStart = () => {
    if (!running) {
      setRunning(true);
    }
  };

  const clickStop = () => {
    setRunning(false);
  };

  return (
    <div>
      <div style={{ fontWeight: "bold" }}>
        {Math.floor(+time / 1000)}.{Math.floor((+time % 1000) / 10)}
      </div>
      <button onClick={clickStart}>Start</button>
      <button onClick={clickStop}>Stop</button>
    </div>
  );
};

export default Timer;
