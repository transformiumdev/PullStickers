import { usePreferences } from "../../hooks/usePreferences";

// Petits stickers décoratifs reprenant l'univers du visuel principal
const stickers = [
  ["git push", "-rotate-6"],
  ["</>", "rotate-3"],
  ["console.log()", "-rotate-2"],
  ["{ }", "rotate-6"],
  ["def():", "-rotate-3"],
  ["SELECT *", "rotate-2"],
];

export default function About() {
  const { t } = usePreferences();

  return (
    <section id="abo" className="w-full scroll-mt-20 bg-[var(--surf)] px-6 py-24 sm:px-10 md:py-32">
      <div className="mx-auto grid max-w-5xl gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-3xl font-semibold leading-tight text-[var(--text)] sm:text-4xl">{t.about.title}</h2>
          {t.about.paragraphs.map((text) => (
            <p key={text} className="mt-5 text-sm leading-7 text-[var(--text-sec)] sm:text-base sm:leading-8">{text}</p>
          ))}
          <div aria-hidden="true" className="mt-10 flex flex-wrap gap-3">
            {stickers.map(([label, rotation]) => (
              <span key={label} className={`${rotation} rounded-lg border-4 border-white bg-[var(--accent)] px-3 py-1.5 font-mono text-sm font-bold text-white shadow-md`}>
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[var(--border)] self-center">
          {t.about.points.map(([title, text]) => (
            <div key={title} className="py-7 first:pt-0 last:pb-0">
              <h3 className="text-lg font-bold text-[var(--text)]">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-[var(--text-sec)]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
