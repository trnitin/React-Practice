import { NavLink } from "react-router";
import { useAuth } from "../contexts/Auth-context";
const Navbar = () => {
  const activeStyle = ({ isActive }) => ({
    fontWeight: isActive ? "bold" : "normal",
    color: isActive ? "blue" : "black",
    textDecoration: isActive ? "underline" : "none",
  });
  const { login, logOut, user } = useAuth();
  return (
    <nav>
      <NavLink to="/" style={activeStyle}>
        Home
      </NavLink>{" "}
      |{" "}
      <NavLink to="/products" style={activeStyle}>
        Products
      </NavLink>{" "}
      |{" "}
      <NavLink to="/cart" style={activeStyle}>
        Cart
      </NavLink>{" "}
      |{" "}
      {user && user?.name ? (
        <button onClick={logOut}>logout</button>
      ) : (
        <button onClick={login}>login</button>
      )}
    </nav>
  );
};
export default Navbar;
