import {getProjectsRepository,createProjectRepository, updateProjectRepository, deleteProjectRepository}
from "../../../infrastructure/repositories/project.repository";

export const getProjectsService =
async () => {

  return await getProjectsRepository();

};

export const createProjectService =
async (data: any) => {

  return await createProjectRepository(data);

};

export const updateProjectService =
async (
  id: number,
  data: any
) => {

  return await updateProjectRepository(
    id,
    data
  );

};

export const deleteProjectService =
async (
  id: number
) => {

  return await deleteProjectRepository(
    id
  );

};