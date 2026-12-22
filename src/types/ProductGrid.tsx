
import type { Product } from "./product";
import ProductCard from "./ProductCard";


interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <h3 className="text-lg font-semibold text-[var(--text)]">
          Aucun sticker trouvé
        </h3>

        <p className="mt-2 text-sm text-[var(--text-sec)]">
          Essaie de modifier tes filtres ou ta recherche.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
