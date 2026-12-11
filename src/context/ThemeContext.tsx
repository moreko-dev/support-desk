import { createContext, useEffect, useState } from "react";

const THEME_KEY = "theme";

type Theme = "light" | "dark";
type ThemeContextType = { theme: Theme; toggle: () => void };

function getDefaultTheme(): Theme {
  return (localStorage.getItem(THEME_KEY) as Theme) ?? "light";
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getDefaultTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    localStorage.setItem(THEME_KEY, newTheme);
    setTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeContext;
