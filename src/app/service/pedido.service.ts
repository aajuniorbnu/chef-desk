import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  PedidoCadastroRequest,
  PedidoEditarRequest,
  PedidoResponse,
} from '../models/pedido.model';

@Injectable({
  providedIn: 'root',
})
export class PedidoService {
  private baseUrl: string = "https://api.franciscosensaulas.com";

  constructor(private httpClient: HttpClient) {}

  cadastrar(request: PedidoCadastroRequest): Observable<void> {
    return this.httpClient.post<void>(`${this.baseUrl}/api/v1/restaurante/pedidos`, request);
  }

  listar(): Observable<PedidoResponse[]> {
    return this.httpClient.get<PedidoResponse[]>(`${this.baseUrl}/api/v1/restaurante/pedidos`);
  }

  listarPorCliente(clienteId: number): Observable<PedidoResponse[]> {
    return this.httpClient.get<PedidoResponse[]>(`${this.baseUrl}/api/v1/restaurante/pedidos/cliente/${clienteId}`);
  }

  obterPorId(id: number): Observable<PedidoResponse> {
    return this.httpClient.get<PedidoResponse>(`${this.baseUrl}/api/v1/restaurante/pedidos/${id}`);
  }

  editar(id: number, request: PedidoEditarRequest): Observable<void> {
    return this.httpClient.put<void>(`${this.baseUrl}/api/v1/restaurante/pedidos/${id}`, request);
  }

  atualizarStatus(id: number, status: string): Observable<void> {
    return this.httpClient.patch<void>(`${this.baseUrl}/api/v1/restaurante/pedidos/${id}/status`, { status });
  }

  excluir(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/api/v1/restaurante/pedidos/${id}`);
  }
}
