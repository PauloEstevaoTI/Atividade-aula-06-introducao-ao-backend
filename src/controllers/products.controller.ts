import type { Request, Response } from "express";

export class ProductsController {
  findAll(req: Request, res: Response) {
    const data = req.validatedData as {
      page: number;
      size: number;
      category?: string;
    };
    const categoryFilter = data.category ? `, category: ${data.category}` : "";
    res.json({
      message: `retorna todas as categorias paginadas - page: ${data.page}, size: ${data.size}${categoryFilter}`,
    });
  }

  findById(req: Request, res: Response) {
    const { id } = req.validatedData as { id: string };
    res.json({ message: `retorna o produto com id ${id}` });
  }

  create(req: Request, res: Response) {
    const newProduct = req.validatedData;
    res.status(201).json({ product: newProduct });
  }

  update(req: Request, res: Response) {
    const { id } = req.params;
    const updatedProduct = req.validatedData as Record<string, unknown>;
    res.status(200).json({ product: { ...(updatedProduct ?? {}), id } });
  }

  delete(req: Request, res: Response) {
    res.status(204).send();
  }
}
