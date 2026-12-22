
import { ShoppingCart, Eye } from "iconsax-react";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    image: string;
    price: number;
    type: "digital" | "physical";
    category: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Product image */}
      <div className="relative aspect-square overflow-hidden bg-[var(--surf)] p-4">

        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />

        {/* Product type */}
        <span className="absolute left-3 top-3 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-xs font-medium text-[var(--text-sec)]">
          {product.type === "digital" ? "Digital" : "Physical"}
        </span>

        {/* View button */}
        <button
          type="button"
          aria-label={`View ${product.name}`}
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--card)] text-[var(--text)] opacity-0 shadow-md transition-all duration-300 hover:bg-[var(--accent)] hover:text-white group-hover:opacity-100"
        >
          <Eye size={19} color="currentColor" />
        </button>
      </div>

      {/* Product information */}
      <div className="p-4">

        <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-sec)]">
          {product.category}
        </p>

        <h3 className="mt-2 truncate text-base font-semibold text-[var(--text)]">
          {product.name}
        </h3>

        <div className="mt-4 flex items-center justify-between gap-3">

          <p className="font-semibold text-[var(--text)]">
            {product.price.toLocaleString("fr-CD")} CDF
          </p>

          <button
            type="button"
            aria-label={`Add ${product.name} to cart`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-white transition-all duration-200 hover:scale-105 hover:opacity-90"
          >
            <ShoppingCart size={19} color="currentColor" />
          </button>

        </div>
      </div>
    </article>
  );
}
