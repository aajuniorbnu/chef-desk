import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PratoCadastroRequest } from '../../../models/prato.model';
import { PratoService } from '../../../service/prato.service';

@Component({
  selector: 'app-prato-cadastrar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastrar.html',
})
export class PratoCadastrarComponent {
  form = signal<PratoCadastroRequest>({
    nome: "",
    descricao: "",
    categoria: "",
    preco: 0,
    tempoPreparo: 0,
    imagemUrl: "",
    ingredientesIds: [],
    status: "ATIVO",
  });

  constructor(
    private pratoService: PratoService,
    private router: Router
  ) {}

  atualizarCampo(campo: keyof PratoCadastroRequest, valor: any) {
    this.form.update((formAtual) => ({
      ...formAtual,
      [campo]: valor,
    }));
  }

  atualizarNumero(campo: "preco" | "tempoPreparo", valor: string) {
    this.form.update((formAtual) => ({
      ...formAtual,
      [campo]: Number(valor),
    }));
  }

  atualizarIngredientesIds(valor: string) {
    const ingredientesIds = valor
      .split(",")
      .map((id) => Number(id.trim()))
      .filter((id) => !Number.isNaN(id) && id > 0);

    this.form.update((formAtual) => ({
      ...formAtual,
      ingredientesIds,
    }));
  }

  cadastrar() {
    if (!this.formularioValido()) {
      return;
    }

    this.pratoService.cadastrar(this.form()).subscribe({
      next: () => {
        alert("Prato cadastrado com sucesso");
        this.router.navigate(["/pratos"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar cadastrar o prato:" + erro);
        alert("Nao foi possível cadastrar o prato");
      },
    });
  }

  private formularioValido(): boolean {
    const { nome, descricao, categoria, preco, tempoPreparo, status } = this.form();

    return Boolean(
      nome.trim() &&
        descricao.trim() &&
        categoria.trim() &&
        preco > 0 &&
        tempoPreparo > 0 &&
        status
    );
  }
}
