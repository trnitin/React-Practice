import { useState, useRef, useEffect } from "react";
import { useTimerHook } from "./timer-hook";
const SetTimer = () => {
  const { time, timerStart, timerStop } = useTimerHook();
  const {
    time: time1,
    timerStart: timeStart1,
    timerStop: timeStop1,
  } = useTimerHook();
  //   const [time, setTime] = useState(0);
  //   const [running, setRunning] = useState(false);
  //   const showTime = useRef();

  //   useEffect(() => {
  //     if (running) {
  //       showTime.current = setInterval(() => {
  //         setTime((prev) => prev + 10);
  //       }, 10);
  //     } else {
  //       clearInterval(showTime.current);
  //     }
  //     return () => clearInterval(showTime.current);
  //   }, [running]);

  //   const timerStart = () => {
  //     if (!running) {
  //       setRunning(true);
  //     }
  //   };

  //   const timerStop = () => {
  //     setRunning(false);
  //   };

  const seconds = Math.ceil(time / 1000);
  const ms = Math.ceil((time % 1000) / 10);

  const seconds1 = Math.ceil(time1 / 1000);
  const ms1 = Math.ceil((time1 % 1000) / 10);
  return (
    <div>
      <>
        <h1>
          SS:MS: {seconds}:{ms}
        </h1>

        <button onClick={timerStart}>Start</button>
        <button onClick={timerStop}>End</button>
      </>
      <>
        <h1>
          SS:MS: {seconds1}:{ms1}
        </h1>

        <button onClick={timeStart1}>Start</button>
        <button onClick={timeStop1}>End</button>
      </>
    </div>
  );
};
export default SetTimer;

//   useEffect(() => {
//     let current;
//     if (running) {
//       current = setInterval(() => {
//         setTime((prev) => prev + 10);
//       }, 10);
//     } else {
//       clearInterval(current);
//     }
//     return () => clearInterval(current);
//   }, [running]);
