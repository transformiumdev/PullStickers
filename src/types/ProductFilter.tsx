
import { SearchNormal1 } from "iconsax-react";

interface ProductFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  activeFilter: "all" | "digital" | "physical";
  onFilterChange: (filter: "all" | "digital" | "physical") => void;
}

const filters = [
  { label: "Tous", value: "all" },
  { label: "Digital", value: "digital" },
  { label: "Physiques", value: "physical" },
] as const;

export default function ProductFilters({
  search,
  onSearchChange,
  activeFilter,
  onFilterChange,
}: ProductFiltersProps) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

      {/* Search */}
      <div className="flex w-full items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 sm:max-w-sm">
        <SearchNormal1
          size={20}
          color="currentColor"
          className="text-[var(--text-sec)]"
        />

        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Rechercher un sticker..."
          className="w-full bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--text-sec)]"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => onFilterChange(filter.value)}
            className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
              activeFilter === filter.value
                ? "bg-[var(--accent)] text-white"
                : "border border-[var(--border)] bg-[var(--card)] text-[var(--text-sec)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}
