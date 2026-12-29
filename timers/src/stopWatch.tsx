import { useState, useRef } from "react";
const StopWatch = () => {
  const timer = useRef(0);
  const [time, stopTime] = useState(0);
  const [started, setStarted] = useState(false);

  const startTimer = () => {
    if (!started) {
      setStarted(true);
      setInterval(() => {
        // stopTime((prev) => prev + 1);
      }, 1000);
    }
    // timer = setInterval(() => {
    //   stopTime((prev) => prev + 1);
    // }, 1000);
  };
  const pauseTimer = () => {
    if (started) {
      setStarted(false);
    }
  };
  return (
    <>
      <button onClick={startTimer}>start</button>
      <button onClick={pauseTimer}>stop</button>
      {timer.current}
    </>
  );
};

export default StopWatch;
