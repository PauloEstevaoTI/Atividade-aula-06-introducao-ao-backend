import "express";
import type { TokenPayload } from "../../dto/auth.dto.js";

declare module "express-serve-static-core" {
  interface Request {
    validatedData?: unknown;
    user?: TokenPayload;
  }
}
