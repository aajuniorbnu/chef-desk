import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  FornecedorCadastroRequest,
  FornecedorEditarRequest,
  FornecedorResponse,
} from '../models/fornecedor.model';
import { StatusAtivo, statusParaAtivo } from '../models/status-ativo.model';
import { API_BASE_URL } from '../core/api.config';

@Injectable({
  providedIn: 'root',
})
export class FornecedorService {
  private readonly baseUrl = inject(API_BASE_URL);

  constructor(private httpClient: HttpClient) {}

  cadastrar(request: FornecedorCadastroRequest): Observable<void> {
    return this.httpClient.post<void>(
      `${this.baseUrl}/fornecedores`,
      this.montarRequestApi(request)
    );
  }

  listar(): Observable<FornecedorResponse[]> {
    return this.httpClient.get<FornecedorResponse[]>(`${this.baseUrl}/fornecedores`);
  }

  obterPorId(id: number): Observable<FornecedorResponse> {
    return this.httpClient.get<FornecedorResponse>(`${this.baseUrl}/fornecedores/${id}`);
  }

  editar(id: number, request: FornecedorEditarRequest): Observable<void> {
    return this.httpClient.put<void>(
      `${this.baseUrl}/fornecedores/${id}`,
      this.montarRequestApi(request)
    );
  }

  excluir(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/fornecedores/${id}`);
  }

  private montarRequestApi<T extends { status: StatusAtivo }>(request: T): Omit<T, "status"> & { ativo: boolean } {
    const { status, ...dados } = request;

    return {
      ...dados,
      ativo: statusParaAtivo(status),
    };
  }
}
