import { Link } from "react-router";
import { Code1, Cpu, Monitor, Brush, More, Send2 } from "iconsax-react";

import type { Category } from "../../data/categories";

// Numéro WhatsApp au format international (243, sans le 0 initial)
const WHATSAPP_NUMBER = "243849676676";

interface CategoryCardProps {
  category: Category;
}

const categoryIcons = {
  development: Code1,
  technology: Cpu,
  electronics: Monitor,
  creativity: Brush,
};

export default function CategoryCard({ category }: CategoryCardProps) {
  const Icon =
    categoryIcons[category.id as keyof typeof categoryIcons] || Code1;

  const message = `Bonjour PullStickers, je voudrais commander des stickers de la catégorie « ${category.name} ».`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const categoryUrl = `/shop?category=${category.id}`;

  return (
    <article className="flex h-full flex-col rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-4 shadow-lg">
      {/* En-tête */}
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
          style={{ background: "var(--gradient)" }}
        >
          <Icon size={20} variant="Bulk" color="currentColor" />
        </span>

        <h3 className="min-w-0 flex-1 text-lg font-bold leading-tight text-[var(--text)]">
          {category.name}
        </h3>

        <Link
          to={categoryUrl}
          aria-label={`Voir la catégorie ${category.name}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surf)] text-[var(--text)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
        >
          <More size={20} color="currentColor" />
        </Link>
      </div>

      <p className="mb-6 mt-6 text-sm leading-6 text-[var(--text-sec)]">
        {category.description}
      </p>

      {/* Bouton WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surf)] px-4 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
      >
        <Send2 size={18} color="currentColor" />
        Commander
      </a>
    </article>
  );
}