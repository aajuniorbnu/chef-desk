export interface FornecedorCadastroRequest {
  nome: string;
  cnpj: string;
  email: string;
  telefone: string;
  cidade: string;
  estado: string;
  categoria: string;
  ativo: boolean;
}

export interface FornecedorEditarRequest {
  nome: string;
  cnpj: string;
  email: string;
  telefone: string;
  cidade: string;
  estado: string;
  categoria: string;
  ativo: boolean;
}

export interface FornecedorResponse {
  id: number;
  nome: string;
  cnpj: string;
  email: string;
  telefone: string;
  cidade: string;
  estado: string;
  categoria: string;
  ativo: boolean;
}
