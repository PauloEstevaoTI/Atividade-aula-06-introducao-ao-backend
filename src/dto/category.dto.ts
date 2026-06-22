import type { Category } from "../entity/category.entity.js";

export class CategoryResponseDto {
  id!: string;
  name!: string;

  static create(category: Category): CategoryResponseDto {
    const dto = new CategoryResponseDto();
    dto.id = category.id;
    dto.name = category.name;
    return dto;
  }
}

export class CategoryListDto {
  static create(categories: Category[], page: number, size: number) {
    return {
      content: categories.map((p) => CategoryResponseDto.create(p)),
      page,
      size,
    };
  }
}

export interface CategoryCreateDto {
  name: string;
}
export interface CategoryUpdateDto {
  id: string;
  name?: string;
}
