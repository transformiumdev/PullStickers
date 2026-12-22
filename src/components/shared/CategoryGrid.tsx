import { categories } from "../../data/categories";
import CategoryCard from "./CategoryCard";

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5">
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
        />
      ))}
    </div>
  );
}