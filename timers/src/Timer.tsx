import React, { useState, useEffect, useRef } from "react";

export default function Stopwatch() {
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

  const seconds = Math.floor(time / 1000);
  const milliseconds = Math.floor((time % 1000) / 10); // two digits

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h1 className="text-4xl font-bold">
        {String(seconds)}.{String(milliseconds)}
      </h1>
      <div className="flex gap-4">
        <button
          className="bg-green-500 text-white px-4 py-2 rounded-2xl"
          onClick={handleStart}
        >
          Start
        </button>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded-2xl"
          onClick={handlePause}
        >
          Pause
        </button>
      </div>
    </div>
  );
}
