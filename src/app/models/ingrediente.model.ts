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
  custoUnitarioAtual: number;
  mediaFornecedores: number | null;
  dataUltimaCompra: string | null;
  fornecedorUltimaCompra: string | null;
}

export interface CompraRequest {
  fornecedorId: number;
  data: string;
  referencia: string;
  quantidade: number;
  valorTotal: number;
}
export interface CompraResponse extends CompraRequest {
  recebido: boolean;
  pagoEm?: string;
  id: number;
  fornecedorNome: string;
  custoUnitario: number;
}
