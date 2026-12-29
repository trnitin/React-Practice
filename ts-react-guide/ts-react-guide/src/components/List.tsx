import type { ReactNode } from "react";

/**
 * A GENERIC component. <T> is a type variable filled in at the call site:
 *   <List items={products} getKey={p => p.id} renderItem={p => p.title} />
 * TS then knows `item` is a Product inside getKey/renderItem. One component,
 * type-safe for any shape of data.
 */
interface ListProps<T> {
  items: T[];
  getKey: (item: T) => string | number;
  renderItem: (item: T) => ReactNode;
}

export default function List<T>({ items, getKey, renderItem }: ListProps<T>) {
  return (
    <ul className="list">
      {items.map((item) => (
        <li key={getKey(item)} className="list__row">
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
}
