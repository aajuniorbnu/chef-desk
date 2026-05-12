import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PratoResponse } from '../../../models/prato.model';
import { PratoService } from '../../../service/prato.service';

@Component({
  selector: 'app-prato-listar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './listar.html',
})
export class PratoListarComponent implements OnInit {
  itens = signal<PratoResponse[]>([]);

  constructor(private pratoService: PratoService) {}

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    this.pratoService.listar().subscribe({
      next: (dados) => {
        this.itens.set(dados);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao listar os pratos:" + erro);
        alert("Nao foi possível listar os pratos");
      },
    });
  }

  excluir(id: number) {
    if (!confirm("Deseja realmente excluir este prato?")) {
      return;
    }

    this.pratoService.excluir(id).subscribe({
      next: () => {
        alert("Prato excluido com sucesso");
        this.carregarDados();
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar excluir o prato:" + erro);
        alert("Nao foi possível excluir o prato");
      },
    });
  }
}
