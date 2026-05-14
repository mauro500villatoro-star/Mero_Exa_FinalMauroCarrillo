import { Request, Response }
from "express";

import {getProjectsService,createProjectService, updateProjectService, deleteProjectService}
from "../../application/use-cases/project/projectService";

export const getProjects =
async (
  req: Request,
  res: Response
) => {

  const projects =
    await getProjectsService();

  res.json(projects);

};

export const createProject =
async (
  req: Request,
  res: Response
) => {

  const project =
    await createProjectService(
      req.body
    );

  res.json(project);

};

export const updateProject =
async (
  req: Request,
  res: Response
) => {

  await updateProjectService(

    Number(req.params.id),

    req.body

  );

  res.json({
    message:
      'Proyecto actualizado'
  });

};

export const deleteProject =
async (
  req: Request,
  res: Response
) => {

  await deleteProjectService(
    Number(req.params.id)
  );

  res.json({
    message:
      'Proyecto eliminado'
  });

};