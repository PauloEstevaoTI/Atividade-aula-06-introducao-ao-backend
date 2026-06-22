import type { Request, Response } from "express";

import {
  categoryParamsSchema,
  categoryQueryPaginationSchema,
  createCategorySchema,
} from "../schemas/category.schema.js";

import type { CategoryService } from "../services/category.services.js";

export class CategoryController {
  constructor(private service: CategoryService) {}

  async findAll(req: Request, res: Response) {
    const result = categoryQueryPaginationSchema.safeParse({
      page: Number(req.query.page),
      size: Number(req.query.size),
    });
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }

    const { page, size } = result.data;
    const categories = await this.service.getAll({ page, size });
    return res.json(categories);
  }

  async findById(req: Request, res: Response) {
    const result = categoryParamsSchema.safeParse(req.params);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const { id } = result.data;
    const category = await this.service.getById(id);
    return res.json(category);
  }

  async create(req: Request, res: Response) {
    const result = createCategorySchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }

    const name = req.body.name;
    const category = await this.service.create({ name });
    res.status(201).json(category);
  }

  async update(req: Request, res: Response) {
    const result = categoryParamsSchema.safeParse(req.params);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }

    const resultBody = createCategorySchema.safeParse(req.body);
    if (!resultBody.success) {
      return res.status(400).json({ error: resultBody.error.flatten() });
    }

    const dtoUpdate = {
      id: req.params.id as string,
      name: req.body.name,
    };

    const categoryUpdated = await this.service.update(dtoUpdate);
    res.status(200).json(categoryUpdated);
  }

  async delete(req: Request, res: Response) {
    const result = categoryParamsSchema.safeParse(req.params);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const { id } = result.data;

    await this.service.delete(id);

    return res.status(204).send();
  }
}
