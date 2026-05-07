import { ProductsController } from "../controllers/products.controller.js";
import { Router } from "express";
import { validateData } from "../middlewares/validateData.js";
import { paginationSchema } from "../schemas/pagination.schema.js";
import {
  createProductSchema,
  productParamsSchema,
  productQueryPaginationSchema,
  updateProductSchema,
} from "../schemas/product.schema.js";

const router = Router();

const productsController = new ProductsController();

router.get(
  "/",
  validateData(productQueryPaginationSchema, "query"),
  productsController.findAll,
);
router.get(
  "/:id",
  validateData(productParamsSchema, "params"),
  productsController.findById,
);
router.post(
  "/",
  validateData(createProductSchema, "body"),
  productsController.create,
);
router.put(
  "/:id",
  validateData(productParamsSchema, "params"),
  validateData(updateProductSchema, "body"),
  productsController.update,
);

router.delete(
  "/:id",
  validateData(productParamsSchema, "params"),
  productsController.delete,
);

export default router;
