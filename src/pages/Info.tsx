import { usePreferences } from "../hooks/usePreferences";
import type { Translation } from "../i18n/translations";

export default function InfoPage({ page }: { page: keyof Translation["pages"] }) {
  const { t } = usePreferences();
  const { title, intro, sections } = t.pages[page];

  return (
    <section className="mx-auto w-full max-w-3xl px-6 pb-20 pt-28 md:pt-36">
      <h1 className="font-display text-3xl leading-tight sm:text-4xl">{title}</h1>
      <p className="mt-4 leading-7 text-[var(--text-sec)]">{intro}</p>

      <div className="mt-10 space-y-4">
        {sections.map(([heading, text]) => (
          <article key={heading} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
            <h2 className="text-lg font-bold">{heading}</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--text-sec)]">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
