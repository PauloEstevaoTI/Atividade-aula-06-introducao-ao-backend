import {
  ProductListDto,
  ProductResponseDto,
  UpdateProductDto,
  type CreateProductDto,
} from "../dto/product.dto.js";
import { Product } from "../entity/product.entity.js";
import type { CategoryRepository } from "../repositories/interfaces/category.repository.js";
import type { ProductRepository } from "../repositories/interfaces/product.repository.js";

export class ProductService {
  constructor(
    private productRepository: ProductRepository,
    private categoryRepository: CategoryRepository,
  ) {}

  async getAll({
    page,
    size,
  }: {
    page: number;
    size: number;
  }): Promise<ProductListDto> {
    const products = await this.productRepository.getAllProducts({
      page,
      size,
    });
    return ProductListDto.create(products, page, size);
  }

  async getById(id: string): Promise<ProductResponseDto> {
    const product = await this.productRepository.getProductById(id);
    if (!product) throw new Error("Product not found");

    return ProductResponseDto.create(product);
  }

  async create(dto: CreateProductDto): Promise<ProductResponseDto> {
    // primeira orquestração  - validar category
    const category = await this.categoryRepository.getCategoryById(
      dto.categoryId,
    );
    if (!category) throw new Error("Category not found");
    // Segunda orquestração - Valida no entity
    const product = await Product.create(
      dto.name,
      dto.price,
      dto.stock,
      dto.categoryId,
    );
    // Terceira orquestração - criar o produto
    const created = await this.productRepository.createProduct(product);
    return ProductResponseDto.create(created);
  }

  async update(id: string, dto: UpdateProductDto): Promise<ProductResponseDto> {
    const product = await this.productRepository.getProductById(id);
    if (!product) throw new Error("Product not found");

    if (dto.categoryId && dto.categoryId !== product.categoryId) {
      const category = await this.categoryRepository.getCategoryById(dto.categoryId);
      if (!category) throw new Error("Category not found");
    }

    product.update(dto.name, dto.price, dto.stock, dto.categoryId);
    const updatedProduct = await this.productRepository.updateProduct(
      id,
      product,
    );
    if (!updatedProduct) throw new Error("Product update failed");
    return ProductResponseDto.create(updatedProduct);
  }

  async delete(id: string): Promise<void> {
    const product = await this.productRepository.getProductById(id);
    if (!product) throw new Error("Product not found");
    await this.productRepository.deleteProduct(id);
  }
}
