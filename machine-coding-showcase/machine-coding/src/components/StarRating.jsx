import { useState } from "react";

/**
 * Star rating (controlled). Props: value, onChange, count = 5.
 * Interview points: hover preview vs committed value (two bits of state),
 * click to set, keyboard support (arrows), and aria for accessibility.
 */
export default function StarRating({ value = 0, onChange, count = 5 }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value; // hover wins while pointing

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp")
      onChange(Math.min(value + 1, count));
    if (e.key === "ArrowLeft" || e.key === "ArrowDown")
      onChange(Math.max(value - 1, 0));
  };

  return (
    <div
      className="stars"
      role="slider"
      aria-valuemin={0}
      aria-valuemax={count}
      aria-valuenow={value}
      aria-label="Rating"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseLeave={() => setHover(0)}
    >
      {Array.from({ length: count }, (_, idx) => {
        const n = idx + 1;
        return (
          <button
            key={n}
            type="button"
            className={`star ${n <= shown ? "is-filled" : ""}`}
            onMouseEnter={() => setHover(n)}
            onClick={() => onChange(n === value ? 0 : n)} // click same star clears
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            tabIndex={-1}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}
