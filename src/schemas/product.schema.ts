import z from "zod";

const createProductSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters long"),
  price: z.number().positive("Price must be a positive number"),
  stock: z.number().positive("Stock must be a positive number"),
  categoryId: z.string().uuid("Invalid category ID format"),
});

const updateProductSchema = z.object({
  name: z.string().min(3).optional(),
  price: z.coerce.number().positive().optional(),
  stock: z.coerce.number().int().nonnegative().optional(),
  categoryId: z.string().uuid("Invalid category ID format").optional(),
});

const productQueryPaginationSchema = z.object({
  page: z.coerce.number().int().nonnegative("Page must be positive"),
  size: z.coerce.number().int().positive("Size must be positive"),
});

const productParamsSchema = z.object({
  id: z.string().uuid("Invalid product ID format"),
});

export {
  createProductSchema,
  productParamsSchema,
  productQueryPaginationSchema,
  updateProductSchema,
};
