import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize, switchMap } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
})
export class LoginComponent implements OnInit, OnDestroy {
  readonly imagens = [
    { src: 'assets/login-chefdesk.jpg', alt: 'Mesa de restaurante com prato preparado' },
    { src: 'assets/login-ingredientes.svg', alt: 'Ilustração de ingredientes frescos' },
    { src: 'assets/login-pratos.svg', alt: 'Ilustração de um prato servido' },
  ];
  imagemAtual = signal(0);
  pausado = signal(false);
  private intervalo?: ReturnType<typeof setInterval>;
  ngOnInit() {
    this.pausado.set(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    this.intervalo = setInterval(() => {
      if (!this.pausado() && !document.hidden) this.imagemAtual.update(i => (i + 1) % this.imagens.length);
    }, 6000);
  }
  ngOnDestroy() { if (this.intervalo) clearInterval(this.intervalo); }
  selecionarImagem(index: number) { this.imagemAtual.set(index); this.pausado.set(true); }

  email = '';
  senha = '';
  carregando = signal(false);
  erro = signal('');
  aviso = signal('');
  mostrarSenha = signal(false);
  modalRecuperacaoAberto = signal(false);
  recuperando = signal(false);
  erroRecuperacao = signal('');
  sucessoRecuperacao = signal('');
  emailRecuperacao = '';
  chaveRecuperacao = '';
  novaSenha = '';
  confirmarSenha = '';
  modalCadastroAberto = signal(false);
  cadastrando = signal(false);
  erroCadastro = signal('');
  nomeCadastro = '';
  emailCadastro = '';
  senhaCadastro = '';
  confirmarSenhaCadastro = '';
  chaveCadastro = '';

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {}

  entrar(): void {
    if (this.carregando()) return;
    const email = this.email.trim();
    const senha = this.senha.trim();
    if (!email) {
      this.erro.set('Informe o e-mail para entrar.');
      return;
    }
    if (senha.length < 8) {
      this.erro.set('Informe uma senha com pelo menos 8 caracteres.');
      return;
    }
    this.carregando.set(true);
    this.erro.set('');
    this.aviso.set('');
    this.auth.login({ email, senha })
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

  abrirCadastro(): void {
    this.erroCadastro.set('');
    this.modalCadastroAberto.set(true);
  }

  fecharCadastro(): void {
    if (this.cadastrando()) return;
    this.modalCadastroAberto.set(false);
  }

  cadastrarUsuario(): void {
    if (this.cadastrando()) return;
    const nome = this.nomeCadastro.trim();
    const email = this.emailCadastro.trim();
    const senha = this.senhaCadastro.trim();
    if (!nome || !email) {
      this.erroCadastro.set('Informe o nome e o e-mail.');
      return;
    }
    if (senha !== this.confirmarSenhaCadastro.trim()) {
      this.erroCadastro.set('As senhas não coincidem.');
      return;
    }

    this.cadastrando.set(true);
    this.erroCadastro.set('');
    this.auth.register({ nome, email, senha, chaveCadastro: this.chaveCadastro.trim() })
      .pipe(switchMap(() => this.auth.login({ email, senha })))
      .pipe(finalize(() => this.cadastrando.set(false)))
      .subscribe({
        next: () => {
          this.modalCadastroAberto.set(false);
          this.nomeCadastro = '';
          this.emailCadastro = '';
          this.senhaCadastro = '';
          this.confirmarSenhaCadastro = '';
          this.chaveCadastro = '';
          void this.router.navigateByUrl('/');
        },
        error: (error: HttpErrorResponse) => {
          this.erroCadastro.set(error.error?.message || 'Não foi possível criar o usuário.');
        },
      });
  }
}
