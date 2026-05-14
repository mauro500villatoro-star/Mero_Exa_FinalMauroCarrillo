import { Router } from "express";
import { friendController } from "../controllers/friendController";

const router = Router();

router.get("/friends", friendController.obtener);
router.put("/friends", friendController.actualizar);

export default router;