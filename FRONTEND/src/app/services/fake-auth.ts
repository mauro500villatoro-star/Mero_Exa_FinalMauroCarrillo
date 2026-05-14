import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Login, Register, RegistroResponse } from '../interfaces/loginDto';

@Injectable({ providedIn: 'root' })
export class FakeAuthService {
  private apiRegister = 'http://localhost:3000/api/register';
  private apiLogin = 'http://localhost:3000/api/login';

  constructor(private http: HttpClient) {}

  login(credentials: Login): Observable<any> {
    return this.http.post<any>(this.apiLogin, credentials);
  }

  registro(nuevoUsuario: Register): Observable<RegistroResponse> {
    return this.http.post<RegistroResponse>(this.apiRegister, nuevoUsuario);
  }
}
