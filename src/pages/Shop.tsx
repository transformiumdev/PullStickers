
import { useMemo, useState } from "react";



import { useLanguage } from "../hooks/useLanguage";
import { translations } from "../i18n/traduicteur";
import { products } from "../data/product";
import ProductFilters from "../types/ProductFilter";
import ProductGrid from "../types/ProductGrid";

export default function Shop() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<
    "all" | "digital" | "physical"
  >("all");

  const { language } = useLanguage();
  const t = translations[language];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        activeFilter === "all" || product.type === activeFilter;

      return matchesSearch && matchesType;
    });
  }, [search, activeFilter]);

  return (
    <section
      id="shop"
      className="w-full scroll-mt-24 px-5 py-20 md:px-10 lg:px-20 xl:px-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-10 text-center">
          <span className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surf)] px-4 py-2 text-xs font-semibold text-[var(--accent)]">
            {t.shopSection.badge}
          </span>

          <h2 className="mt-5 text-3xl font-semibold text-[var(--text)] sm:text-4xl">
            {t.shopSection.title}
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[var(--text-sec)] sm:text-base">
            {t.shopSection.description}
          </p>
        </div>

        {/* Search and filters */}
        <div className="mb-8">
          <ProductFilters
            search={search}
            onSearchChange={setSearch}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        </div>

        {/* Product count */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-[var(--text-sec)]">
            {filteredProducts.length} stickers
          </p>
        </div>

        {/* Products */}
        <ProductGrid products={filteredProducts} />

      </div>
    </section>
  );
}
