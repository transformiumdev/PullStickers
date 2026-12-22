import { useState } from "react";
import { HambergerMenu, CloseCircle } from "iconsax-react";

import Logo from "../ui/Logo";
import Nav from "../ui/Nav";
import ThemeSelector from "../ui/ThemeSelector";

export default function NavBarre() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full backdrop-blur-2xl">

      <div className="mx-auto flex w-full items-center justify-between px-5 py-1 md:px-10 lg:px-20 xl:px-32">

        <Logo />

        {/* Navigation desktop */}
        <div className="hidden md:block">
          <Nav />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">

          {/* Thème desktop uniquement */}
          <div className="hidden md:block">
            <ThemeSelector />
          </div>

          {/* Hamburger mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-[var(--text)] hover:bg-[var(--surf)] md:hidden"
            aria-label="Ouvrir ou fermer le menu"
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
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-5 py-6 md:hidden">

          <div onClick={() => setMenuOpen(false)}>
            <Nav />
          </div>

          <div className="mt-6 border-t border-[var(--border)] pt-5">
            <p className="mb-3 text-sm font-medium text-[var(--text-sec)]">
              Apparence
            </p>
            <ThemeSelector />
          </div>

        </div>
      )}
    </header>
  );
}