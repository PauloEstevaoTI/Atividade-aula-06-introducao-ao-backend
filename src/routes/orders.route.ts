import { Router } from "express";
import { type Request, type Response } from "express";
const router = Router();

router.post("/", (req: Request, res: Response) => {
  const { username, product_ids } = req.body;

  if (!username || !product_ids) {
    res
      .status(400)
      .json({ message: "Nome e IDs dos produtos são obrigatórios" });
    return;
  }
  const newOrder = {
    username,
    product_ids,
  };

  res.status(201).json({ order: newOrder });
});

router.patch("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  const parsedId = Number(id);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    return res.status(400).json({ message: "ID inválido" });
  }

  if (!status) {
    res.status(400).json({ message: "O status é obrigatório" });
    return;
  }

  const updated = {
    id: parsedId,
    status,
  };

  res.status(200).json({ updated });
});

router.delete("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const parsedId = Number(id);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    return res.status(400).json({ message: "ID inválido" });
  }

  res.status(204).send();
});

export default router;
