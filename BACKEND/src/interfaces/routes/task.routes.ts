import { Router }
from "express";

import {getTasks,createTask,getTasksByStatus,updateTask,deleteTask}
from "../controllers/task.controller";

const router = Router();

router.get("/", getTasks);

router.get(
  "/status/:estado",
  getTasksByStatus
);

router.post("/", createTask);

router.put(
  "/:id",
  updateTask
);

router.delete(
  "/:id",
  deleteTask
);

export default router;