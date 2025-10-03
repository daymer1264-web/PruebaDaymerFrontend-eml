export interface User {
  id?: number;
  nombres: string;
  apellidos: string;
  email: string;
  telefono: string;
  password?: string;
  estado: 'activo' | 'inactivo';
  fecha_registro?: string;
  fecha_ultima_modificacion?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    access_token: string;
    token_type: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}