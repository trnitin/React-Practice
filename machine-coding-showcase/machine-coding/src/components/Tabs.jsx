import { useId, useState } from "react";

/**
 * Accessible tabs. items = [{ label, content }].
 * Interview points: roving state, role=tablist/tab/tabpanel, aria-selected,
 * and ArrowLeft/ArrowRight keyboard navigation between tabs.
 */
export default function Tabs({ items }) {
  const [active, setActive] = useState(0);
  const baseId = useId();

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") setActive((i) => (i + 1) % items.length);
    if (e.key === "ArrowLeft") setActive((i) => (i - 1 + items.length) % items.length);
  };

  return (
    <div className="tabs">
      <div className="tabs__list" role="tablist" onKeyDown={onKeyDown}>
        {items.map((item, i) => (
          <button
            key={item.label}
            role="tab"
            id={`${baseId}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${baseId}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            className={`tabs__tab ${active === i ? "is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, i) =>
        active === i ? (
          <div
            key={item.label}
            role="tabpanel"
            id={`${baseId}-panel-${i}`}
            aria-labelledby={`${baseId}-tab-${i}`}
            className="tabs__panel"
          >
            {item.content}
          </div>
        ) : null
      )}
    </div>
  );
}
