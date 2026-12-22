import { Code1, Cpu, Monitor, Brush, Send2 } from "iconsax-react";

import { whatsappUrl } from "../../config/contact";
import type { CategoryId } from "../../data/categories";
import { usePreferences } from "../../hooks/usePreferences";

const categoryIcons = {
  development: Code1,
  technology: Cpu,
  electronics: Monitor,
  creativity: Brush,
};

export default function CategoryCard({ id }: { id: CategoryId }) {
  const { t } = usePreferences();
  const { name, description } = t.categories[id];
  const Icon = categoryIcons[id];

  return (
    <article className="flex h-full flex-col rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-4 shadow-lg">
      {/* En-tête */}
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
          style={{ background: "var(--gradient)" }}
        >
          <Icon size={20} variant="Bulk" color="currentColor" />
        </span>

        <h3 className="min-w-0 max-w-full break-words text-base sm:text-lg font-bold leading-tight text-[var(--text)]">
          {name}
        </h3>
      </div>

      <p className="mb-6 mt-6 text-sm leading-6 text-[var(--text-sec)]">
        {description}
      </p>

      {/* Bouton WhatsApp */}
      <a
        href={whatsappUrl(t.ui.orderMessage(name))}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surf)] px-4 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
      >
        <Send2 size={18} color="currentColor" />
        {t.ui.order}
      </a>
    </article>
  );
}