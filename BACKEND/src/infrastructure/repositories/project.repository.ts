import { Project }
from "../models/project.model";
import { Task }
from "../models/task.model";

export const getProjectsRepository =
async () => {

  return await Project.findAll();

};

export const createProjectRepository =
async (data: any) => {

  return await Project.create(data);

};

export const updateProjectRepository =
async (
  id: number,
  data: any
) => {

  return await Project.update(
    data,
    {
      where: { id }
    }
  );

};

export const deleteProjectRepository =
async (
  id: number
) => {

  await Task.destroy({

    where: {
      projectId: id
    }

  });

  return await Project.destroy({

    where: {
      id
    }

  });

};