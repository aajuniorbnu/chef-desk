export interface ClienteCadastroRequest {
  nome: string;
  email: string;
  telefone: string;
  dataNascimento: string;
}

export interface ClienteEditarRequest {
  nome: string;
  email: string;
  telefone: string;
  dataNascimento: string;
}

export interface ClienteResponse {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  dataNascimento: string;
  pontosFidelidade: number;
  createdAt: string;
}
