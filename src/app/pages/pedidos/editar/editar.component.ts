import { Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ItemPedidoRequest, PedidoEditarRequest } from '../../../models/pedido.model';
import { PedidoService } from '../../../service/pedido.service';

@Component({
  selector: 'app-pedido-editar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './editar.html',
})
export class PedidoEditarComponent implements OnInit {
  id: number | undefined = undefined;

  form = signal<PedidoEditarRequest>({
    clienteId: 0,
    funcionarioId: 0,
    mesa: 0,
    delivery: false,
    status: "",
    itens: [],
    total: 0,
    observacao: "",
  });

  totalPedido = computed(() =>
    this.form().itens.reduce(
      (total, item) => total + item.quantidade * item.precoUnitario,
      0
    )
  );

  constructor(
    private pedidoService: PedidoService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {
    this.id = parseInt(this.activatedRoute.snapshot.paramMap.get("id")!);
  }

  ngOnInit() {
    this.carregarDados();
  }

  atualizarCampo<K extends keyof PedidoEditarRequest>(campo: K, valor: PedidoEditarRequest[K]) {
    this.form.update((formAtual) => ({
      ...formAtual,
      [campo]: valor,
    }));
  }

  atualizarNumero(campo: 'clienteId' | 'funcionarioId' | 'mesa', valor: string | number) {
    this.atualizarCampo(campo, Number(valor));
  }

  adicionarItem() {
    this.form.update((formAtual) => ({
      ...formAtual,
      itens: [
        ...formAtual.itens,
        { pratoId: 0, quantidade: 1, precoUnitario: 0 },
      ],
    }));
  }

  atualizarItem<K extends keyof ItemPedidoRequest>(
    index: number,
    campo: K,
    valor: ItemPedidoRequest[K]
  ) {
    this.form.update((formAtual) => ({
      ...formAtual,
      itens: formAtual.itens.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [campo]: Number(valor) } : item
      ),
    }));
  }

  removerItem(index: number) {
    this.form.update((formAtual) => ({
      ...formAtual,
      itens: formAtual.itens.filter((_, itemIndex) => itemIndex !== index),
    }));
  }

  carregarDados() {
    this.pedidoService.obterPorId(this.id!).subscribe({
      next: (dado) => {
        this.form.update((formAtual) => ({
          ...formAtual,
          clienteId: dado.clienteId,
          funcionarioId: dado.funcionarioId,
          mesa: dado.mesa ?? 0,
          status: dado.status,
          delivery: dado.delivery ?? false,
          itens: dado.itens.map((item) => ({
            pratoId: item.pratoId,
            quantidade: item.quantidade,
            precoUnitario: item.precoUnitario,
          })),
          total: dado.total,
          observacao: dado.observacao ?? "",
        }));
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao carregar o pedido:" + erro);
        alert("Não foi possível carregar o pedido");
      },
    });
  }

  editar() {
    if (!this.formularioValido()) {
      alert('Preencha os dados do pedido e adicione ao menos um item válido');
      return;
    }

    this.pedidoService.editar(this.id!, {
      ...this.form(),
      total: this.totalPedido(),
    }).subscribe({
      next: () => {
        alert("Pedido alterado com sucesso");
        this.router.navigate(["/pedidos"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar editar o pedido:" + erro);
        alert("Não foi possível alterar o pedido");
      },
    });
  }

  private formularioValido(): boolean {
    const { clienteId, funcionarioId, status, itens } = this.form();

    return Boolean(
      clienteId > 0 &&
        funcionarioId > 0 &&
        status.trim() &&
        itens.length > 0 &&
        itens.every((item) =>
          item.pratoId > 0 && item.quantidade > 0 && item.precoUnitario >= 0
        ) &&
        this.totalPedido() >= 0
    );
  }
}
