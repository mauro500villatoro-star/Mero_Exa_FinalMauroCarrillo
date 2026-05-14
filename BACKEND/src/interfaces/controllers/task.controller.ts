import {
  Request,
  Response
}
from "express";

import {getTasksService,createTaskService,getTasksByStatusService,updateTaskService,deleteTaskService

}
from "../../application/use-cases/task/taskService";

export const getTasks =
async (
  req: Request,
  res: Response
) => {

  const tasks =
    await getTasksService();

  res.json(tasks);

};

export const createTask =
async (
  req: Request,
  res: Response
) => {

  const task =
    await createTaskService(
      req.body
    );

  res.json(task);

};

export const getTasksByStatus =
async (
  req: Request,
  res: Response
) => {

  const tasks =
    await getTasksByStatusService(
      req.params.estado
    );

  res.json(tasks);

};

export const updateTask =
async (
  req: Request,
  res: Response
) => {

  await updateTaskService(

    Number(req.params.id),

    req.body

  );

  res.json({

    message:
      "Tarea actualizada"

  });

};

export const deleteTask =
async (
  req: Request,
  res: Response
) => {

  await deleteTaskService(
    Number(req.params.id)
  );

  res.json({

    message:
      "Tarea eliminada"

  });

};