import { createContext, useState, useContext } from "react";
import type { ReactNode } from "react";

export type Theme = "light" | "dark";

type ThemeContext = {
  theme: Theme;
  toggleTheme: () => void;
};

type ThemeContextProps = {
  children: ReactNode;
};

const ThemeContext = createContext<ThemeContext | null>(null);

export function ThemeProvider({ children }: ThemeContextProps) {
  const [theme, setTheme] = useState<Theme>("light");

  function toggleTheme() {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme используется только внутри провайдера");
  }
  return context;
}