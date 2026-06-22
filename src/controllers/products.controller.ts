import type { Request, Response } from "express";

import {
  createProductSchema,
  productParamsSchema,
  productQueryPaginationSchema,
  updateProductSchema,
} from "../schemas/product.schema.js";
import { ProductService } from "./../services/product.services.js";

import {
  CreateProductDto,
  UpdateProductDto,
} from "../dto/product.dto.js";

export class ProductsController {
  constructor(private service: ProductService) {}

  async findAll(req: Request, res: Response) {
    const result = productQueryPaginationSchema.safeParse({
      page: Number(req.query.page),
      size: Number(req.query.size),
    });
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }

    const { page, size } = result.data;
    const products = await this.service.getAll({ page, size });

    return res.json(products);
  }

  async findById(req: Request, res: Response) {
    const result = productParamsSchema.safeParse(req.params);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const { id } = result.data;

    const product = await this.service.getById(id);
    return res.json(product);
  }

  async create(req: Request, res: Response) {
    const result = createProductSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const data = CreateProductDto.create(req.body);
    const product = await this.service.create(data);
    return res.status(201).json({ product });
  }

  async update(req: Request, res: Response) {
    const result = productParamsSchema.safeParse(req.params);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }

    const resultBody = updateProductSchema.safeParse(req.body);
    if (!resultBody.success) {
      return res.status(400).json({ error: resultBody.error.flatten() });
    }

    const data = UpdateProductDto.create(resultBody.data);

    const updated = await this.service.update(req.params.id as string, data);

    return res.json({ updated });
  }

  async delete(req: Request, res: Response) {
    const result = productParamsSchema.safeParse(req.params);
    console.log(result);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const { id } = result.data;

    await this.service.delete(id);

    return res.status(204).send();
  }
}
