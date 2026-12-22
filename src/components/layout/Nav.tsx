import { Link } from "react-router";

import { usePreferences } from "../../hooks/usePreferences";

interface NavProps {
  onNavigate?: () => void;
}

export default function Nav({ onNavigate }: NavProps) {
  const { t } = usePreferences();
  const navList = [
    { nav: t.nav.home, path: "/#hero" },
    { nav: t.nav.categories, path: "/#cat" },
    { nav: t.nav.shop, path: "/shop" },
    { nav: t.nav.about, path: "/about" },
    { nav: t.nav.contact, path: "/contact" },
  ];

  return (
    <nav className="flex flex-col items-start gap-5 text-sm font-medium lg:flex-row lg:items-center lg:gap-8">
      {navList.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          onClick={onNavigate}
          className="w-full text-[var(--text-sec)] transition-colors duration-200 hover:text-[var(--accent)] lg:w-auto"
        >
          {item.nav}
        </Link>
      ))}
    </nav>
  );
}
