import { Router } from "express";
import { OrdersController } from "../controllers/orders.controller.js";

const router = Router();
const ordersController = new OrdersController();

router.get("/", (req, res) => ordersController.findAll(req, res));
router.get("/:id", (req, res) => ordersController.findById(req, res));
router.post("/", (req, res) => ordersController.create(req, res));
router.patch("/:id", (req, res) => ordersController.update(req, res));
router.delete("/:id", (req, res) => ordersController.delete(req, res));

export default router;
