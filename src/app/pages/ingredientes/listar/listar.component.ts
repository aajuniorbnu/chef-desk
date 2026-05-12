import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IngredienteResponse } from '../../../models/ingrediente.model';
import { IngredienteService } from '../../../service/ingrediente.service';

@Component({
  selector: 'app-ingrediente-listar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './listar.html',
})
export class IngredienteListarComponent implements OnInit {
  itens = signal<IngredienteResponse[]>([]);

  constructor(private ingredienteService: IngredienteService) {}

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    this.ingredienteService.listar().subscribe({
      next: (dados) => {
        this.itens.set(dados);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao listar os ingredientes:" + erro);
        alert("Nao foi possível listar os ingredientes");
      },
    });
  }

  excluir(id: number) {
    if (!confirm("Deseja realmente excluir este ingrediente?")) {
      return;
    }

    this.ingredienteService.excluir(id).subscribe({
      next: () => {
        alert("Ingrediente excluido com sucesso");
        this.carregarDados();
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar excluir o ingrediente:" + erro);
        alert("Nao foi possível excluir o ingrediente");
      },
    });
  }
}
