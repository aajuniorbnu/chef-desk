export type StatusAtivo = "ATIVO" | "INATIVO";

export function statusParaAtivo(status: StatusAtivo): boolean {
  return status === "ATIVO";
}

export function ativoParaStatus(ativo: boolean): StatusAtivo {
  return ativo ? "ATIVO" : "INATIVO";
}
