import illustration from "../../assets/images/hero-violet.svg";
import { usePreferences } from "../../hooks/usePreferences";

export default function About() {
  const { t } = usePreferences();

  return (
    <section id="abo" className="w-full scroll-mt-20 bg-[var(--surf)] px-6 py-24 sm:px-10 md:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold leading-tight text-[var(--text)] sm:text-4xl">{t.about.title}</h2>
            {t.about.paragraphs.map((text) => (
              <p key={text} className="mt-5 text-sm leading-7 text-[var(--text-sec)] sm:text-base sm:leading-8">{text}</p>
            ))}
          </div>
          {/* Fond clair fixe pour que les contours noirs restent lisibles en thème sombre */}
          <div className="rounded-[2rem] bg-white p-5 shadow-lg sm:p-8">
            <img src={illustration} alt="" width={900} height={620} loading="lazy" className="h-auto w-full" />
          </div>
        </div>

        <div className="mt-20 grid gap-x-16 sm:grid-cols-2">
          {t.about.points.map(([title, text]) => (
            <div key={title} className="border-t border-[var(--border)] py-7">
              <h3 className="text-lg font-bold text-[var(--text)]">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-[var(--text-sec)]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
