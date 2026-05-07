import type { Request, Response } from "express";

export class CategoryController {
  findAll(req: Request, res: Response) {
    const data = req.validatedData as {
      page: number;
      size: number;
      category?: string;
    };
    const categoryFilter = data.category ? `, category: ${data.category}` : "";
    res.json({
      message: `retorna todos os produtos paginados - page: ${data.page}, size: ${data.size}${categoryFilter}`,
    });
  }

  findById(req: Request, res: Response) {
    const { id } = req.validatedData as { id: string };
    res.json({ message: `retorna a categoria com id ${id}` });
  }

  create(req: Request, res: Response) {
    const newCategory = req.validatedData;
    res.status(201).json({ category: newCategory });
  }

  update(req: Request, res: Response) {
    const { id } = req.params;
    const updatedCategory = req.validatedData;
    res.status(200).json({ category: { ...(updatedCategory ?? {}), id } });
  }

  delete(req: Request, res: Response) {
    res.status(204).send();
  }
}
