import {Component,OnInit} from '@angular/core';

import {ReactiveFormsModule,FormBuilder} from '@angular/forms';

import { CommonModule }from '@angular/common';

import { MatCardModule} from '@angular/material/card';

import {MatInputModule} from '@angular/material/input';

import {MatButtonModule} from '@angular/material/button';

import {MatFormFieldModule} from '@angular/material/form-field';

import {MatSelectModule} from '@angular/material/select';

import { TaskService }
from '../../services/task.service';

import { ProjectService }
from '../../services/project.service';

@Component({

  selector: 'app-tasks',

  standalone: true,

  imports: [

    CommonModule,

    ReactiveFormsModule,

    MatCardModule,

    MatInputModule,

    MatButtonModule,

    MatFormFieldModule,

    MatSelectModule

  ],

  templateUrl:
    './tasks.component.html',

  styleUrls: [
    './tasks.component.scss'
  ]

})

export class TasksComponent
implements OnInit {

  tasks: any[] = [];

  projects: any[] = [];

  editando = false;

  taskId: number = 0;

  form: any;

  constructor(

    private fb: FormBuilder,

    private taskService:
    TaskService,

    private projectService:
    ProjectService

  ) {

    this.form = this.fb.group({

      titulo: [''],

      descripcion: [''],

      estado: ['pendiente'],

      projectId: ['']

    });

  }

  ngOnInit(): void {

    this.cargarTasks();

    this.cargarProjects();

  }

  cargarTasks() {

    this.taskService
    .getTasks()
    .subscribe({

      next: (resp) => {

        this.tasks = resp;

      }

    });

  }

  cargarProjects() {

    this.projectService
    .getProjects()
    .subscribe({

      next: (resp) => {

        this.projects = resp;

      }

    });

  }

  guardar() {

    if(this.editando) {

      this.taskService
      .updateTask(
        this.taskId,
        this.form.value
      )
      .subscribe({

        next: () => {

          this.cargarTasks();

          this.cancelar();

        }

      });

    }

    else {

      this.taskService
      .createTask(
        this.form.value
      )
      .subscribe({

        next: () => {

          this.cargarTasks();

          this.form.reset({

            estado: 'pendiente'

          });

        }

      });

    }

  }

  editar(task: any) {

    this.editando = true;

    this.taskId = task.id;

    this.form.patchValue({

      titulo: task.titulo,

      descripcion: task.descripcion,

      estado: task.estado,

      projectId: task.projectId

    });

  }

  cancelar() {

    this.editando = false;

    this.taskId = 0;

    this.form.reset({

      estado: 'pendiente'

    });

  }

  eliminar(id: number) {

    this.taskService
    .deleteTask(id)
    .subscribe({

      next: () => {

        this.cargarTasks();

      }

    });

  }

  filtrar(
    estado: string
  ) {

    this.taskService
    .getByStatus(estado)
    .subscribe({

      next: (resp) => {

        this.tasks = resp;

      }

    });

  }

}