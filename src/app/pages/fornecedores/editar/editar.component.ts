import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FornecedorEditarRequest } from '../../../models/fornecedor.model';
import { ativoParaStatus } from '../../../models/status-ativo.model';
import { FornecedorService } from '../../../service/fornecedor.service';
import { maskCnpj, maskPhone } from '../../../shared/input-masks';

@Component({
  selector: 'app-fornecedor-editar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './editar.html',
})
export class FornecedorEditarComponent implements OnInit {
  id: number | undefined = undefined;

  form = signal<FornecedorEditarRequest>({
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
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {
    this.id = parseInt(this.activatedRoute.snapshot.paramMap.get("id")!);
  }

  ngOnInit() {
    this.carregarDados();
  }

  atualizarCampo(campo: keyof FornecedorEditarRequest, valor: any) {
    const formattedValue = campo === 'cnpj'
      ? maskCnpj(String(valor))
      : campo === 'telefone' ? maskPhone(String(valor)) : valor;
    this.form.update((formAtual) => ({
      ...formAtual,
      [campo]: formattedValue,
    }));
  }

  carregarDados() {
    this.fornecedorService.obterPorId(this.id!).subscribe({
      next: (dado) => {
        this.form.update((formAtual) => ({
          ...formAtual,
          nome: dado.nome,
          cnpj: maskCnpj(dado.cnpj),
          email: dado.email,
          telefone: maskPhone(dado.telefone),
          cidade: dado.cidade,
          estado: dado.estado,
          categoria: dado.categoria,
          status: ativoParaStatus(dado.ativo),
        }));
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao carregar o fornecedor:" + erro);
        alert("Não foi possível carregar o fornecedor");
      },
    });
  }

  editar() {
    this.fornecedorService.editar(this.id!, this.form()).subscribe({
      next: () => {
        alert("Fornecedor alterado com sucesso");
        this.router.navigate(["/fornecedores"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar editar o fornecedor:" + erro);
        alert("Não foi possível alterar o fornecedor");
      },
    });
  }
}
