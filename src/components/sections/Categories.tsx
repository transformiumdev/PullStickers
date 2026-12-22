import icon from "../../assets/icons/pullstickers-icone-violet.svg";
import CategoryGrid from "../shared/CategoryGrid";
import { usePreferences } from "../../hooks/usePreferences";

export default function Categories() {
  const { t } = usePreferences();

  return (
    <section id="cat" className="w-full scroll-mt-20 px-6 py-24 sm:px-10 md:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <img src={icon} alt="" loading="lazy" className="mx-auto mb-5 h-20 w-20" />
          <span className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surf)] px-4 py-2 text-xs font-semibold text-[var(--accent)]">
            {t.collections.badge}
          </span>
          <h2 className="mt-5 text-3xl font-semibold leading-tight text-[var(--text)] sm:text-4xl">{t.collections.title}</h2>
          {t.collections.paragraphs.map((text) => (
            <p key={text} className="mt-4 text-sm leading-7 text-[var(--text-sec)] sm:text-base sm:leading-8">{text}</p>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          <CategoryGrid />
        </div>
      </div>
    </section>
  );
}
