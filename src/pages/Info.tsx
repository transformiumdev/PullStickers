import { whatsappUrl } from "../config/contact";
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

      {page === "contact" && (
        <a href={whatsappUrl(t.ui.helloMessage)} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white hover:opacity-90">
          {t.ui.whatsapp}
        </a>
      )}
    </section>
  );
}
