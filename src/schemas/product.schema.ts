import z from "zod";

const createProductSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters long"),
  price: z.number().positive("Price must be a positive number"),
  categoryId: z.string().uuid("Invalid category ID format"),
});

const productQueryPaginationSchema = z.object({
  page: z.number().int().positive().min(0, "Page must be a positive integer"),
  size: z.number().int().positive().min(1, "Size must be a positive integer"),
  category: z.string().uuid("Invalid product ID format"),
});

const productParamsSchema = z.object({
  id: z.string().uuid("Invalid product ID format"),
});

const updateProductSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters long").optional(),
  price: z.number().positive("Price must be a positive number").optional(),
  categoryId: z.string().uuid("Invalid category ID format").optional(),
});

export {
  createProductSchema,
  updateProductSchema,
  productParamsSchema,
  productQueryPaginationSchema,
};
