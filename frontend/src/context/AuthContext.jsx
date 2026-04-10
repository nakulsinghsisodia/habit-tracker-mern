import React, { createContext, useState, useEffect } from "react";
import { login, register } from "../services/authApi";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
    setLoading(false);
  }, []);

  const loginUser = async (email, password) => {
    const data = await login(email, password);
    setUser(data);
    localStorage.setItem("userInfo", JSON.stringify(data));
  };

  const registerUser = async (name, email, password) => {
    const data = await register(name, email, password);
    setUser(data);
    localStorage.setItem("userInfo", JSON.stringify(data));
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem("userInfo");
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, registerUser, logoutUser, loading }}>
        {children}
    </AuthContext.Provider>
  );
};
