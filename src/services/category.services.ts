import {
  CategoryResponseDto,
  type CategoryCreateDto,
  type CategoryUpdateDto,
} from "../dto/category.dto.js";
import { Category } from "../entity/category.entity.js";
import type { CategoryRepository } from "../repositories/interfaces/category.repository.js";

export class CategoryService {
  constructor(private repository: CategoryRepository) {}

  async getAll({
    page,
    size,
  }: {
    page: number;
    size: number;
  }) {
    const categories = await this.repository.getAllCategories({ page, size });
    return categories.map((category) => CategoryResponseDto.create(category));
  }

  async getById(id: string): Promise<CategoryResponseDto> {
    const category = await this.repository.getCategoryById(id);
    if (!category) {
      throw new Error("Category not found");
    }
    return CategoryResponseDto.create(category);
  }

  async create(dto: CategoryCreateDto): Promise<CategoryResponseDto> {
    const categoryExists = await this.repository.findByName(dto.name);
    if (categoryExists) {
      throw new Error("Category name already exists");
    }
    const category = Category.create(dto.name);
    const created = await this.repository.createCategory(category);
    return CategoryResponseDto.create(created);
  }

  async update(dto: CategoryUpdateDto): Promise<CategoryResponseDto> {
    const category = await this.repository.getCategoryById(dto.id);
    if (!category) throw new Error("Category not found");

    if (dto.name && dto.name !== category.name) {
      const nameExists = await this.repository.findByName(dto.name);
      if (nameExists) throw new Error("Category name already exists");
      category.rename(dto.name);
    }

    const updated = await this.repository.updateCategory(category);

    return CategoryResponseDto.create(updated);
  }

  async delete(id: string): Promise<void> {
    const category = await this.repository.getCategoryById(id);
    if (!category) throw new Error("Category not found");
    await this.repository.deleteCategory(id);
  }
}
