import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  ClienteCadastroRequest,
  ClienteEditarRequest,
  ClienteResponse,
} from '../models/cliente.model';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private baseUrl: string = "https://api.franciscosensaulas.com";

  constructor(private httpClient: HttpClient) {}

  cadastrar(request: ClienteCadastroRequest): Observable<void> {
    return this.httpClient.post<void>(`${this.baseUrl}/api/v1/restaurante/clientes`, request);
  }

  listar(): Observable<ClienteResponse[]> {
    return this.httpClient.get<ClienteResponse[]>(`${this.baseUrl}/api/v1/restaurante/clientes`);
  }

  obterPorId(id: number): Observable<ClienteResponse> {
    return this.httpClient.get<ClienteResponse>(`${this.baseUrl}/api/v1/restaurante/clientes/${id}`);
  }

  editar(id: number, request: ClienteEditarRequest): Observable<void> {
    return this.httpClient.put<void>(`${this.baseUrl}/api/v1/restaurante/clientes/${id}`, request);
  }

  excluir(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/api/v1/restaurante/clientes/${id}`);
  }
}
