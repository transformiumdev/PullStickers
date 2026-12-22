import { usePreferences } from "../../hooks/usePreferences";

export default function About() {
  const { t } = usePreferences();

  return (
    <section id="abo" className="w-full scroll-mt-24 bg-[var(--surf)] px-6 py-20 md:px-12 md:py-28 lg:px-24 xl:px-36">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold leading-tight text-[var(--text)] sm:text-4xl">{t.about.title}</h2>
          <p className="mt-4 text-sm leading-6 text-[var(--text-sec)] sm:text-base sm:leading-7">{t.about.intro}</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
          {t.about.points.map(([title, text]) => (
            <article key={title} className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-lg">
              <h3 className="text-lg font-bold text-[var(--text)]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--text-sec)]">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
