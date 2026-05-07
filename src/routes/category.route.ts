import { validateData } from "../middlewares/validateData.js";
import { Router } from "express";
import { CategoryController } from "../controllers/category.controller.js";

import {
  categoryQueryPaginationSchema,
  createCategorySchema,
  updateCategorySchema,
  categoryParamsSchema,
} from "../schemas/category.schema.js";

const router = Router();

const categoryController = new CategoryController();

router.get(
  "/",
  validateData(categoryQueryPaginationSchema, "query"),
  categoryController.findAll,
);
router.get(
  "/:id",
  validateData(categoryParamsSchema, "params"),
  categoryController.findById,
);
router.post(
  "/",
  validateData(createCategorySchema, "body"),
  categoryController.create,
);
router.put(
  "/:id",
  validateData(categoryParamsSchema, "params"),
  validateData(updateCategorySchema, "body"),
  categoryController.update,
);
router.delete(
  "/:id",
  validateData(categoryParamsSchema, "params"),
  categoryController.delete,
);

export default router;
