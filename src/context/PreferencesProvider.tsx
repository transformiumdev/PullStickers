import type { ReactNode } from "react";

import { useLanguageState } from "../hooks/useLanguage";
import { useThemeState } from "../hooks/useTheme";
import { PreferencesContext } from "./preferences";

export default function PreferencesProvider({ children }: { children: ReactNode }) {
  const theme = useThemeState();
  const language = useLanguageState();

  return (
    <PreferencesContext.Provider value={{ ...theme, ...language }}>
      {children}
    </PreferencesContext.Provider>
  );
}
