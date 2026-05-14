import { Request, Response } from "express";
import { friendService } from "../../application/use-cases/friend/friendService";

export const friendController = {

  async obtener(req: Request, res: Response) {
    const data = await friendService.obtener();
    res.json(data);
  },

  async actualizar(req: Request, res: Response) {
    const { id, name } = req.body;

    const result = await friendService.actualizar(id, name);

    res.json(result);
  }

};