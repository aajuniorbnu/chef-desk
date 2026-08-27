import { Component, OnInit, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PedidoResponse } from '../../models/pedido.model';
import { PedidoService } from '../../service/pedido.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
})
export class DashboardComponent implements OnInit {
  pedidos = signal<PedidoResponse[]>([]);
  carregando = signal(true);
  erro = signal('');

  readonly atalhos = [
    { titulo: 'Cadastrar prato', rota: '/pratos/cadastrar', descricao: 'Atualize o cardápio do dia' },
    { titulo: 'Novo pedido', rota: '/pedidos/cadastrar', descricao: 'Registre o consumo por mesa' },
    { titulo: 'Novo cliente', rota: '/clientes/cadastrar', descricao: 'Cadastre um novo cliente' },
  ];

  pedidosHoje = computed(() => this.pedidos().filter((pedido) => this.ehHoje(pedido.createdAt)));

  indicadores = computed(() => {
    const pedidos = this.pedidosHoje();
    const pedidosValidos = pedidos.filter((pedido) => pedido.status !== 'CANCELADO');
    const faturamento = pedidosValidos.reduce((total, pedido) => total + Number(pedido.total), 0);
    const mesasAtivas = new Set(
      pedidos
        .filter((pedido) => !['FINALIZADO', 'CANCELADO'].includes(pedido.status) && pedido.mesa != null)
        .map((pedido) => pedido.mesa)
    ).size;
    const ticketMedio = pedidosValidos.length ? faturamento / pedidosValidos.length : 0;

    return [
      { titulo: 'Pedidos hoje', valor: String(pedidos.length), detalhe: 'Dados cadastrados no sistema' },
      { titulo: 'Faturamento hoje', valor: this.formatarMoeda(faturamento), detalhe: 'Desconsidera pedidos cancelados' },
      { titulo: 'Mesas ativas', valor: String(mesasAtivas), detalhe: 'Com pedidos em andamento' },
      { titulo: 'Ticket médio', valor: this.formatarMoeda(ticketMedio), detalhe: 'Média dos pedidos de hoje' },
    ];
  });

  vendasSemana = computed(() => {
    const hoje = new Date();
    const dias = Array.from({ length: 7 }, (_, indice) => {
      const data = new Date(hoje);
      data.setHours(0, 0, 0, 0);
      data.setDate(hoje.getDate() - (6 - indice));
      const total = this.pedidos()
        .filter((pedido) => pedido.status !== 'CANCELADO' && this.mesmoDia(pedido.createdAt, data))
        .reduce((soma, pedido) => soma + Number(pedido.total), 0);

      return {
        chave: data.toISOString(),
        dia: new Intl.DateTimeFormat('pt-BR', { weekday: 'short' }).format(data).replace('.', ''),
        valor: total,
        altura: '0%',
      };
    });
    const maiorValor = Math.max(...dias.map((dia) => dia.valor), 0);

    return dias.map((dia) => ({
      ...dia,
      altura: maiorValor > 0 ? `${Math.max((dia.valor / maiorValor) * 100, 4)}%` : '0%',
    }));
  });

  pratosMaisVendidos = computed(() => {
    const quantidades = new Map<string, number>();

    this.pedidos()
      .filter((pedido) => pedido.status !== 'CANCELADO')
      .flatMap((pedido) => pedido.itens)
      .forEach((item) => {
        quantidades.set(item.nomePrato, (quantidades.get(item.nomePrato) ?? 0) + item.quantidade);
      });

    return [...quantidades.entries()]
      .map(([nome, quantidade]) => ({ nome, quantidade }))
      .sort((a, b) => b.quantidade - a.quantidade)
      .slice(0, 5);
  });

  filaCozinha = computed(() =>
    this.pedidos()
      .filter((pedido) => !['FINALIZADO', 'CANCELADO'].includes(pedido.status))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)
  );

  constructor(private readonly pedidoService: PedidoService) {}

  ngOnInit(): void {
    this.pedidoService.listar().subscribe({
      next: (pedidos) => {
        this.pedidos.set(pedidos);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Não foi possível carregar os dados do painel.');
        this.carregando.set(false);
      },
    });
  }

  formatarMoeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
  }

  formatarStatus(status: string): string {
    return status.replaceAll('_', ' ').toLocaleLowerCase('pt-BR');
  }

  private ehHoje(data: string): boolean {
    return this.mesmoDia(data, new Date());
  }

  private mesmoDia(dataPedido: string, dataComparacao: Date): boolean {
    const data = new Date(dataPedido);
    return data.getFullYear() === dataComparacao.getFullYear()
      && data.getMonth() === dataComparacao.getMonth()
      && data.getDate() === dataComparacao.getDate();
  }
}
