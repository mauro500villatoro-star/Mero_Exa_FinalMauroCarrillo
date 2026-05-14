import express from "express";

import cors from "cors";

import projectRoutes
from "./interfaces/routes/project.routes";

import taskRoutes
from "./interfaces/routes/task.routes";

const app = express();

app.use(cors({

  origin:
    "http://localhost:4200"

}));

app.use(express.json());

app.use("/projects", projectRoutes);

app.use("/tasks", taskRoutes);

export default app;