import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PratoEditarRequest } from '../../../models/prato.model';
import { ativoParaStatus } from '../../../models/status-ativo.model';
import { PratoService } from '../../../service/prato.service';

@Component({
  selector: 'app-prato-editar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './editar.html',
})
export class PratoEditarComponent implements OnInit {
  id: number | undefined = undefined;

  form = signal<PratoEditarRequest>({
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
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {
    this.id = parseInt(this.activatedRoute.snapshot.paramMap.get("id")!);
  }

  ngOnInit() {
    this.carregarDados();
  }

  atualizarCampo(campo: keyof PratoEditarRequest, valor: any) {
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

  carregarDados() {
    this.pratoService.obterPorId(this.id!).subscribe({
      next: (dado) => {
        this.form.update((formAtual) => ({
          ...formAtual,
          nome: dado.nome,
          descricao: dado.descricao,
          categoria: dado.categoria,
          preco: dado.preco,
          tempoPreparo: dado.tempoPreparo,
          imagemUrl: dado.imagemUrl ?? "",
          ingredientesIds: dado.ingredientesIds,
          status: ativoParaStatus(dado.ativo),
        }));
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao carregar o prato:" + erro);
        alert("Nao foi possível carregar o prato");
      },
    });
  }

  editar() {
    this.pratoService.editar(this.id!, this.form()).subscribe({
      next: () => {
        alert("Prato alterado com sucesso");
        this.router.navigate(["/pratos"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar editar o prato:" + erro);
        alert("Nao foi possível alterar o prato");
      },
    });
  }
}
