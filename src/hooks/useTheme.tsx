import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("Use useTheme() in ThemeProvider.");
  return ctx;
}

export default useTheme;
