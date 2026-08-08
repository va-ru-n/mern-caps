import { createContext, useContext, useEffect, useMemo, useState } from "react";
import client from "../api/client";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("hackhub_token");
    if (!token) {
      setLoading(false);
      return;
    }

    client
      .get("/auth/me")
      .then((response) => setUser(response.data.user))
      .catch(() => {
        localStorage.removeItem("hackhub_token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const response = await client.post("/auth/login", { email, password });
    localStorage.setItem("hackhub_token", response.data.token);
    setUser(response.data.user);
    return response.data.user;
  };

  const signup = async (payload) => {
    const response = await client.post("/auth/signup", payload);
    localStorage.setItem("hackhub_token", response.data.token);
    setUser(response.data.user);
    return response.data.user;
  };

  const logout = () => {
    localStorage.removeItem("hackhub_token");
    setUser(null);
  };

  const refreshUser = async () => {
    const response = await client.get("/auth/me");
    setUser(response.data.user);
  };

  const value = useMemo(
    () => ({ user, loading, login, signup, logout, refreshUser, setUser }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
