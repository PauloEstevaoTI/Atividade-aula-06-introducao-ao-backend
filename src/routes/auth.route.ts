import { Router } from "express";

import { pool } from "../../database/connection.js";

import { AuthController } from "../controllers/auth.controller.js";
import { UserPgRepository } from "../repositories/pg/user.repository.js";
import type { UserRepository } from "../repositories/interfaces/user.repository.js";
import { AuthService } from "../services/auth.service.js";

const router = Router();

const userRepository = new UserPgRepository(pool);
const userService = new AuthService(userRepository);
const userController = new AuthController(userService);

router.post("/register", (req, res, next) => userController.register(req, res, next));
router.post("/login", (req, res, next) => userController.login(req, res, next));

export default router;
