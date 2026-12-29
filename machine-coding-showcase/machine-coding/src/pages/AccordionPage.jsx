import { useState } from "react";
import Accordion from "../components/Accordion.jsx";

const ITEMS = [
  { title: "What is this?", content: <p>A collapsible section component.</p> },
  { title: "How does it work?", content: <p>Each header toggles its panel.</p> },
  { title: "Single or multiple?", content: <p>Flip the switch above to compare.</p> },
];

export default function AccordionPage() {
  const [multiple, setMultiple] = useState(false);

  return (
    <div className="page">
      <h1>Accordion</h1>
      <p className="muted">
        Open-set state with <code>aria-expanded</code>. The common follow-up is the
        single-open vs multi-open switch — here it is live:
      </p>

      <label className="switch">
        <input
          type="checkbox"
          checked={multiple}
          onChange={(e) => setMultiple(e.target.checked)}
        />
        Allow multiple open
      </label>

      <Accordion items={ITEMS} allowMultiple={multiple} />
    </div>
  );
}
