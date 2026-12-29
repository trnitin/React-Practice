import { useId, useState, type ReactNode } from "react";

// Each tab is an object with a label and renderable content.
export interface TabItem {
  label: string;
  content: ReactNode;
}

interface TabsProps {
  items: TabItem[];
}

export default function Tabs({ items }: TabsProps) {
  const [active, setActive] = useState(0); // inferred as number
  const baseId = useId();

  const onKeyDown = (e: React.KeyboardEvent) => {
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
            tabIndex={active === i ? 0 : -1}
            className={`tabs__tab ${active === i ? "is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="tabs__panel">
        {items[active]?.content}
      </div>
    </div>
  );
}
