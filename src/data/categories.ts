
export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
}

export const categories: Category[] = [
  {
    id: "development",
    name: "Development",
    description: "For developers and code lovers.",
    image: "/images/categories/development.png",
  },
  {
    id: "technology",
    name: "Technology",
    description: "Explore the world of technology.",
    image: "/images/categories/technology.png",
  },
  {
    id: "electronics",
    name: "Electronics",
    description: "For electronics and hardware enthusiasts.",
    image: "/images/categories/electronics.png",
  },
  {
    id: "creativity",
    name: "Creativity",
    description: "Express your creative personality.",
    image: "/images/categories/creativity.png",
  },
];
