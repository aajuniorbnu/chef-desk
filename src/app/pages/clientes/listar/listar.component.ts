import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClienteResponse } from '../../../models/cliente.model';
import { ClienteService } from '../../../service/cliente.service';

@Component({
  selector: 'app-cliente-listar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './listar.html',
})
export class ClienteListarComponent implements OnInit {
  itens = signal<ClienteResponse[]>([]);

  constructor(private clienteService: ClienteService) {}

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    this.clienteService.listar().subscribe({
      next: (dados) => {
        this.itens.set(dados);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao listar os clientes:" + erro);
        alert("Nao foi possível listar os clientes");
      },
    });
  }

  excluir(id: number) {
    if (!confirm("Deseja realmente excluir este cliente?")) {
      return;
    }

    this.clienteService.excluir(id).subscribe({
      next: () => {
        alert("Cliente excluido com sucesso");
        this.carregarDados();
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar excluir o cliente:" + erro);
        alert("Nao foi possível excluir o cliente");
      },
    });
  }
}
