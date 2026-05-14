import { Task }
from "../models/task.model";
import { Project }
from "../models/project.model";

export const getTasksRepository =
async () => {

  return await Task.findAll({

    include: [
      {
        model: Project
      }
    ]

  });

};

export const createTaskRepository =
async (data: any) => {

  return await Task.create(data);

};

export const getTasksByStatusRepository =
async (
  estado: string
) => {

  return await Task.findAll({

    where: {
      estado
    },

    include: [
      {
        model: Project
      }
    ]

  });

};

export const updateTaskRepository =
async (
  id: number,
  data: any
) => {

  return await Task.update(
    data,
    {
      where: { id }
    }
  );

};

export const deleteTaskRepository =
async (
  id: number
) => {

  return await Task.destroy({
    where: { id }
  });

};