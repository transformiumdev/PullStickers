
import { Link } from "react-router";
import { ArrowRight } from "iconsax-react";

import CategoryGrid from "../shared/CategoryGrid";

import { useLanguage } from "../../hooks/useLanguage";
import { translations } from "../../i18n/traduicteur";

export default function Categories() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="cat"
     className="w-full scroll-mt-24 px-6 py-24 md:px-12 md:py-28 lg:px-24 xl:px-36"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">

        {/* Left: Collections presentation */}
        <div className="max-w-xl">

          <span className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surf)] px-4 py-2 text-xs font-semibold text-[var(--accent)]">
            Explore our collections
          </span>

          <h2 className="mt-4 text-3xl font-semibold leading-tight text-[var(--text)] sm:text-4xl lg:text-[2.7rem]">
            {t.categoriesSection.title}
          </h2>

          <p className="mt-4 text-sm leading-6 text-[var(--text-sec)]">
            {t.categoriesSection.description}
          </p>

          <p className="mt-3 text-sm leading-6 text-[var(--text-sec)]">
            At PullStickers, we believe that small details can
            make a big difference. That's why we bring together
            sticker collections inspired by technology,
            programming, electronics and creativity. Each
            collection has its own identity and style.
          </p>

          <p className="mt-3 text-sm leading-6 text-[var(--text-sec)]">
            Whether you're a developer, a technology enthusiast,
            an electronics lover or a creative mind, you'll find
            designs that reflect your interests and passions.
          </p>

          <p className="mt-3 text-sm leading-6 text-[var(--text-sec)]">
            Personalize your laptop, notebook, phone, water bottle
            or workspace. Express yourself through designs that
            turn everyday objects into something unique.
          </p>

          <p className="mt-3 text-sm leading-6 text-[var(--text-sec)]">
            Explore our collections, discover new designs and
            find the stickers that represent your world.
          </p>

          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:opacity-90"
          >
            Explore all stickers
            <ArrowRight size={17} color="currentColor" />
          </Link>

        </div>

        {/* Right: Categories grid */}
        <div className="w-full">
          <CategoryGrid />
        </div>

      </div>
    </section>
  );
}
