export class Product {
  private constructor(
    public readonly id: string,
    public name: string,
    public price: number,
    public stock: number,
    public readonly categoryId: string,
  ) {}

  static create(
    name: string,
    price: number,
    stock: number,
    categoryId: string,
  ): Product {
    if (!name || name.trim().length < 3)
      throw new Error("Name must be at least 3 characters long");

    if (price < 0) {
      throw new Error("Price cannot be negative");
    }

    if (stock < 0) {
      throw new Error("Stock cannot be negative");
    }

    if (!categoryId) throw new Error("Category ID is required");

    return new Product(crypto.randomUUID(), name, price, stock, categoryId);
  }
  static restore(
    id: string,
    name: string,
    price: number,
    stock: number,
    categoryId: string,
  ): Product {
    return new Product(id, name, price, stock, categoryId);
  }

  update(name?: string, price?: number, stock?: number, categoryId?: string): void {
    if (name !== undefined) {
      if (!name || name.trim().length < 3)
        throw new Error("Name must be at least 3 characters long");

      this.name = name.trim();
    }

    if (price !== undefined) {
      if (price < 0) throw new Error("Price cannot be negative");

      this.price = price;
    }

    if (stock !== undefined) {
      if (stock < 0) throw new Error("Stock cannot be negative");
      this.stock = stock;
    }

    if (categoryId !== undefined) {
      if (!categoryId) throw new Error("Category ID is required");
      (this as any).categoryId = categoryId;
    }
  }
}
