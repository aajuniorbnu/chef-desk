import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PedidoCadastroRequest } from '../../../models/pedido.model';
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
    status: "",
    itens: [],
    total: 0,
    observacao: "",
  });

  constructor(
    private pedidoService: PedidoService,
    private router: Router
  ) {}

  atualizarCampo(campo: keyof PedidoCadastroRequest, valor: any) {
    this.form.update((formAtual) => ({
      ...formAtual,
      [campo]: valor,
    }));
  }

  cadastrar() {
    if (!this.formularioValido()) {
      return;
    }

    this.pedidoService.cadastrar(this.form()).subscribe({
      next: () => {
        alert("Pedido cadastrado com sucesso");
        this.router.navigate(["/pedidos"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar cadastrar o pedido:" + erro);
        alert("Nao foi possível cadastrar o pedido");
      },
    });
  }

  private formularioValido(): boolean {
    const { clienteId, funcionarioId, status, itens, total } = this.form();

    return Boolean(clienteId > 0 && funcionarioId > 0 && status.trim() && itens.length > 0 && total > 0);
  }
}
