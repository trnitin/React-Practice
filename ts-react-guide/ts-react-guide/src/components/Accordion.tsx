import { useState, type ReactNode } from "react";

export interface AccordionItem {
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean; // optional prop (note the `?`)
}

export default function Accordion({ items, allowMultiple = false }: AccordionProps) {
  // Set<number> — the generic says what the set holds
  const [open, setOpen] = useState<Set<number>>(() => new Set());

  const toggle = (i: number) => {
    setOpen((prev) => {
      const next = new Set<number>(allowMultiple ? prev : []);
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
              <span className={`accordion__chevron ${isOpen ? "is-open" : ""}`}>⌄</span>
            </button>
            {isOpen && <div className="accordion__panel">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
