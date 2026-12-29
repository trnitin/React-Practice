import { useState } from "react";

interface StarRatingProps {
  value: number;
  onChange: (value: number) => void; // typed callback prop
  count?: number;
}

export default function StarRating({ value, onChange, count = 5 }: StarRatingProps) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") onChange(Math.min(value + 1, count));
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") onChange(Math.max(value - 1, 0));
  };

  return (
    <div
      className="stars"
      role="slider"
      aria-valuemin={0}
      aria-valuemax={count}
      aria-valuenow={value}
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
            onClick={() => onChange(n === value ? 0 : n)}
            tabIndex={-1}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}
