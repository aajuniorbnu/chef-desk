import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FornecedorCadastroRequest } from '../../../models/fornecedor.model';
import { FornecedorService } from '../../../service/fornecedor.service';
import { maskCnpj, maskPhone } from '../../../shared/input-masks';

@Component({
  selector: 'app-fornecedor-cadastrar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastrar.html',
})
export class FornecedorCadastrarComponent {
  form = signal<FornecedorCadastroRequest>({
    nome: "",
    cnpj: "",
    email: "",
    telefone: "",
    cidade: "",
    estado: "",
    categoria: "",
    status: "ATIVO",
  });

  constructor(
    private fornecedorService: FornecedorService,
    private router: Router
  ) {}

  atualizarCampo(campo: keyof FornecedorCadastroRequest, valor: any) {
    const formattedValue = campo === 'cnpj'
      ? maskCnpj(String(valor))
      : campo === 'telefone' ? maskPhone(String(valor)) : valor;
    this.form.update((formAtual) => ({
      ...formAtual,
      [campo]: formattedValue,
    }));
  }

  cadastrar() {
    if (!this.formularioValido()) {
      return;
    }

    this.fornecedorService.cadastrar(this.form()).subscribe({
      next: () => {
        alert("Fornecedor cadastrado com sucesso");
        this.router.navigate(["/fornecedores"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar cadastrar o fornecedor:" + erro);
        alert("Não foi possível cadastrar o fornecedor");
      },
    });
  }

  private formularioValido(): boolean {
    const { nome, cnpj, email, telefone, cidade, estado, categoria, status } = this.form();

    return Boolean(
      nome.trim() &&
        cnpj.trim() &&
        email.trim() &&
        telefone.trim() &&
        cidade.trim() &&
        estado.trim() &&
        categoria.trim() &&
        status
    );
  }
}
