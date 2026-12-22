import { useState } from "react";

export type Language = "fr" | "en";

export function useLanguage() {
  const [language] = useState<Language>(() => {
    const browserLanguage = navigator.language
      .toLowerCase()
      .split("-")[0];

    return browserLanguage === "en" ? "en" : "fr";
  });

  return { language };
}