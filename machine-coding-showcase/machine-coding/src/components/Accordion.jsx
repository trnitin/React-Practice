import { useState } from "react";

/**
 * Accordion. items = [{ title, content }].
 * `allowMultiple` toggles between "only one open" and "many open".
 * Interview points: controlled open-set, aria-expanded, and the single-vs-multi
 * behaviour switch (a common follow-up).
 */
export default function Accordion({ items, allowMultiple = false }) {
  const [open, setOpen] = useState(() => new Set());

  const toggle = (i) => {
    setOpen((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <div className="accordion__item" key={item.title}>
            <button
              className="accordion__header"
              aria-expanded={isOpen}
              onClick={() => toggle(i)}
            >
              <span>{item.title}</span>
              <span className={`accordion__chevron ${isOpen ? "is-open" : ""}`}>
                ⌄
              </span>
            </button>
            {isOpen && <div className="accordion__panel">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
