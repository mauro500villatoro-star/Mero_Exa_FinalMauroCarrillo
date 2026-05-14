import { Injectable }
from '@angular/core';

import { HttpClient }
from '@angular/common/http';

import { Observable }
from 'rxjs';

import { ProjectDto }
from '../interfaces/projectDto';

@Injectable({
  providedIn: 'root'
})

export class ProjectService {

  private api =
    'http://localhost:3000/projects';

  constructor(
    private http: HttpClient
  ) {}

  getProjects():
  Observable<any[]> {

    return this.http.get<any[]>(
      this.api
    );

  }

  createProject(
    data: any
  ): Observable<any> {

    return this.http.post(
      this.api,
      data
    );

  }

  updateProject(
    id: number,
    data: any
  ): Observable<any> {

    return this.http.put(

      `${this.api}/${id}`,

      data

    );

  }

  deleteProject(
    id: number
  ): Observable<any> {

    return this.http.delete(

      `${this.api}/${id}`

    );

  }

}