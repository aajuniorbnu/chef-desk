import { StatusAtivo } from './status-ativo.model';

export interface FornecedorCadastroRequest {
  nome: string;
  cnpj: string;
  email: string;
  telefone: string;
  cidade: string;
  estado: string;
  categoria: string;
  status: StatusAtivo;
}

export interface FornecedorEditarRequest {
  nome: string;
  cnpj: string;
  email: string;
  telefone: string;
  cidade: string;
  estado: string;
  categoria: string;
  status: StatusAtivo;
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
