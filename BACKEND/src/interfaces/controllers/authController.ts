import { Request, Response } from "express";
import { authService } from "../../application/use-cases/auth/authService";

export const authController = {

  async register(req: Request, res: Response) {
    try {
      const result = await authService.register(req.body);

      res.json({
        success: true,
        ...result
      });

    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  },

  async login(req: Request, res: Response) {
    try {
      const { usuario, password } = req.body;

      const result = await authService.login(usuario, password);

      res.json({
        success: true,
        message: "Login exitoso",
        ...result
      });

    } catch (error: any) {
      res.status(401).json({
        success: false,
        message: error.message
      });
    }
  },

  async cambiarPassword(req: Request, res: Response) {
    try {
      const { usuarioId, nuevaPassword } = req.body;

      const result = await authService.cambiarPassword(usuarioId, nuevaPassword);

      res.json({
        success: true,
        ...result
      });

    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  },

  dashboard(req: Request, res: Response) {
    res.json({
      success: true,
      message: "Bienvenido al dashboard",
      user: (req as any).user
    });
  }

};
