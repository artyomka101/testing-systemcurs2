import { createContext, useState, useContext } from "react";
import type { ReactNode } from "react";
import type { Role } from "../types";

type AuthContextType = {
  role: Role | null;
  login: (role: Role) => void;
  logout: () => void;
};

type AuthProvideProps = {
  children: ReactNode;
};

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = "testing-role";

function getSavedRole(): Role | null {
  const saveRole = localStorage.getItem(STORAGE_KEY);
  return saveRole === "student" || saveRole === "admin" ? saveRole : null;
}

export function AuthProvider({ children }: AuthProvideProps) {
  const [role, setRole] = useState<Role | null>(getSavedRole);

  function login(newRole: Role) {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.setItem(STORAGE_KEY, newRole);
    setRole(newRole);
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    setRole(null);
  }

  return (
    <AuthContext.Provider value={{ role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth используется только внутри провайдера");
  }
  return context;
}
