import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ClienteCadastroRequest } from '../../../models/cliente.model';
import { ClienteService } from '../../../service/cliente.service';
import { maskPhone } from '../../../shared/input-masks';

@Component({
  selector: 'app-cliente-cadastrar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastrar.html',
})
export class ClienteCadastrarComponent {
  form = signal<ClienteCadastroRequest>({
    nome: "",
    email: "",
    telefone: "",
    dataNascimento: "",
  });

  constructor(
    private clienteService: ClienteService,
    private router: Router
  ) {}

  atualizarCampo(campo: keyof ClienteCadastroRequest, valor: any) {
    const formattedValue = campo === 'telefone' ? maskPhone(String(valor)) : valor;
    this.form.update((formAtual) => ({
      ...formAtual,
      [campo]: formattedValue,
    }));
  }

  cadastrar() {
    if (!this.formularioValido()) {
      return;
    }

    this.clienteService.cadastrar(this.form()).subscribe({
      next: () => {
        alert("Cliente cadastrado com sucesso");
        this.router.navigate(["/clientes"]);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar cadastrar o cliente:" + erro);
        alert("Não foi possível cadastrar o cliente");
      },
    });
  }

  private formularioValido(): boolean {
    const { nome, email, telefone, dataNascimento } = this.form();

    return Boolean(nome.trim() && email.trim() && telefone.trim() && dataNascimento);
  }
}
