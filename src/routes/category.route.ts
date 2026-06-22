import { Router } from "express";
import { CategoryController } from "../controllers/category.controller.js";

import { CategoryPgRepository } from "../repositories/pg/category.repository.js";
import { pool } from "../../database/connection.js";
import { CategoryService } from "../services/category.services.js";
import { authMiddleware, authorize } from "../middlewares/auth.middleware.js";

const router = Router();
const categoryRepository = new CategoryPgRepository(pool);
const categoryService = new CategoryService(categoryRepository);
const categoryController = new CategoryController(categoryService);

router.get("/", (req, res) => categoryController.findAll(req, res));
router.get("/:id", (req, res) => categoryController.findById(req, res));
router.post("/", authMiddleware, authorize("admin"), (req, res) => categoryController.create(req, res));
router.put("/:id", authMiddleware, authorize("admin"), (req, res) => categoryController.update(req, res));
router.delete("/:id", authMiddleware, authorize("admin"), (req, res) => categoryController.delete(req, res));

export default router;
