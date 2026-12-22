import { useEffect, useState } from "react";

export type Language = "fr" | "en";

const STORAGE_KEY = "pullstickers-language";

export function useLanguageState() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "fr" || saved === "en") return saved;

    return navigator.language.toLowerCase().startsWith("en") ? "en" : "fr";
  });

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  return { language, setLanguage };
}
