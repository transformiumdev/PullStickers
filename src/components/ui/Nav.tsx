
import { Link } from "react-router";

import { useLanguage } from "../../hooks/useLanguage";
import { translations } from "../../i18n/traduicteur";

interface NavProps {
  onNavigate?: () => void;
}

export default function Nav({ onNavigate }: NavProps) {
  const { language } = useLanguage();
  const t = translations[language];

  const navList = [
    { nav: t.home, path: "/#hero" },
    { nav: t.categories, path: "/#cat" },
    { nav: t.stickers, path: "/shop" },
    { nav: t.about, path: "/#abo" },
    { nav: t.contact, path: "/#cont" },
  ];

  return (
    <nav className="flex flex-col items-start gap-5 text-sm font-medium md:flex-row md:items-center md:gap-8">
      {navList.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          onClick={onNavigate}
          className="w-full text-[var(--text-sec)] transition-colors duration-200 hover:text-[var(--accent)] md:w-auto"
        >
          {item.nav}
        </Link>
      ))}
    </nav>
  );
}
