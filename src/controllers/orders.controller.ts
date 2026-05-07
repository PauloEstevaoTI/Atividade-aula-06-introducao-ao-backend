import type { Request, Response } from "express";

export class OrdersController {
  findAll(req: Request, res: Response) {
    res.json({ message: "retorna todos os pedidos" });
  }
  findById(req: Request, res: Response) {
    res.json({ message: "retorna um pedido pelo ID" });
  }
  create(req: Request, res: Response) {
    res.json({ message: "cria um novo pedido" });
  }

  update(req: Request, res: Response) {
    res.json({ message: "atualiza um pedido existente" });
  }
  delete(req: Request, res: Response) {
    res.json({ message: "deleta um pedido" });
  }
}
