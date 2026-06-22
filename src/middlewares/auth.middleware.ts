import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { TokenPayload } from "../dto/auth.dto.js";

export function authMiddleware(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    throw new Error("Token not provided");
  }

  const [, token] = authHeader.split(" ");
  if (!token) {
    throw new Error("Token not provided");
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT secret not configured");

  try {
    const decoded = jwt.verify(token, secret) as TokenPayload;
    (req as any).user = decoded;
    next();
  } catch {
    throw new Error("Invalid or expired token");
  }
}

export function authorize(...roles: string[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const user = (req as any).user as TokenPayload;
    if (!user || !roles.includes(user.role)) {
      throw new Error("Insufficient permissions");
    }
    next();
  };
}
