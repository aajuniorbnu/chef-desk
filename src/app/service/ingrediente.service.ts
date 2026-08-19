import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  IngredienteCadastroRequest,
  IngredienteEditarRequest,
  IngredienteResponse,
} from '../models/ingrediente.model';
import { API_BASE_URL } from '../core/api.config';

@Injectable({
  providedIn: 'root',
})
export class IngredienteService {
  private readonly baseUrl = inject(API_BASE_URL);

  constructor(private httpClient: HttpClient) {}

  cadastrar(request: IngredienteCadastroRequest): Observable<void> {
    return this.httpClient.post<void>(`${this.baseUrl}/ingredientes`, request);
  }

  listar(): Observable<IngredienteResponse[]> {
    return this.httpClient.get<IngredienteResponse[]>(`${this.baseUrl}/ingredientes`);
  }

  obterPorId(id: number): Observable<IngredienteResponse> {
    return this.httpClient.get<IngredienteResponse>(`${this.baseUrl}/ingredientes/${id}`);
  }

  editar(id: number, request: IngredienteEditarRequest): Observable<void> {
    return this.httpClient.put<void>(`${this.baseUrl}/ingredientes/${id}`, request);
  }

  excluir(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/ingredientes/${id}`);
  }
}
