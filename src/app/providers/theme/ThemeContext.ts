import { createContext } from "react";
import type { ThemeType } from "../../../types/global.types";

type ThemeContextType = { theme: ThemeType; toggle: () => void };

const ThemeContext = createContext<ThemeContextType | null>(null);

export default ThemeContext;
