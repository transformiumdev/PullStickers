
import { Link } from "react-router";
import { ArrowRight } from "iconsax-react";

import { usePreferences } from "../../hooks/usePreferences";
import CategoryGrid from "../shared/CategoryGrid";

export default function Categories() {
  const { t } = usePreferences();

  return (
    <section
      id="cat"
      className="w-full scroll-mt-24 px-6 py-24 md:px-12 md:py-28 lg:px-24 xl:px-36"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">

        {/* Left: Collections presentation */}
        <div className="max-w-xl">

          <span className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surf)] px-4 py-2 text-xs font-semibold text-[var(--accent)]">
            {t.collections.badge}
          </span>

          <h2 className="mt-4 text-3xl font-semibold leading-tight text-[var(--text)] sm:text-4xl lg:text-[2.7rem]">
            {t.collections.title}
          </h2>

          {t.collections.paragraphs.map((text, index) => (
            <p key={text} className={`${index === 0 ? "mt-4" : "mt-3"} text-sm leading-6 text-[var(--text-sec)]`}>
              {text}
            </p>
          ))}

          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:opacity-90"
          >
            {t.collections.cta}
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
