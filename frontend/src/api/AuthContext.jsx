import { createContext, useContext, useState } from "react";
import api from "./client.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("tiviti_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("tiviti_user", JSON.stringify(data));
    setUser(data);
    return data;
  };

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    localStorage.setItem("tiviti_user", JSON.stringify(data));
    setUser(data);
    return data;
  };

  // Used by Google sign-in — the caller already has the auth payload back
  // from the API and just needs it persisted into session state.
  const setSession = (data) => {
    localStorage.setItem("tiviti_user", JSON.stringify(data));
    setUser(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("tiviti_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, setSession }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
