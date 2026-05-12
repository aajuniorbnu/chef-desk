import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PedidoEditarRequest } from '../../../models/pedido.model';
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
    status: "",
    itens: [],
    total: 0,
    observacao: "",
  });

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

  atualizarCampo(campo: keyof PedidoEditarRequest, valor: any) {
    this.form.update((formAtual) => ({
      ...formAtual,
      [campo]: valor,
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
        alert("Nao foi possível carregar o pedido");
      },
    });
  }

  editar() {
    this.pedidoService.editar(this.id!, this.form()).subscribe({
      next: () => {
        alert("Pedido alterado com sucesso");
        this.router.navigate(["/pedidos"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar editar o pedido:" + erro);
        alert("Nao foi possível alterar o pedido");
      },
    });
  }
}
