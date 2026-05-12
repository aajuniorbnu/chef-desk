export interface FuncionarioCadastroRequest {
  nome: string;
  cpf: string;
  email: string;
  cargo: string;
  turno: string;
  salario: number;
  dataAdmissao: string;
  ativo: boolean;
}

export interface FuncionarioEditarRequest {
  nome: string;
  cpf: string;
  email: string;
  cargo: string;
  turno: string;
  salario: number;
  dataAdmissao: string;
  ativo: boolean;
}

export interface FuncionarioResponse {
  id: number;
  nome: string;
  cpf: string;
  email: string;
  cargo: string;
  turno: string;
  salario: number;
  dataAdmissao: string;
  ativo: boolean;
}
