import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { forkJoin, finalize } from 'rxjs';
import { FinanceiroService, FormaPagamento, RecebimentoPedido } from '../../../service/financeiro.service';
import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PedidoResponse } from '../../../models/pedido.model';
import { PedidoService } from '../../../service/pedido.service';

@Component({
  selector: 'app-pedido-listar',
  standalone: true,
  imports: [RouterLink, FormsModule, CurrencyPipe],
  templateUrl: './listar.html',
})
export class PedidoListarComponent implements OnInit {
  itens = signal<PedidoResponse[]>([]);

  constructor(private pedidoService: PedidoService, private financeiro: FinanceiroService) {}

  recebimentos = signal<RecebimentoPedido[]>([]);
  selecionado = signal<PedidoResponse | null>(null);
  formaPagamento: FormaPagamento = 'PIX';
  salvando = signal(false);
  erro = signal('');
  recebimento(id: number) { return this.recebimentos().find(r => r.pedidoId === id); }
  abrirRecebimento(pedido: PedidoResponse) { this.selecionado.set(pedido); this.formaPagamento = 'PIX'; this.erro.set(''); }
  desconto(pedido: PedidoResponse) { return pedido.delivery ? 0.20 : this.formaPagamento === 'CARTAO' ? 0.04 : 0; }
  liquidoEstimado(pedido: PedidoResponse) { return pedido.total - Math.round(pedido.total * this.desconto(pedido) * 100) / 100; }
  confirmarRecebimento() {
    const pedido = this.selecionado();
    if (!pedido || this.salvando()) return;
    this.salvando.set(true);
    this.erro.set('');
    this.financeiro.confirmarRecebimento(pedido.id, this.formaPagamento).pipe(finalize(() => this.salvando.set(false))).subscribe({
      next: () => { this.selecionado.set(null); this.carregarDados(); },
      error: erro => this.erro.set(erro.error?.message || 'Não foi possível confirmar o pagamento.')
    });
  }

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    forkJoin({ pedidos: this.pedidoService.listar(), financeiro: this.financeiro.resumo() }).subscribe({
      next: ({ pedidos, financeiro }) => { this.itens.set(pedidos); this.recebimentos.set(financeiro.recebimentos); },
      error: () => this.erro.set('Não foi possível carregar os pedidos e seus pagamentos.')
    });
  }

  excluir(id: number) {
    if (!confirm("Deseja realmente excluir este pedido?")) {
      return;
    }

    this.pedidoService.excluir(id).subscribe({
      next: () => {
        alert("Pedido excluído com sucesso");
        this.carregarDados();
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar excluir o pedido:" + erro);
        alert(erro.error?.message || "Não foi possível excluir o pedido");
      },
    });
  }
}
