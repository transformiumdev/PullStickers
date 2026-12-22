import { Link } from "react-router";

import logo from "../../assets/logos/pullstickers-logo-violet.png";
import { whatsappUrl } from "../../config/contact";
import { usePreferences } from "../../hooks/usePreferences";

const linkClass = "text-[var(--text-sec)] transition-colors hover:text-[var(--accent)]";

export default function Footer() {
  const { t } = usePreferences();
  const groups = [
    { title: t.footer.help, links: [["/faq", t.pages.faq.title], ["/delivery", t.pages.delivery.title], ["/#cont", t.nav.contact]] },
    { title: t.footer.legal, links: [["/terms", t.pages.terms.title], ["/privacy", t.pages.privacy.title]] },
  ];

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surf)] px-6 py-12 text-sm md:px-12 lg:px-24 xl:px-36">
      <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3">
        <div>
          <img src={logo} alt="PullStickers" width={1446} height={709} loading="lazy" className="h-20 w-auto" />
          <p className="mt-3 text-[var(--text-sec)]">{t.footer.tagline}</p>
          <a href={whatsappUrl(t.ui.helloMessage)} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold text-[var(--accent)]">
            {t.ui.whatsapp}
          </a>
        </div>
        {groups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="font-semibold">{group.title}</p>
            <ul className="mt-3 space-y-2">
              {group.links.map(([path, label]) => (
                <li key={path}>
                  <Link to={path} className={linkClass}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-5xl text-[var(--text-sec)]">© {new Date().getFullYear()} PullStickers</p>
    </footer>
  );
}
