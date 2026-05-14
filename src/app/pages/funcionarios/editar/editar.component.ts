import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FuncionarioEditarRequest } from '../../../models/funcionario.model';
import { ativoParaStatus } from '../../../models/status-ativo.model';
import { FuncionarioService } from '../../../service/funcionario.service';

@Component({
  selector: 'app-funcionario-editar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './editar.html',
})
export class FuncionarioEditarComponent implements OnInit {
  id: number | undefined = undefined;

  form = signal<FuncionarioEditarRequest>({
    nome: "",
    cpf: "",
    email: "",
    cargo: "",
    turno: "",
    salario: 0,
    dataAdmissao: "",
    status: "ATIVO",
  });

  constructor(
    private funcionarioService: FuncionarioService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {
    this.id = parseInt(this.activatedRoute.snapshot.paramMap.get("id")!);
  }

  ngOnInit() {
    this.carregarDados();
  }

  atualizarCampo(campo: keyof FuncionarioEditarRequest, valor: any) {
    this.form.update((formAtual) => ({
      ...formAtual,
      [campo]: valor,
    }));
  }

  carregarDados() {
    this.funcionarioService.obterPorId(this.id!).subscribe({
      next: (dado) => {
        this.form.update((formAtual) => ({
          ...formAtual,
          nome: dado.nome,
          cpf: dado.cpf,
          email: dado.email,
          cargo: dado.cargo,
          turno: dado.turno,
          salario: dado.salario,
          dataAdmissao: dado.dataAdmissao,
          status: ativoParaStatus(dado.ativo),
        }));
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao carregar o funcionario:" + erro);
        alert("Nao foi possível carregar o funcionario");
      },
    });
  }

  editar() {
    this.funcionarioService.editar(this.id!, this.form()).subscribe({
      next: () => {
        alert("Funcionario alterado com sucesso");
        this.router.navigate(["/funcionarios"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar editar o funcionario:" + erro);
        alert("Nao foi possível alterar o funcionario");
      },
    });
  }
}
