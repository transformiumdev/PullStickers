import { categoryIds, type CategoryId } from "../../data/categories";
import CategoryCard from "./CategoryCard";

export default function CategoryGrid({ ids = categoryIds }: { ids?: readonly CategoryId[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-5">
      {ids.map((id) => (
        <CategoryCard key={id} id={id} />
      ))}
    </div>
  );
}
