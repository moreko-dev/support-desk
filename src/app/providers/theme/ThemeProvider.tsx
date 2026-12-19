import { useEffect, useState } from "react";

import { THEME_KEY } from "../../../constants/Constants";
import type { ThemeType } from "../../../types/global.types";
import ThemeContext from "./ThemeContext";

function getDefaultTheme(): ThemeType {
  return (localStorage.getItem(THEME_KEY) as ThemeType) ?? "light";
}

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeType>(getDefaultTheme());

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

export default ThemeProvider;
