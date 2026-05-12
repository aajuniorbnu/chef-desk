import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IngredienteEditarRequest } from '../../../models/ingrediente.model';
import { IngredienteService } from '../../../service/ingrediente.service';

@Component({
  selector: 'app-ingrediente-editar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './editar.html',
})
export class IngredienteEditarComponent implements OnInit {
  id: number | undefined = undefined;

  form = signal<IngredienteEditarRequest>({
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
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {
    this.id = parseInt(this.activatedRoute.snapshot.paramMap.get("id")!);
  }

  ngOnInit() {
    this.carregarDados();
  }

  atualizarCampo(campo: keyof IngredienteEditarRequest, valor: any) {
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

  carregarDados() {
    this.ingredienteService.obterPorId(this.id!).subscribe({
      next: (dado) => {
        this.form.update((formAtual) => ({
          ...formAtual,
          nome: dado.nome,
          quantidade: dado.quantidade,
          unidade: dado.unidade,
          estoqueMinimo: dado.estoqueMinimo,
          validade: dado.validade ?? "",
          fornecedorId: dado.fornecedorId,
          preco: dado.preco,
        }));
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao carregar o ingrediente:" + erro);
        alert("Nao foi possível carregar o ingrediente");
      },
    });
  }

  editar() {
    this.ingredienteService.editar(this.id!, this.form()).subscribe({
      next: () => {
        alert("Ingrediente alterado com sucesso");
        this.router.navigate(["/ingredientes"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar editar o ingrediente:" + erro);
        alert("Nao foi possível alterar o ingrediente");
      },
    });
  }
}
