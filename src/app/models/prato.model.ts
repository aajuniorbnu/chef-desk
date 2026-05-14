import { StatusAtivo } from './status-ativo.model';

export interface PratoCadastroRequest {
  nome: string;
  descricao: string;
  categoria: string;
  preco: number;
  tempoPreparo: number;
  imagemUrl?: string;
  ingredientesIds: number[];
  status: StatusAtivo;
}

export interface PratoEditarRequest {
  nome: string;
  descricao: string;
  categoria: string;
  preco: number;
  tempoPreparo: number;
  imagemUrl?: string;
  ingredientesIds: number[];
  status: StatusAtivo;
}

export interface PratoResponse {
  id: number;
  nome: string;
  descricao: string;
  categoria: string;
  preco: number;
  tempoPreparo: number;
  imagemUrl?: string;
  ingredientesIds: number[];
  ativo: boolean;
}
