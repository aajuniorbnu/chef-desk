import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FuncionarioCadastroRequest } from '../../../models/funcionario.model';
import { FuncionarioService } from '../../../service/funcionario.service';

@Component({
  selector: 'app-funcionario-cadastrar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastrar.html',
})
export class FuncionarioCadastrarComponent {
  form = signal<FuncionarioCadastroRequest>({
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
    private router: Router
  ) {}

  atualizarCampo(campo: keyof FuncionarioCadastroRequest, valor: any) {
    this.form.update((formAtual) => ({
      ...formAtual,
      [campo]: valor,
    }));
  }

  cadastrar() {
    if (!this.formularioValido()) {
      return;
    }

    this.funcionarioService.cadastrar(this.form()).subscribe({
      next: () => {
        alert("Funcionario cadastrado com sucesso");
        this.router.navigate(["/funcionarios"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar cadastrar o funcionario:" + erro);
        alert("Nao foi possível cadastrar o funcionario");
      },
    });
  }

  private formularioValido(): boolean {
    const { nome, cpf, email, cargo, turno, salario, dataAdmissao, status } = this.form();

    return Boolean(
      nome.trim() &&
        cpf.trim() &&
        email.trim() &&
        cargo.trim() &&
        turno.trim() &&
        salario > 0 &&
        dataAdmissao &&
        status
    );
  }
}
