import {Component,OnInit} from '@angular/core';

import {ReactiveFormsModule,FormBuilder} from '@angular/forms';

import { CommonModule }from '@angular/common';

import {MatCardModule} from '@angular/material/card';

import {MatInputModule} from '@angular/material/input';

import {MatButtonModule} from '@angular/material/button';

import {MatFormFieldModule} from '@angular/material/form-field';

import { ProjectService }from '../../services/project.service';

@Component({

  selector: 'app-projects',

  standalone: true,

  imports: [

    CommonModule,

    ReactiveFormsModule,

    MatCardModule,

    MatInputModule,

    MatButtonModule,

    MatFormFieldModule

  ],

  templateUrl:
    './projects.component.html',

  styleUrls: [
    './projects.component.scss'
  ]

})

export class ProjectsComponent
implements OnInit {

  projects: any[] = [];

  editando = false;

  projectId: number = 0;

  form: any;

  constructor(

    private fb: FormBuilder,

    private projectService:
    ProjectService

  ) {

    this.form = this.fb.group({

      nombre: [''],

      descripcion: ['']

    });

  }

  ngOnInit(): void {

    this.cargarProjects();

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

      this.projectService
      .updateProject(
        this.projectId,
        this.form.value
      )
      .subscribe({

        next: () => {

          this.cargarProjects();

          this.cancelar();

        }

      });

    }

    else {

      this.projectService
      .createProject(
        this.form.value
      )
      .subscribe({

        next: () => {

          this.cargarProjects();

          this.form.reset();

        }

      });

    }

  }

  editar(project: any) {

    this.editando = true;

    this.projectId = project.id;

    this.form.patchValue({

      nombre: project.nombre,

      descripcion: project.descripcion

    });

  }

  cancelar() {

    this.editando = false;

    this.projectId = 0;

    this.form.reset();

  }

  eliminar(id: number) {

    this.projectService
    .deleteProject(id)
    .subscribe({

      next: () => {

        this.cargarProjects();

      }

    });

  }

}