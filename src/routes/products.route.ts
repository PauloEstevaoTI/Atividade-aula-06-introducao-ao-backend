import { Router } from "express";
import { type Request, type Response } from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  if (req.query.category) {
    const category = req.query.category;
    return res.json({
      message: `retorna os produtos da categoria ${category}`,
    });
  }
  res.json({ message: "retorna todos os produtos" });
});

router.get("/:id", (req: Request, res: Response) => {
  const { id } = req.params;

  const parsedId = Number(id);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    return res.status(400).json({ message: "ID inválido" });
  }

  res.json({ message: `retorna o produto com id ${id}` });
});

export default router;
