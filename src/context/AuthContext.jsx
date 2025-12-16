import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

const ADMIN_EMAIL = "admin@shop.com";
const ADMIN_PASSWORD = "admin123";

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const savedAdmin = localStorage.getItem("admin");
    if (savedAdmin) {
      setAdmin(JSON.parse(savedAdmin));
    }
  }, []);

  const adminLogin = (email, password) => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const adminUser = { email, role: "admin" };
      localStorage.setItem("admin", JSON.stringify(adminUser));
      setAdmin(adminUser);
      return true;
    }
    return false;
  };

  const adminLogout = () => {
    localStorage.removeItem("admin");
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, adminLogin, adminLogout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
