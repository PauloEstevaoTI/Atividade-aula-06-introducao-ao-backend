import type { Product } from "../../entity/product.entity.js";

export interface ProductRepository {
  createProduct(Product: Product): Promise<Product>;
  getAllProducts({
    page,
    size,
  }: {
    page: number;
    size: number;
  }): Promise<Product[]>;
  getProductById(id: string): Promise<Product | null>;
  updateProduct(id: string, product: Product): Promise<Product | null>;
  deleteProduct(id: string): Promise<Product>;
}
