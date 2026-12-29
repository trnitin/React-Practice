import { useState } from "react";
import StarRating from "../components/StarRating.jsx";

export default function StarRatingPage() {
  const [rating, setRating] = useState(0);

  return (
    <div className="page">
      <h1>Star Rating</h1>
      <p className="muted">
        Hover previews, click to set, click the same star to clear, and arrow keys
        when focused. Hover state and committed value are kept separate.
      </p>

      <StarRating value={rating} onChange={setRating} count={5} />
      <p className="muted">
        Selected: <strong>{rating || "none"}</strong>
      </p>
    </div>
  );
}
