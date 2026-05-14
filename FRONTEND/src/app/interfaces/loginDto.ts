//modelos/interfaces
export interface Login {
  usuario: string;
  password: string;
}

export interface Register {
  nombre: string;
  apellido: string;
  usuario: string;
  correo: string;
  password: string;
  confirmPassword: string;
}
export interface Curso {
  id?: number;
  nombre: string;
  descripcion: string;
  fechaInicio: string;
  fechaFin: string;
}
export interface Pedido {
  id?: number;
  usuarioId: number;
  producto: string;
  cantidad: number;
  fecha?: string;
}
export interface Perfil {
  usuarioId: number;
  direccion: string;
  telefono: string;
}

export interface RegistroResponse {
  success: boolean;
  message: string;
  user?: {
    id?: number;
    nombre: string;
    apellido: string;
    usuario: string;
    correo: string;
    password: string;
    createdAt?: string;
    updatedAt?: string;
  
  };
}
