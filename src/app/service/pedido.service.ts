import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  PedidoCadastroRequest,
  PedidoEditarRequest,
  PedidoResponse,
} from '../models/pedido.model';
import { API_BASE_URL } from '../core/api.config';

@Injectable({
  providedIn: 'root',
})
export class PedidoService {
  private readonly baseUrl = inject(API_BASE_URL);

  constructor(private httpClient: HttpClient) {}

  cadastrar(request: PedidoCadastroRequest): Observable<void> {
    return this.httpClient.post<void>(`${this.baseUrl}/pedidos`, request);
  }

  listar(): Observable<PedidoResponse[]> {
    return this.httpClient.get<PedidoResponse[]>(`${this.baseUrl}/pedidos`);
  }

  listarPorCliente(clienteId: number): Observable<PedidoResponse[]> {
    return this.httpClient.get<PedidoResponse[]>(`${this.baseUrl}/pedidos/cliente/${clienteId}`);
  }

  obterPorId(id: number): Observable<PedidoResponse> {
    return this.httpClient.get<PedidoResponse>(`${this.baseUrl}/pedidos/${id}`);
  }

  editar(id: number, request: PedidoEditarRequest): Observable<void> {
    return this.httpClient.put<void>(`${this.baseUrl}/pedidos/${id}`, request);
  }

  atualizarStatus(id: number, status: string): Observable<void> {
    return this.httpClient.patch<void>(`${this.baseUrl}/pedidos/${id}/status`, { status });
  }

  excluir(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/pedidos/${id}`);
  }
}
