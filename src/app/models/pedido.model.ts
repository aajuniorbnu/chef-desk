export interface ItemPedidoRequest {
  pratoId: number;
  quantidade: number;
  precoUnitario: number;
}

export interface PedidoCadastroRequest {
  clienteId: number;
  funcionarioId: number;
  mesa?: number;
  status: string;
  itens: ItemPedidoRequest[];
  total: number;
  observacao?: string;
  delivery?: boolean;
}

export interface PedidoEditarRequest {
  clienteId: number;
  funcionarioId: number;
  mesa?: number;
  status: string;
  itens: ItemPedidoRequest[];
  total: number;
  observacao?: string;
  delivery?: boolean;
}

export interface ItemPedidoResponse {
  pratoId: number;
  nomePrato: string;
  quantidade: number;
  precoUnitario: number;
}

export interface PedidoResponse {
  id: number;
  clienteId: number;
  funcionarioId: number;
  mesa?: number;
  status: string;
  itens: ItemPedidoResponse[];
  total: number;
  observacao?: string;
  delivery?: boolean;
  clienteNome: string;
  funcionarioNome: string;
  createdAt: string;
}
