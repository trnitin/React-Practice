import { useSelector, useDispatch } from "react-redux";
import {
  selectCartItems,
  selectCartCount,
  selectCartTotal,
  removeFromCart,
  clearCart,
} from "../features/cart/cartSlice";

/**
 * Reads LOCAL state via selectors (the classic slice, not RTK Query).
 * Shows the two systems living side by side in one store.
 */
export default function Cart() {
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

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
