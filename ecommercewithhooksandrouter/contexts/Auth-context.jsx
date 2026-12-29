import { createContext, useContext, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
  const navigate = useNavigate();
  const location = useLocation();

  const login = () => {
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: "nitin",
        token: "abcdg^787shd",
      })
    );
    setUser({
      name: "nitin",
      token: "abcdg^787shd",
    });
    navigate(location.pathname);
  };

  const logOut = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, logOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
