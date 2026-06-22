import type { Category } from "../../entity/category.entity.js";

export interface CategoryRepository {
  createCategory(Category: Category): Promise<Category>;
  getAllCategories({
    page,
    size,
  }: {
    page: number;
    size: number;
  }): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | null>;
  updateCategory(Category: Category): Promise<Category>;
  deleteCategory(id: string): Promise<Category>;
  findByName(name: string): Promise<Category | null>;
}
