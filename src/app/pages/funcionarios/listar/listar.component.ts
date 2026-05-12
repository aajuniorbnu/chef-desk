import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FuncionarioResponse } from '../../../models/funcionario.model';
import { FuncionarioService } from '../../../service/funcionario.service';

@Component({
  selector: 'app-funcionario-listar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './listar.html',
})
export class FuncionarioListarComponent implements OnInit {
  itens = signal<FuncionarioResponse[]>([]);

  constructor(private funcionarioService: FuncionarioService) {}

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    this.funcionarioService.listar().subscribe({
      next: (dados) => {
        this.itens.set(dados);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao listar os funcionarios:" + erro);
        alert("Nao foi possível listar os funcionarios");
      },
    });
  }

  excluir(id: number) {
    if (!confirm("Deseja realmente excluir este funcionario?")) {
      return;
    }

    this.funcionarioService.excluir(id).subscribe({
      next: () => {
        alert("Funcionario excluido com sucesso");
        this.carregarDados();
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar excluir o funcionario:" + erro);
        alert("Nao foi possível excluir o funcionario");
      },
    });
  }
}
