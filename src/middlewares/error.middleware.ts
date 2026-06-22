import type { Request, Response, NextFunction } from "express";

export function errorMiddleware(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.error(`[ERROR] ${err.message}`);

  // erros de negócio conhecidos
  const knownErrors: Record<string, number> = {
    "Product not found": 404,
    "Product update failed": 500,
    "Category not found": 404,
    "Category name already exists": 409,
    "Invalid credentials": 401,
    "Email alredy in use": 409,
    "Invalid or expired refresh token": 401,
    "Invalid or expired token": 401,
    "Refresh token is required": 400,
    "Token not provided": 401,
    "Insufficient permissions": 403,
    "JWT secret not configured": 500,
    "JWT refresh secret not configured": 500,
    "Name must be at least 3 characters long": 400,
    "Name must be at least 3": 400,
    "Price cannot be negative": 400,
    "Stock cannot be negative": 400,
    "Category ID is required": 400,
    "Nome deve ter ao menos 3 caracteres": 400,
  };

  const status = knownErrors[err.message] ?? 500;
  const message = status === 500 ? "Internal server error" : err.message;

  return res.status(status).json({ error: message });
}
