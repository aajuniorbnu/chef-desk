export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: 'Bearer';
  expiresAt: string;
  nome: string;
  role: 'ADMIN' | 'GERENTE' | 'OPERADOR';
}

