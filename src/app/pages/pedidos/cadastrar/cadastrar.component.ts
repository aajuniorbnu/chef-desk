import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ItemPedidoRequest, PedidoCadastroRequest } from '../../../models/pedido.model';
import { PedidoService } from '../../../service/pedido.service';

@Component({
  selector: 'app-pedido-cadastrar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastrar.html',
})
export class PedidoCadastrarComponent {
  form = signal<PedidoCadastroRequest>({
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
    private router: Router
  ) {}

  atualizarCampo<K extends keyof PedidoCadastroRequest>(campo: K, valor: PedidoCadastroRequest[K]) {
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

  cadastrar() {
    if (!this.formularioValido()) {
      alert('Preencha os dados do pedido e adicione ao menos um item válido');
      return;
    }

    this.pedidoService.cadastrar({
      ...this.form(),
      total: this.totalPedido(),
    }).subscribe({
      next: () => {
        alert("Pedido cadastrado com sucesso");
        this.router.navigate(["/pedidos"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar cadastrar o pedido:" + erro);
        alert("Não foi possível cadastrar o pedido");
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
