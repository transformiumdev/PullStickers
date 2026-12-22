import { useTheme } from "../../hooks/useTheme";
import { Sun1, Moon, Monitor } from "iconsax-react";

export default function ThemeSelector() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surf)] p-1">

      <button
        onClick={() => setTheme("light")}
        className={`rounded-lg p-2 transition-all duration-200 ${
          theme === "light"
            ? "bg-[var(--accent)] text-white shadow-sm"
            : "text-[var(--text-sec)] hover:text-[var(--accent)]"
        }`}
      >
        <Sun1 size={20} color="currentColor" variant="Linear" />
      </button>

      <button
        onClick={() => setTheme("dark")}
        className={`rounded-lg p-2 transition-all duration-200 ${
          theme === "dark"
            ? "bg-[var(--accent)] text-white shadow-sm"
            : "text-[var(--text-sec)] hover:text-[var(--accent)]"
        }`}
      >
        <Moon size={20} color="currentColor" variant="Linear" />
      </button>

      <button
        onClick={() => setTheme("system")}
        className={`rounded-lg p-2 transition-all duration-200 ${
          theme === "system"
            ? "bg-[var(--accent)] text-white shadow-sm"
            : "text-[var(--text-sec)] hover:text-[var(--accent)]"
        }`}
      >
        <Monitor size={20} color="currentColor" variant="Linear" />
      </button>

    </div>
  );
}