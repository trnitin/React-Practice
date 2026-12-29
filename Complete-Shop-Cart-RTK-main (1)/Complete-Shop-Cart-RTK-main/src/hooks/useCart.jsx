import { useSelector, useDispatch } from "react-redux";
import { updateCart } from "../pages/Cart/CartSlice";

const useCart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.cart);

  const addToCart = (event, ele) => {
    event.stopPropagation();
    console.log(ele);
    const carts = [...cart];
    const present = carts.filter((item) => item?.id == ele?.id);
    if (present.length > 0) {
      let updatedCart = carts.map((item) => {
        if (item?.id === ele?.id) {
          return {
            ...item,
            quantity: item?.quantity + 1,
            total: +parseFloat(item?.total + item?.price).toFixed(2),
          };
        }
        return item;
      });
      dispatch(updateCart(updatedCart));
    } else {
      carts.push({ ...ele, total: ele?.price, quantity: 1 });
      dispatch(updateCart(carts));
    }
  };

  const removeFromCart = (event, ele) => {
    event.stopPropagation();
    const carts = [...cart];
    const updatedCart = carts
      .map((item) => {
        if (item?.id == ele?.id) {
          return item?.quantity > 1
            ? {
                ...item,
                quantity: item?.quantity - 1,
                total: +parseFloat(item?.total - item?.price).toFixed(2),
              }
            : null;
        }
        return item;
      })
      .filter(Boolean);
    dispatch(updateCart(updatedCart));
  };

  const totalQuantity = useMemo(() => {
    return cart.reduce((acc, next) => acc + next?.quantity, 0);
  }, [cart]);

  const totalAmount = useMemo(() => {
    return +parseFloat(
      cart.reduce((acc, next) => acc + next?.total, 0)
    ).toFixed(2);
  }, [cart]);

  return { addToCart, removeFromCart, cart, totalQuantity, totalAmount };
};

export default useCart;
