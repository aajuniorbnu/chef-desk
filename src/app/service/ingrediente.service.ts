import { FinanceiroService } from './financeiro.service';
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import {
  CompraRequest, CompraResponse,
  IngredienteCadastroRequest,
  IngredienteEditarRequest,
  IngredienteResponse,
} from '../models/ingrediente.model';
import { API_BASE_URL } from '../core/api.config';

@Injectable({
  providedIn: 'root',
})
export class IngredienteService {
  private readonly financeiro = inject(FinanceiroService);
  readonly compraRecebida$ = this.financeiro.alteracoes$;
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

  compras(id: number): Observable<CompraResponse[]> {
    return this.httpClient.get<CompraResponse[]>(`${this.baseUrl}/ingredientes/${id}/compras`);
  }

  registrarCompra(id: number, request: CompraRequest): Observable<void> {
    return this.httpClient.post<void>(`${this.baseUrl}/ingredientes/${id}/compras`, request);
  }

  receberCompra(id: number, compraId: number, pagarAgora = false): Observable<void> {
    return this.httpClient.patch<void>(`${this.baseUrl}/ingredientes/${id}/compras/${compraId}/receber?pagarAgora=${pagarAgora}`, {}).pipe(
      tap(() => this.financeiro.notificar())
    );
  }

  pagarCompra(id: number, compraId: number): Observable<void> {
    return this.httpClient.patch<void>(`${this.baseUrl}/ingredientes/${id}/compras/${compraId}/pagar`, {}).pipe(
      tap(() => this.financeiro.notificar())
    );
  }

  excluir(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/ingredientes/${id}`);
  }
}
