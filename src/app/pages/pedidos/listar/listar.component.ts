import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PedidoResponse } from '../../../models/pedido.model';
import { PedidoService } from '../../../service/pedido.service';

@Component({
  selector: 'app-pedido-listar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './listar.html',
})
export class PedidoListarComponent implements OnInit {
  itens = signal<PedidoResponse[]>([]);

  constructor(private pedidoService: PedidoService) {}

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    this.pedidoService.listar().subscribe({
      next: (dados) => {
        this.itens.set(dados);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao listar os pedidos:" + erro);
        alert("Nao foi possível listar os pedidos");
      },
    });
  }

  excluir(id: number) {
    if (!confirm("Deseja realmente excluir este pedido?")) {
      return;
    }

    this.pedidoService.excluir(id).subscribe({
      next: () => {
        alert("Pedido excluido com sucesso");
        this.carregarDados();
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar excluir o pedido:" + erro);
        alert("Nao foi possível excluir o pedido");
      },
    });
  }
}
