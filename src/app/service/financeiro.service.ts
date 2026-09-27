import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject, merge, share, tap } from 'rxjs';
import { API_BASE_URL } from '../core/api.config';
import { AuthService } from '../core/auth/auth.service';

export interface ContaFornecedor {
  compraId: number;
  ingredienteId: number;
  ingrediente: string;
  fornecedor: string;
  referencia: string;
  valor: number;
  pagoEm?: string;
}
export type FormaPagamento = 'PIX' | 'DINHEIRO' | 'CARTAO';
export interface RecebimentoPedido {
  pedidoId: number;
  formaPagamento: FormaPagamento;
  delivery: boolean;
  bruto: number;
  taxaCartao: number;
  custoDelivery: number;
  liquido: number;
  confirmadoEm: string;
  recebidoEm?: string;
}
export interface FinanceiroResumo {
  vendasConfirmadas: number;
  taxasCartao: number;
  custosDelivery: number;
  entradasLiquidas: number;
  cartaoAReceber: number;
  saldoMovimentacoes: number;
  recebimentos: RecebimentoPedido[];
  comprasRecebidas: number;
  contasAPagar: number;
  saidasPagas: number;
  contas: ContaFornecedor[];
}

@Injectable({ providedIn: 'root' })
export class FinanceiroService {
  private readonly baseUrl = inject(API_BASE_URL);
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);
  private readonly local = new Subject<void>();
  readonly conectado = signal(false);
  private readonly servidor$ = new Observable<void>(subscriber => {
    const abort = new AbortController();
    let reconexao: ReturnType<typeof setTimeout> | undefined;
    const conectar = async () => {
      const token = this.auth.token();
      if (!token || abort.signal.aborted) return;
      try {
        const response = await fetch(`${this.baseUrl}/financeiro/eventos`, {
          headers: { Authorization: `Bearer ${token}`, Accept: 'text/event-stream' }, signal: abort.signal
        });
        if (response.status === 401) { this.auth.logout(); return; }
        if (!response.ok || !response.body) throw new Error('Conexão indisponível');
        this.conectado.set(true);
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        while (!abort.signal.aborted) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true }).replace(/\r/g, '');
          let fim: number;
          while ((fim = buffer.indexOf('\n\n')) >= 0) {
            const evento = buffer.slice(0, fim);
            buffer = buffer.slice(fim + 2);
            if (evento.split('\n').some(linha => linha === 'data:atualizar' || linha === 'data: atualizar')) subscriber.next();
          }
        }
      } catch { /* A conexão é restabelecida sem consultar os dados periodicamente. */ }
      finally { this.conectado.set(false); }
      if (!abort.signal.aborted) reconexao = setTimeout(() => void conectar(), 2000);
    };
    void conectar();
    return () => { abort.abort(); clearTimeout(reconexao); this.conectado.set(false); };
  });
  readonly alteracoes$ = merge(this.local, this.servidor$).pipe(share());
  notificar() { this.local.next(); }
  confirmarRecebimento(pedidoId: number, formaPagamento: FormaPagamento) {
    return this.http.post<void>(`${this.baseUrl}/pedidos/${pedidoId}/recebimento`, { formaPagamento }).pipe(tap(() => this.notificar()));
  }
  confirmarRepasse(pedidoId: number) {
    return this.http.patch<void>(`${this.baseUrl}/pedidos/${pedidoId}/recebimento/repasse`, {}).pipe(tap(() => this.notificar()));
  }
  resumo() { return this.http.get<FinanceiroResumo>(`${this.baseUrl}/financeiro`); }
}
