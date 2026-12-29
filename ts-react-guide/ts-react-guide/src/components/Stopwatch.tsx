import { useRef, useState } from "react";

/**
 * Stopwatch. The TS point here is typing timer ids.
 *  - setInterval returns a `number` in browsers but `NodeJS.Timeout` in Node
 *    types. `ReturnType<typeof setInterval>` works in BOTH — use that, not number.
 *  - the interval id lives in a ref (mutable, survives renders, no re-render on change)
 */
export default function Stopwatch() {
  const [ms, setMs] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startedAt = useRef<number>(0);

  const start = () => {
    if (running) return;
    setRunning(true);
    startedAt.current = Date.now() - ms;
    intervalRef.current = setInterval(() => {
      setMs(Date.now() - startedAt.current);
    }, 50);
  };

  const stop = () => {
    setRunning(false);
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const reset = () => {
    stop();
    setMs(0);
  };

  const seconds = (ms / 1000).toFixed(2);

  return (
    <div>
      <div className="clock">{seconds}s</div>
      <div className="row">
        <button className="btn" onClick={start} disabled={running}>
          Start
        </button>
        <button className="btn btn--ghost" onClick={stop} disabled={!running}>
          Stop
        </button>
        <button className="btn btn--ghost" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}
