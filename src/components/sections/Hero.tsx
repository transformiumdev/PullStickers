
import { ArrowRight, Category } from "iconsax-react";


import imgHero from "../../assets/images/photo-hero-ensemble.png"

import { whatsappUrl } from "../../config/contact";
import { usePreferences } from "../../hooks/usePreferences";

export default function HeroSection() {
  const { t } = usePreferences();

  return (
    <section
      id="hero"
      className="w-full overflow-x-clip px-5 pt-20 pb-12 md:pt-28 md:pb-16"
    >
      <div className="mx-auto max-w-6xl">

        {/* TEXT CONTENT */}
        <div className="mx-auto max-w-3xl text-center">


        <h1 className="mt-6 font-display text-3xl leading-[0.9] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
  {t.hero.title}
  <span className="block text-[var(--accent)]">
    {t.hero.highlight}
  </span>
</h1>

         <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[var(--text-sec)] sm:text-base sm:leading-7">
  {t.hero.text}
</p>
          {/* BUTTONS */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">

            <a
              href={whatsappUrl(t.ui.helloMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:opacity-90 sm:w-auto"
            >
              {t.hero.order}
              <ArrowRight size={18} color="currentColor" />
            </a>

            <a
              href="#cat"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] sm:w-auto"
            >
              <Category size={18} color="currentColor" />
              {t.hero.categories}
            </a>

          </div>
        </div>

 {/* HERO IMAGE */}
<div className="relative mx-auto mt-10 w-full max-w-5xl md:mt-4">

  {/* Halo dégradé étendu */}
  <div className="absolute -inset-12 rounded-[50%] bg-gradient-to-r from-violet-500 to-cyan-500 opacity-40 blur-[90px]" />

  <img
    src={imgHero}
    alt={t.hero.imageAlt}
    className="relative h-auto w-full rounded-2xl object-cover sm:h-[240px] md:h-[320px] lg:h-[380px]"
  />

</div>
      </div>
    </section>
  );
}