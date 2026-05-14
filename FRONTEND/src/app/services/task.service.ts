import { Injectable }
from '@angular/core';

import { HttpClient }
from '@angular/common/http';

import { Observable }
from 'rxjs';

import { TaskDto }
from '../interfaces/taskDto';

@Injectable({
  providedIn: 'root'
})

export class TaskService {

  private api =
    'http://localhost:3000/tasks';

  constructor(
    private http: HttpClient
  ) {}

  getTasks():
  Observable<any[]> {

    return this.http.get<any[]>(
      this.api
    );

  }

  getByStatus(
    estado: string
  ): Observable<any[]> {

    return this.http.get<any[]>(

      `${this.api}/status/${estado}`

    );

  }

  createTask(
    data: any
  ): Observable<any> {

    return this.http.post(
      this.api,
      data
    );

  }

  updateTask(
    id: number,
    data: any
  ): Observable<any> {

    return this.http.put(

      `${this.api}/${id}`,

      data

    );

  }

  deleteTask(
    id: number
  ): Observable<any> {

    return this.http.delete(

      `${this.api}/${id}`

    );

  }

}