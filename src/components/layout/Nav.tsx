
import { Link } from "react-router";

interface NavProps {
  onNavigate?: () => void;
}

export default function Nav({ onNavigate }: NavProps) {
  const navList = [
    { nav: "Home", path: "/#hero" },
    { nav: "Categories", path: "/#cat" },
    { nav: "Shop", path: "/shop" },
    { nav: "About", path: "/#abo" },
    { nav: "Contact", path: "/#cont" },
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
