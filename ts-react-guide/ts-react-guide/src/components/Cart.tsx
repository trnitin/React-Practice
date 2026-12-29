import { useAppDispatch, useAppSelector } from "../app/hooks";
import { removeFromCart, clearCart } from "../features/cart/cartSlice";

/**
 * Reads local state with the PRE-TYPED useAppSelector — `s` is RootState, so
 * `s.cart.items` is known and autocompletes. No annotation needed in the component.
 */
export default function Cart() {
  const items = useAppSelector((s) => s.cart.items);
  const dispatch = useAppDispatch();
  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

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
                <button className="link-btn" onClick={() => dispatch(removeFromCart(i.id))}>
                  remove
                </button>
              </li>
            ))}
          </ul>
          <p className="cart__total">Total: ${total.toFixed(2)}</p>
          <button className="btn btn--sm btn--ghost" onClick={() => dispatch(clearCart())}>
            Clear
          </button>
        </>
      )}
    </aside>
  );
}
