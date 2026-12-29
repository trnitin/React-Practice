import { Link, NavLink } from "react-router-dom";
import useCart from "../../hooks/useCart";
const Navbar = () => {
  const { totalQuantity } = useCart();
  return (
    <>
      <ul
        style={{
          display: "flex",
          justifyContent: "flex-start",
          gap: "20px",
          width: "95%",
          listStyle: "none",
        }}
      >
        <li>
          <NavLink to="/">Home</NavLink>
        </li>{" "}
        |{" "}
        <li>
          <NavLink to="/products">Products</NavLink>
        </li>{" "}
        |{" "}
        <li>
          <NavLink to="/cart">Cart</NavLink>
          <span
            style={{
              width: "22px",
              height: "22px",
              borderRadius: "50%",
              backgroundColor: "blue",
              position: "absolute",
              transform: "translate(4px, -5px)",
            }}
          >
            <label
              for="cart"
              style={{
                color: "white",
                position: "relative",
                left: "6px",
                top: "-1px",
                fontSize: "15px",
              }}
            >
              {totalQuantity}
            </label>
          </span>
        </li>
      </ul>
    </>
  );
};

export default Navbar;
