import { Link, useSearchParams } from "react-router";

import CategoryGrid from "../components/shared/CategoryGrid";
import { categoryIds } from "../data/categories";
import { usePreferences } from "../hooks/usePreferences";

export default function ShopPage() {
  const { t } = usePreferences();
  const [params] = useSearchParams();
  const selected = categoryIds.find((id) => id === params.get("category"));
  const filters = [
    { id: undefined, to: "/shop", label: t.shop.all },
    ...categoryIds.map((id) => ({ id, to: `/shop?category=${id}`, label: t.categories[id].name })),
  ];

  return (
    <section className="mx-auto w-full max-w-4xl px-6 pb-20 pt-28 md:pt-36">
      <h1 className="font-display text-3xl sm:text-4xl">{t.shop.title}</h1>
      <p className="mt-4 text-[var(--text-sec)]">{t.shop.text}</p>

      <div className="my-8 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <Link
            key={filter.to}
            to={filter.to}
            aria-current={filter.id === selected ? "page" : undefined}
            className={`rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold ${
              filter.id === selected ? "bg-[var(--accent)] text-white" : "bg-[var(--surf)] hover:text-[var(--accent)]"
            }`}
          >
            {filter.label}
          </Link>
        ))}
      </div>

      <CategoryGrid ids={selected ? [selected] : categoryIds} />
    </section>
  );
}
