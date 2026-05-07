import { type Request, type Response, type NextFunction } from "express";
import { type ZodSchema } from "zod";
import type { RequestPart } from "../types/request.js";

export const validateData = <T>(schema: ZodSchema<T>, part: RequestPart) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const data = req[part];
    if (part === "query") {
      if (data.page !== undefined) {
        data.page = Number(data.page);
      }
      if (data.size !== undefined) {
        data.size = Number(data.size);
      }
      if (typeof data.category === "string") {
        data.category = data.category.trim();
      }
    } else if (part === "params") {
      if (typeof data.id === "string") {
        data.id = data.id.trim();
      }
    } else if (part === "body") {
      for (const key of Object.keys(data)) {
        if (typeof data[key] === "string") {
          data[key] = (data[key] as string).trim();
        }
      }
    }
    const result = schema.safeParse(data);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const existingData = req.validatedData ?? {};
    req.validatedData = { ...existingData, ...result.data };
    next();
  };
};
