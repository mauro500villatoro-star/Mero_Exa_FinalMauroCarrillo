import {getTasksRepository,createTaskRepository,getTasksByStatusRepository,updateTaskRepository,deleteTaskRepository

}
from "../../../infrastructure/repositories/task.repository";

export const getTasksService =
async () => {

  return await getTasksRepository();

};

export const createTaskService =
async (data: any) => {

  return await createTaskRepository(data);

};

export const getTasksByStatusService =
async (
  estado: string
) => {

  return await getTasksByStatusRepository(
    estado
  );

};

export const updateTaskService =
async (
  id: number,
  data: any
) => {

  return await updateTaskRepository(
    id,
    data
  );

};

export const deleteTaskService =
async (
  id: number
) => {

  return await deleteTaskRepository(
    id
  );

};