import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FornecedorResponse } from '../../../models/fornecedor.model';
import { FornecedorService } from '../../../service/fornecedor.service';

@Component({
  selector: 'app-fornecedor-listar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './listar.html',
})
export class FornecedorListarComponent implements OnInit {
  itens = signal<FornecedorResponse[]>([]);

  constructor(private fornecedorService: FornecedorService) {}

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    this.fornecedorService.listar().subscribe({
      next: (dados) => {
        this.itens.set(dados);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao listar os fornecedores:" + erro);
        alert("Nao foi possível listar os fornecedores");
      },
    });
  }

  excluir(id: number) {
    if (!confirm("Deseja realmente excluir este fornecedor?")) {
      return;
    }

    this.fornecedorService.excluir(id).subscribe({
      next: () => {
        alert("Fornecedor excluido com sucesso");
        this.carregarDados();
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar excluir o fornecedor:" + erro);
        alert("Nao foi possível excluir o fornecedor");
      },
    });
  }
}
