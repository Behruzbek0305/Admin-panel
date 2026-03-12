import { createContext, use, useState } from "react";
import { useNavigate } from "react-router";

export const UserContext = createContext(null);

export function UserProvider({ children }) {
  const navigate = useNavigate();

  let locale = localStorage.getItem("token") || false;
  let [user, setUser] = useState(!!locale);

  function login(token) {
    setUser(true);
    localStorage.setItem("token", token);
    navigate("/");
  }

  function logout() {
    setUser(false);
    localStorage.clear();
    navigate("/login");
  }

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}
