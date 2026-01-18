import { createContext, useContext, useEffect, useState } from "react";
import { getToken, saveAuth, clearAuth } from "../utils/storage";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(getToken());

  useEffect(() => {
    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setUser({
        user_id: payload.user_id,
        role: payload.role,
        hospital_id: payload.hospital_id,
      });
    }
  }, [token]);

  const setAuthData = (data) => {
    saveAuth(data);
    setToken(data.access_token);
  };

  const logout = () => {
    clearAuth();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, setAuthData, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
