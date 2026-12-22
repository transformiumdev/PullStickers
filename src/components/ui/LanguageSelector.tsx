import { usePreferences } from "../../hooks/usePreferences";

export default function LanguageSelector() {
  const { language, setLanguage, t } = usePreferences();

  return (
    <div role="group" aria-label={t.ui.language} className="flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surf)] p-1">
      {(["fr", "en"] as const).map((code) => (
        <button
          key={code}
          onClick={() => setLanguage(code)}
          aria-pressed={language === code}
          className={`rounded-lg px-2.5 py-2 text-xs font-semibold uppercase transition-all duration-200 ${
            language === code
              ? "bg-[var(--accent)] text-white shadow-sm"
              : "text-[var(--text-sec)] hover:text-[var(--accent)]"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
