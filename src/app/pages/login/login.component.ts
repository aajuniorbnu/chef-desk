import { HttpErrorResponse } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
})
export class LoginComponent {
  email = '';
  senha = '';
  carregando = signal(false);
  erro = signal('');
  mostrarSenha = signal(false);
  modalRecuperacaoAberto = signal(false);
  recuperando = signal(false);
  erroRecuperacao = signal('');
  sucessoRecuperacao = signal('');
  emailRecuperacao = '';
  chaveRecuperacao = '';
  novaSenha = '';
  confirmarSenha = '';

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {}

  entrar(): void {
    if (!this.email.trim() || this.senha.length < 8 || this.carregando()) return;
    this.carregando.set(true);
    this.erro.set('');
    this.auth.login({ email: this.email.trim(), senha: this.senha })
      .pipe(finalize(() => this.carregando.set(false)))
      .subscribe({
        next: () => {
          const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
          void this.router.navigateByUrl(returnUrl?.startsWith('/') ? returnUrl : '/');
        },
        error: (error: HttpErrorResponse) => {
          this.erro.set(error.status === 0
            ? 'API indisponível. Confirme se o backend está em execução.'
            : 'Email ou senha inválidos, ou acesso temporariamente bloqueado.');
        },
      });
  }

  alternarSenha(): void {
    this.mostrarSenha.update((value) => !value);
  }

  abrirRecuperacao(): void {
    this.emailRecuperacao = this.email.trim();
    this.erroRecuperacao.set('');
    this.sucessoRecuperacao.set('');
    this.modalRecuperacaoAberto.set(true);
  }

  fecharRecuperacao(): void {
    if (this.recuperando()) return;
    this.modalRecuperacaoAberto.set(false);
  }

  recuperarSenha(): void {
    if (this.recuperando()) return;
    if (this.novaSenha !== this.confirmarSenha) {
      this.erroRecuperacao.set('As senhas não coincidem.');
      return;
    }
    this.recuperando.set(true);
    this.erroRecuperacao.set('');
    this.sucessoRecuperacao.set('');
    this.auth.recoverPassword({
      email: this.emailRecuperacao.trim(),
      chaveRecuperacao: this.chaveRecuperacao,
      novaSenha: this.novaSenha,
    }).pipe(finalize(() => this.recuperando.set(false)))
      .subscribe({
        next: (response) => {
          this.sucessoRecuperacao.set(response.mensagem);
          this.email = this.emailRecuperacao.trim();
          this.senha = '';
          this.chaveRecuperacao = '';
          this.novaSenha = '';
          this.confirmarSenha = '';
        },
        error: (error: HttpErrorResponse) => {
          this.erroRecuperacao.set(error.status === 0
            ? 'API indisponível. Inicie o backend e tente novamente.'
            : error.error?.message || 'Não foi possível recuperar a senha.');
        },
      });
  }
}
