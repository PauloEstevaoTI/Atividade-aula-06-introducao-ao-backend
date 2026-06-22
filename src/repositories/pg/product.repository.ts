import { Product } from "../../entity/product.entity.js";
import type { ProductRepository } from "../interfaces/product.repository.js";

export class ProductPgRepository implements ProductRepository {
  constructor(private db: any) {
    this.db = db;
  }
  async createProduct(product: Product): Promise<Product> {
    const query =
      "INSERT INTO products (id, name, price, stock, category_id) VALUES ($1, $2, $3, $4, $5) RETURNING *";
    const result = await this.db.query(query, [
      product.id,
      product.name,
      product.price,
      product.stock,
      product.categoryId,
    ]);
    console.log(result, "result");
    if (result.rows.length === 0) {
      throw new Error("Product not created");
    }
    const productRestored = Product.restore(
      result.rows[0].id,
      result.rows[0].name,
      result.rows[0].price,
      result.rows[0].stock,
      result.rows[0].category_id,
    );
    return productRestored;
  }
  async getAllProducts({
    page,
    size,
  }: {
    page: number;
    size: number;
  }): Promise<Product[]> {
    const offset = size * page;
    const query = `SELECT id, name, price, stock, category_id FROM products LIMIT $1 OFFSET $2`;

    const result = await this.db.query(query, [size, offset]);
    return result.rows.map((row: any) => {
      return Product.restore(
        row.id,
        row.name,
        row.price,
        row.stock,
        row.category_id,
      );
    });
  }
  async getProductById(id: string): Promise<Product | null> {
    const query = `SELECT id, name, price, stock, category_id FROM products WHERE id = $1`;
    const result = await this.db.query(query, [id]);
    if (result.rows.length === 0) return null;
    const row = result.rows[0];
    return Product.restore(
      row.id,
      row.name,
      row.price,
      row.stock,
      row.category_id,
    );
  }

  async updateProduct(id: string, product: Product): Promise<Product | null> {
    const query = `
      UPDATE products
      SET name = $1, price = $2, stock = $3, category_id = $4
      WHERE id = $5
      RETURNING id, name, price, stock, category_id
    `;
    const result = await this.db.query(query, [
      product.name,
      product.price,
      product.stock,
      product.categoryId,
      id,
    ]);
    if (result.rows.length === 0) return null;
    const row = result.rows[0];
    return Product.restore(row.id, row.name, row.price, row.stock, row.category_id);
  }

  async deleteProduct(id: string): Promise<Product> {
    const query = `DELETE FROM products WHERE id = $1 RETURNING id, name, price, stock, category_id`;
    const result = await this.db.query(query, [id]);
    if (result.rows.length === 0) throw new Error("Product not found");
    const row = result.rows[0];
    return Product.restore(
      row.id,
      row.name,
      row.price,
      row.stock,
      row.category_id,
    );
  }
}
