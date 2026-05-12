import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  IngredienteCadastroRequest,
  IngredienteEditarRequest,
  IngredienteResponse,
} from '../models/ingrediente.model';

@Injectable({
  providedIn: 'root',
})
export class IngredienteService {
  private baseUrl: string = "https://api.franciscosensaulas.com";

  constructor(private httpClient: HttpClient) {}

  cadastrar(request: IngredienteCadastroRequest): Observable<void> {
    return this.httpClient.post<void>(`${this.baseUrl}/api/v1/restaurante/ingredientes`, request);
  }

  listar(): Observable<IngredienteResponse[]> {
    return this.httpClient.get<IngredienteResponse[]>(`${this.baseUrl}/api/v1/restaurante/ingredientes`);
  }

  obterPorId(id: number): Observable<IngredienteResponse> {
    return this.httpClient.get<IngredienteResponse>(`${this.baseUrl}/api/v1/restaurante/ingredientes/${id}`);
  }

  editar(id: number, request: IngredienteEditarRequest): Observable<void> {
    return this.httpClient.put<void>(`${this.baseUrl}/api/v1/restaurante/ingredientes/${id}`, request);
  }

  excluir(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/api/v1/restaurante/ingredientes/${id}`);
  }
}
