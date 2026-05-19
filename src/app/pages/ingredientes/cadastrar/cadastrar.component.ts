import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IngredienteCadastroRequest } from '../../../models/ingrediente.model';
import { IngredienteService } from '../../../service/ingrediente.service';

@Component({
  selector: 'app-ingrediente-cadastrar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastrar.html',
})
export class IngredienteCadastrarComponent {
  form = signal<IngredienteCadastroRequest>({
    nome: "",
    quantidade: 0,
    unidade: "",
    estoqueMinimo: 0,
    validade: "",
    fornecedorId: 0,
    preco: 0,
  });

  constructor(
    private ingredienteService: IngredienteService,
    private router: Router
  ) {}

  atualizarCampo(campo: keyof IngredienteCadastroRequest, valor: any) {
    this.form.update((formAtual) => ({
      ...formAtual,
      [campo]: valor,
    }));
  }

  atualizarNumero(campo: "quantidade" | "estoqueMinimo" | "fornecedorId" | "preco", valor: string) {
    this.form.update((formAtual) => ({
      ...formAtual,
      [campo]: Number(valor),
    }));
  }

  cadastrar() {
    if (!this.formularioValido()) {
      return;
    }

    this.ingredienteService.cadastrar(this.form()).subscribe({
      next: () => {
        alert("Ingrediente cadastrado com sucesso");
        this.router.navigate(["/ingredientes"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar cadastrar o ingrediente:" + erro);
        alert("Não foi possível cadastrar o ingrediente");
      },
    });
  }

  private formularioValido(): boolean {
    const { nome, quantidade, unidade, fornecedorId, preco } = this.form();

    return Boolean(nome.trim() && quantidade > 0 && unidade.trim() && fornecedorId > 0 && preco > 0);
  }
}
