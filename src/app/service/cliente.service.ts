import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  ClienteCadastroRequest,
  ClienteEditarRequest,
  ClienteResponse,
} from '../models/cliente.model';
import { API_BASE_URL } from '../core/api.config';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private readonly baseUrl = inject(API_BASE_URL);

  constructor(private httpClient: HttpClient) {}

  cadastrar(request: ClienteCadastroRequest): Observable<void> {
    return this.httpClient.post<void>(`${this.baseUrl}/clientes`, request);
  }

  listar(): Observable<ClienteResponse[]> {
    return this.httpClient.get<ClienteResponse[]>(`${this.baseUrl}/clientes`);
  }

  obterPorId(id: number): Observable<ClienteResponse> {
    return this.httpClient.get<ClienteResponse>(`${this.baseUrl}/clientes/${id}`);
  }

  editar(id: number, request: ClienteEditarRequest): Observable<void> {
    return this.httpClient.put<void>(`${this.baseUrl}/clientes/${id}`, request);
  }

  excluir(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/clientes/${id}`);
  }
}
