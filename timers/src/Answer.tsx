import React, { useState, useEffect, useRef } from "react";

// 🔹 HOC to inject stopwatch logic
function withStopwatch(WrappedComponent) {
  return function StopwatchHOC(props) {
    const [time, setTime] = useState(0); // time in ms
    const [running, setRunning] = useState(false);
    const timerRef = useRef(0);

    useEffect(() => {
      if (running) {
        timerRef.current = setInterval(() => {
          setTime((prev) => prev + 10); // update every 10ms
        }, 10);
      } else {
        clearInterval(timerRef.current);
      }
      return () => clearInterval(timerRef.current);
    }, [running]);

    const handleStart = () => {
      if (!running) setRunning(true);
    };

    const handlePause = () => {
      setRunning(false);
    };

    return (
      <WrappedComponent
        {...props}
        time={time}
        onStart={handleStart}
        onPause={handlePause}
      />
    );
  };
}

// 🔹 Stopwatch UI component (gets data from HOC)
function StopwatchDisplay({ time, onStart, onPause }) {
  const seconds = Math.floor(time / 1000);
  const milliseconds = Math.floor((time % 1000) / 10); // two digits

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h1 className="text-4xl font-bold">
        {String(seconds).padStart(2, "0")}.
        {String(milliseconds).padStart(2, "0")}
      </h1>
      <div className="flex gap-4">
        <button
          className="bg-green-500 text-white px-4 py-2 rounded-2xl"
          onClick={onStart}
        >
          Start
        </button>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded-2xl"
          onClick={onPause}
        >
          Pause
        </button>
      </div>
    </div>
  );
}

// 🔹 Wrap the display component with HOC
const Stopwatch = withStopwatch(StopwatchDisplay);

// export default function App() {
//   return (
//     <div className="flex justify-center items-center h-screen bg-gray-100">
//       <Stopwatch />
//     </div>
//   );
// }
