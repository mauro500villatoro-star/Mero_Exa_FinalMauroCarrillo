import { Router } from "express";
import { authController } from "../controllers/authController";
import { verificarToken } from "../middlewares/authMiddleware";

const router = Router();

router.post("/register", authController.register);
router.post("/login", authController.login);
router.put("/cambiar-password", authController.cambiarPassword);

router.get("/dashboard", verificarToken, authController.dashboard);

export default router;