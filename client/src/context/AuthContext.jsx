import React, { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

const getStoredAuth = () => {
  const raw = localStorage.getItem("smartspend_auth");
  return raw ? JSON.parse(raw) : null;
};

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(getStoredAuth);

  const saveAuth = (nextAuth) => {
    if (nextAuth) {
      localStorage.setItem("smartspend_auth", JSON.stringify(nextAuth));
    } else {
      localStorage.removeItem("smartspend_auth");
    }
    setAuth(nextAuth);
  };

  const value = useMemo(
    () => ({
      auth,
      setAuth: saveAuth
    }),
    [auth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
