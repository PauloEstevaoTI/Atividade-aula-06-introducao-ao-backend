import z from "zod";

const createCategorySchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters long")
    .max(100, "Name must be at most 100 characters long"),
  description: z
    .string()
    .max(500, "Description must be at most 500 characters long")
    .optional(),
});

const updateCategorySchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters long")
    .max(100, "Name must be at most 100 characters long")
    .optional(),
  description: z
    .string()
    .max(500, "Description must be at most 500 characters long")
    .optional(),
});

const categoryQueryPaginationSchema = z.object({
  page: z.coerce.number().int().positive("Page must be positive"),
  size: z.coerce.number().int().positive("Size must be positive"),
  category: z
    .string()
    .min(3, "Name must be at least 3 characters long")
    .max(100, "Name must be at most 100 characters long"),
});

const categoryParamsSchema = z.object({
  id: z.string().uuid("Invalid category ID format"),
});

export {
  createCategorySchema,
  updateCategorySchema,
  categoryQueryPaginationSchema,
  categoryParamsSchema,
};
