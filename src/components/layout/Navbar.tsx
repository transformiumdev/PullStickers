import { useState } from "react";
import { HambergerMenu, CloseCircle } from "iconsax-react";

import Logo from "../ui/Logo";
import Nav from "./Nav";
import LanguageSelector from "../ui/LanguageSelector";
import { usePreferences } from "../../hooks/usePreferences";
import ThemeSelector from "../ui/ThemeSelector";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = usePreferences();

  return (
    <header className="fixed top-0 z-50 w-full backdrop-blur-2xl">

      <div className="mx-auto flex w-full items-center justify-between px-5 py-1 md:px-10 lg:px-20 xl:px-32">

        <Logo />

        {/* Navigation desktop */}
        <div className="hidden lg:block">
          <Nav />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">

          <LanguageSelector />

          {/* Thème desktop uniquement */}
          <div className="hidden lg:block">
            <ThemeSelector />
          </div>

          {/* Hamburger mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-[var(--text)] hover:bg-[var(--surf)] lg:hidden"
            aria-label={t.ui.menu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <CloseCircle size={24} color="currentColor" />
            ) : (
              <HambergerMenu size={24} color="currentColor" />
            )}
          </button>

        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[var(--border)] bg-[var(--bg)] px-5 py-6 lg:hidden">

          <div onClick={() => setMenuOpen(false)}>
            <Nav />
          </div>

          <div className="mt-6 border-t border-[var(--border)] pt-5">
            <p className="mb-3 text-sm font-medium text-[var(--text-sec)]">
              {t.ui.appearance}
            </p>
            <ThemeSelector />
          </div>

        </div>
      )}
    </header>
  );
}