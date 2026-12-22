import { useLanguage } from "../../hooks/useLanguage";
import { translations } from "../../i18n/traduicteur";
import { ArrowRight, Category } from "iconsax-react";


import imgHero from "../../assets/images/photo-hero-ensemble.png"

export default function HeroSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="hero"
      className="w-full px-5 pt-20 pb-12 md:pt-28 md:pb-16"
    >
      <div className="mx-auto max-w-6xl">

        {/* TEXT CONTENT */}
        <div className="mx-auto max-w-3xl text-center">


        <h1 className="mt-6 font-display text-3xl leading-[0.9] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
  Make your world
  <span className="block text-[var(--accent)]">
    more personal.
  </span>
</h1>

         <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[var(--text-sec)] sm:text-base sm:leading-7">
  Discover unique stickers inspired by technology, creativity
  and everyday life. Give your favorite objects a personality.
</p>
          {/* BUTTONS */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">

            <a
              href="#shop"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:opacity-90 sm:w-auto"
            >
              Découvrir la boutique
              <ArrowRight size={18} color="currentColor" />
            </a>

            <a
              href="#cat"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] sm:w-auto"
            >
              <Category size={18} color="currentColor" />
              Explorer les catégories
            </a>

          </div>
        </div>

 {/* HERO IMAGE */}
<div className="relative mx-auto mt-10 w-full max-w-5xl md:mt-4">

  {/* Halo dégradé étendu */}
  <div className="absolute -inset-12 rounded-[50%] bg-gradient-to-r from-violet-500 to-cyan-500 opacity-40 blur-[90px]" />

  <img
    src={imgHero}
    alt="Stickers PullStickers sur un ordinateur, un smartphone et des accessoires"
    className="relative h-[180px] w-full rounded-2xl object-cover sm:h-[240px] md:h-[320px] lg:h-[380px]"
  />

</div>
      </div>
    </section>
  );
}