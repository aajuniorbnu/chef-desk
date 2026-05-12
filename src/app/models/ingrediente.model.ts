export interface IngredienteCadastroRequest {
  nome: string;
  quantidade: number;
  unidade: string;
  estoqueMinimo: number;
  validade?: string;
  fornecedorId: number;
  preco: number;
}

export interface IngredienteEditarRequest {
  nome: string;
  quantidade: number;
  unidade: string;
  estoqueMinimo: number;
  validade?: string;
  fornecedorId: number;
  preco: number;
}

export interface IngredienteResponse {
  id: number;
  nome: string;
  quantidade: number;
  unidade: string;
  estoqueMinimo: number;
  validade?: string;
  fornecedorId: number;
  preco: number;
  fornecedorNome: string;
}
