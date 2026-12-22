export const categoryIds = ["development", "technology", "electronics", "creativity"] as const;

export type CategoryId = (typeof categoryIds)[number];
