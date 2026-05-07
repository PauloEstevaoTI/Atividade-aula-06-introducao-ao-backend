import type { Request } from "express";

export type ValidatedRequest<T> = Request & {
  validatedData: T;
};

export type RequestPart = "body" | "params" | "query";
