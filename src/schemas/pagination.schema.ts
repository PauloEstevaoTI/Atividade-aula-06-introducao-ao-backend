import z from "zod";

const paginationSchema = z.object({
  page: z.number().int().positive().min(0, "Page must be a positive integer"),
  size: z.number().int().positive().min(1, "Size must be a positive integer"),
  category: z
    .string()
    .min(3, "Name must be at least 3 characters long")
    .max(100, "Name must be at most 100 characters long"),
});

export { paginationSchema };
