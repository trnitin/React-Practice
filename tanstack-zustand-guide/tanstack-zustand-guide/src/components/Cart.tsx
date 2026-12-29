import { useCartStore, selectCount, selectTotal } from "../store/cartStore";

/**
 * Reading Zustand: call the hook with a SELECTOR so the component only
 * re-renders when that slice changes. Pulling actions out is free (they're stable).
 */
export default function Cart() {
  const items = useCartStore((s) => s.items);
  const count = useCartStore(selectCount);
  const total = useCartStore(selectTotal);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const clearCart = useCartStore((s) => s.clearCart);

  return (
    <aside className="cart">
      <h3>Cart ({count})</h3>
      {items.length === 0 ? (
        <p className="muted">Empty</p>
      ) : (
        <>
          <ul className="cart__list">
            {items.map((i) => (
              <li key={i.id}>
                <span>
                  {i.title} × {i.qty}
                </span>
                <button className="link-btn" onClick={() => removeFromCart(i.id)}>
                  remove
                </button>
              </li>
            ))}
          </ul>
          <p className="cart__total">Total: ${total.toFixed(2)}</p>
          <button className="btn btn--sm btn--ghost" onClick={clearCart}>
            Clear
          </button>
        </>
      )}
    </aside>
  );
}
