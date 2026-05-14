import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  FornecedorCadastroRequest,
  FornecedorEditarRequest,
  FornecedorResponse,
} from '../models/fornecedor.model';
import { StatusAtivo, statusParaAtivo } from '../models/status-ativo.model';

@Injectable({
  providedIn: 'root',
})
export class FornecedorService {
  private baseUrl: string = "https://api.franciscosensaulas.com";

  constructor(private httpClient: HttpClient) {}

  cadastrar(request: FornecedorCadastroRequest): Observable<void> {
    return this.httpClient.post<void>(
      `${this.baseUrl}/api/v1/restaurante/fornecedores`,
      this.montarRequestApi(request)
    );
  }

  listar(): Observable<FornecedorResponse[]> {
    return this.httpClient.get<FornecedorResponse[]>(`${this.baseUrl}/api/v1/restaurante/fornecedores`);
  }

  obterPorId(id: number): Observable<FornecedorResponse> {
    return this.httpClient.get<FornecedorResponse>(`${this.baseUrl}/api/v1/restaurante/fornecedores/${id}`);
  }

  editar(id: number, request: FornecedorEditarRequest): Observable<void> {
    return this.httpClient.put<void>(
      `${this.baseUrl}/api/v1/restaurante/fornecedores/${id}`,
      this.montarRequestApi(request)
    );
  }

  excluir(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/api/v1/restaurante/fornecedores/${id}`);
  }

  private montarRequestApi<T extends { status: StatusAtivo }>(request: T): Omit<T, "status"> & { ativo: boolean } {
    const { status, ...dados } = request;

    return {
      ...dados,
      ativo: statusParaAtivo(status),
    };
  }
}
