import { Component }
from '@angular/core';

import {
  RouterOutlet,
  RouterLink,
  Router
}
from '@angular/router';

import { CommonModule }
from '@angular/common';

import {
  MatToolbarModule
}
from '@angular/material/toolbar';

import {
  MatButtonModule
}
from '@angular/material/button';

@Component({

  selector: 'app-root',

  standalone: true,

  imports: [

    RouterOutlet,

    RouterLink,

    CommonModule,

    MatToolbarModule,

    MatButtonModule

  ],

  templateUrl: './app.html',

  styleUrls: ['./app.css']

})

export class App {

  constructor(
    public router: Router
  ) {}

  ocultarLayout(): boolean {

    return false;

  }

}