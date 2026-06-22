import type { Product } from "../entity/product.entity.js";

export class CreateProductDto {
  static create(body: unknown): CreateProductDto {
    return body as CreateProductDto;
  }
  name!: string;
  price!: number;
  stock!: number;
  categoryId!: string;
}
export class UpdateProductDto {
  static create(body: unknown): UpdateProductDto {
    return body as UpdateProductDto;
  }

  name?: string;
  price?: number;
  stock?: number;
  categoryId?: string;
}

// Saída

export class ProductResponseDto {
  id!: string;
  name!: string;
  price!: number;
  stock!: number;
  categoryId!: string;

  static create(product: Product): ProductResponseDto {
    const dto = new ProductResponseDto();
    dto.id = product.id;
    dto.name = product.name;
    dto.price = product.price;
    dto.stock = product.stock;
    dto.categoryId = product.categoryId;
    return dto;
  }
}

export class ProductListDto {
  static create(products: Product[], page: number, size: number) {
    return {
      content: products.map((p) => ProductResponseDto.create(p)),
      page,
      size,
    };
  }
}
