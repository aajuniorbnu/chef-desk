import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  PratoCadastroRequest,
  PratoEditarRequest,
  PratoResponse,
} from '../models/prato.model';

@Injectable({
  providedIn: 'root',
})
export class PratoService {
  private baseUrl: string = "https://api.franciscosensaulas.com";

  constructor(private httpClient: HttpClient) {}

  cadastrar(request: PratoCadastroRequest): Observable<void> {
    return this.httpClient.post<void>(`${this.baseUrl}/api/v1/restaurante/pratos`, request);
  }

  listar(): Observable<PratoResponse[]> {
    return this.httpClient.get<PratoResponse[]>(`${this.baseUrl}/api/v1/restaurante/pratos`);
  }

  obterPorId(id: number): Observable<PratoResponse> {
    return this.httpClient.get<PratoResponse>(`${this.baseUrl}/api/v1/restaurante/pratos/${id}`);
  }

  editar(id: number, request: PratoEditarRequest): Observable<void> {
    return this.httpClient.put<void>(`${this.baseUrl}/api/v1/restaurante/pratos/${id}`, request);
  }

  excluir(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/api/v1/restaurante/pratos/${id}`);
  }
}
