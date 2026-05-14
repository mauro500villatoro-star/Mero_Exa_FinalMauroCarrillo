import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';

@Injectable({
  providedIn: 'root'
})
export class SocketService {

  private socket: Socket;

  constructor() {
    // conecta con backend
    this.socket = io('http://localhost:3000');
  }

  // escuchar eventos del backend
  escucharCambios(callback: (data: any) => void) {
    this.socket.on('dbCambio', callback);
  }

}