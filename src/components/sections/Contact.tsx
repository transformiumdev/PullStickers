import { Send2 } from "iconsax-react";

import mockup from "../../assets/images/pullstickers-hero-ensemble.png";
import { whatsappUrl } from "../../config/contact";
import { usePreferences } from "../../hooks/usePreferences";

export default function Contact() {
  const { t } = usePreferences();

  return (
    <section id="cont" className="w-full scroll-mt-20 px-6 py-24 sm:px-10 md:py-32">
      <div className="mx-auto grid max-w-5xl gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-3xl font-semibold leading-tight text-[var(--text)] sm:text-4xl">{t.contact.title}</h2>
          <p className="mt-5 text-sm leading-7 text-[var(--text-sec)] sm:text-base sm:leading-8">{t.contact.intro}</p>
          <p className="mt-4 text-sm leading-7 text-[var(--text-sec)] sm:text-base sm:leading-8">{t.contact.details}</p>
          <a
            href={whatsappUrl(t.ui.helloMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:opacity-90"
          >
            <Send2 size={18} color="currentColor" />
            {t.ui.whatsapp}
          </a>
          <p className="mt-4 text-sm text-[var(--text-sec)]">+243 849 676 676</p>
          <img src={mockup} alt={t.contact.imageAlt} width={1383} height={802} loading="lazy" className="mt-10 h-auto w-full" />
        </div>

        <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-7 shadow-lg sm:p-9">
          <h3 className="text-lg font-bold text-[var(--text)]">{t.contact.stepsTitle}</h3>
          <ol className="mt-7 space-y-7">
            {t.contact.steps.map(([title, text], index) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: "var(--gradient)" }}>
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold text-[var(--text)]">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-[var(--text-sec)]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
