import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClienteEditarRequest } from '../../../models/cliente.model';
import { ClienteService } from '../../../service/cliente.service';
import { maskPhone } from '../../../shared/input-masks';

@Component({
  selector: 'app-cliente-editar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './editar.html',
})
export class ClienteEditarComponent implements OnInit {
  id: number | undefined = undefined;

  form = signal<ClienteEditarRequest>({
    nome: "",
    email: "",
    telefone: "",
    dataNascimento: "",
  });

  constructor(
    private clienteService: ClienteService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {
    this.id = parseInt(this.activatedRoute.snapshot.paramMap.get("id")!);
  }

  ngOnInit() {
    this.carregarDados();
  }

  atualizarCampo(campo: keyof ClienteEditarRequest, valor: any) {
    const formattedValue = campo === 'telefone' ? maskPhone(String(valor)) : valor;
    this.form.update((formAtual) => ({
      ...formAtual,
      [campo]: formattedValue,
    }));
  }

  carregarDados() {
    this.clienteService.obterPorId(this.id!).subscribe({
      next: (dado) => {
        this.form.update((formAtual) => ({
          ...formAtual,
          nome: dado.nome,
          email: dado.email,
          telefone: maskPhone(dado.telefone),
          dataNascimento: dado.dataNascimento,
        }));
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao carregar o cliente:" + erro);
        alert("Não foi possível carregar o cliente");
      },
    });
  }

  editar() {
    this.clienteService.editar(this.id!, this.form()).subscribe({
      next: () => {
        alert("Cliente alterado com sucesso");
        this.router.navigate(["/clientes"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar editar o cliente:" + erro);
        alert("Não foi possível alterar o cliente");
      },
    });
  }
}
