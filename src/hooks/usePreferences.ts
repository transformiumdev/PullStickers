import { useContext } from "react";

import { PreferencesContext } from "../context/preferences";
import { translations } from "../i18n/translations";

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error("PreferencesProvider manquant");
  return { ...context, t: translations[context.language] };
}
