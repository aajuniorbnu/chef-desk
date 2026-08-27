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

export interface PasswordRecoveryRequest {
  email: string;
  chaveRecuperacao: string;
  novaSenha: string;
}

export interface PasswordRecoveryResponse {
  mensagem: string;
}

export interface RegisterRequest {
  nome: string;
  email: string;
  senha: string;
  chaveCadastro: string;
}

export interface RegisterResponse {
  mensagem: string;
}
