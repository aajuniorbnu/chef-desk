import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  FuncionarioCadastroRequest,
  FuncionarioEditarRequest,
  FuncionarioResponse,
} from '../models/funcionario.model';

@Injectable({
  providedIn: 'root',
})
export class FuncionarioService {
  private baseUrl: string = "https://api.franciscosensaulas.com";

  constructor(private httpClient: HttpClient) {}

  cadastrar(request: FuncionarioCadastroRequest): Observable<void> {
    return this.httpClient.post<void>(`${this.baseUrl}/api/v1/restaurante/funcionarios`, request);
  }

  listar(): Observable<FuncionarioResponse[]> {
    return this.httpClient.get<FuncionarioResponse[]>(`${this.baseUrl}/api/v1/restaurante/funcionarios`);
  }

  listarAtivos(): Observable<FuncionarioResponse[]> {
    return this.httpClient.get<FuncionarioResponse[]>(`${this.baseUrl}/api/v1/restaurante/funcionarios/ativos`);
  }

  obterPorId(id: number): Observable<FuncionarioResponse> {
    return this.httpClient.get<FuncionarioResponse>(`${this.baseUrl}/api/v1/restaurante/funcionarios/${id}`);
  }

  editar(id: number, request: FuncionarioEditarRequest): Observable<void> {
    return this.httpClient.put<void>(`${this.baseUrl}/api/v1/restaurante/funcionarios/${id}`, request);
  }

  excluir(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/api/v1/restaurante/funcionarios/${id}`);
  }
}
