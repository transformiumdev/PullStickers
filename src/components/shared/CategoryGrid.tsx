import { categoryIds } from "../../data/categories";
import CategoryCard from "./CategoryCard";

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-5">
      {categoryIds.map((id) => (
        <CategoryCard key={id} id={id} />
      ))}
    </div>
  );
}
