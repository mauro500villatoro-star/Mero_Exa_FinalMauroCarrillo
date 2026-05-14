//rutas un navegador
import { Routes }
from '@angular/router';

import { ProjectsComponent }
from './pages/projects/projects.component';

import { TasksComponent }
from './pages/tasks/tasks.component';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'projects',
    pathMatch: 'full'
  },

  {
    path: 'projects',
    component: ProjectsComponent
  },

  {
    path: 'tasks',
    component: TasksComponent
  }

];
