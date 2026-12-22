import { createContext } from "react";
import type { Language } from "../hooks/useLanguage";
import type { Theme } from "../hooks/useTheme";

export interface Preferences {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: Language;
  setLanguage: (language: Language) => void;
}

export const PreferencesContext = createContext<Preferences | null>(null);
