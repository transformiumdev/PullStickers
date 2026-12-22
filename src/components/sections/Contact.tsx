import { Send2 } from "iconsax-react";

import { whatsappUrl } from "../../config/contact";
import { usePreferences } from "../../hooks/usePreferences";

export default function Contact() {
  const { t } = usePreferences();

  return (
    <section id="cont" className="w-full scroll-mt-24 px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-[var(--border)] bg-[var(--card)] px-6 py-12 text-center shadow-lg md:px-12">
        <h2 className="text-3xl font-semibold leading-tight text-[var(--text)] sm:text-4xl">{t.contact.title}</h2>
        <p className="mt-4 text-sm leading-6 text-[var(--text-sec)] sm:text-base">{t.contact.intro}</p>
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
      </div>
    </section>
  );
}
