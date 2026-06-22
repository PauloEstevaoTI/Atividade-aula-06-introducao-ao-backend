import { Router } from "express";

import { pool } from "../../database/connection.js";

import { ProductPgRepository } from "../repositories/pg/product.repository.js";
import { ProductsController } from "../controllers/products.controller.js";
import { ProductService } from "../services/product.services.js";
import { CategoryPgRepository } from "../repositories/pg/category.repository.js";
import { authMiddleware, authorize } from "../middlewares/auth.middleware.js";

const router = Router();
const productRepository = new ProductPgRepository(pool);
const categoryRepository = new CategoryPgRepository(pool);
const productService = new ProductService(productRepository, categoryRepository);
const productController = new ProductsController(productService);

router.get("/", (req, res) => productController.findAll(req, res));
router.get("/:id", (req, res) => productController.findById(req, res));
router.post("/", authMiddleware, authorize("admin"), (req, res) => productController.create(req, res));
router.put("/:id", authMiddleware, authorize("admin"), (req, res) => productController.update(req, res));
router.delete("/:id", authMiddleware, authorize("admin"), (req, res) => productController.delete(req, res));

export { router as productRouter };
