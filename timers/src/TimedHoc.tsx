import React, { useState, useEffect, useRef } from "react";

// 🔹 Define props that the HOC will inject
export interface StopwatchInjectedProps {
  time: number; // in ms
  // running: boolean;
  onStart: () => void;
  onPause: () => void;
}

// 🔹 HOC: Takes a component that needs stopwatch props
function withStopwatch<P extends StopwatchInjectedProps>(
  WrappedComponent: React.ComponentType<P>
) {
  // Return a component with stopwatch logic
  return function StopwatchHOC(props: Omit<P, keyof StopwatchInjectedProps>) {
    const [time, setTime] = useState(0);
    const [running, setRunning] = useState(false);
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
      if (running) {
        timerRef.current = window.setInterval(() => {
          setTime((prev) => prev + 10);
        }, 10);
      } else if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }, [running]);

    const handleStart = () => {
      if (!running) setRunning(true);
    };

    const handlePause = () => {
      setRunning(false);
    };

    return (
      <WrappedComponent
        {...(props as P)}
        time={time}
        // running={running}
        onStart={handleStart}
        onPause={handlePause}
      />
    );
  };
}

// 🔹 UI Component Props (only needs injected props)
type StopwatchDisplayProps = StopwatchInjectedProps;

function StopwatchDisplay({ time, onStart, onPause }: StopwatchDisplayProps) {
  const seconds = Math.floor(time / 1000);
  const milliseconds = Math.floor((time % 1000) / 10);

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h1 className="text-4xl font-bold">
        {String(seconds)}.{String(milliseconds)}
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

export default Stopwatch;
