import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import {
  LoginRequest,
  LoginResponse,
  PasswordRecoveryRequest,
  PasswordRecoveryResponse,
  RegisterRequest,
  RegisterResponse,
} from './auth.model';

const SESSION_KEY = 'chefdesk.auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly session = signal<LoginResponse | null>(this.readSession());

  readonly isAuthenticated = computed(() => {
    const current = this.session();
    return current !== null && new Date(current.expiresAt).getTime() > Date.now();
  });
  readonly userName = computed(() => this.session()?.nome ?? '');
  readonly role = computed(() => this.session()?.role ?? null);

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router
  ) {}

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('/api/v1/auth/login', request).pipe(
      tap((response) => {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(response));
        this.session.set(response);
      })
    );
  }

  recoverPassword(request: PasswordRecoveryRequest): Observable<PasswordRecoveryResponse> {
    return this.http.post<PasswordRecoveryResponse>('/api/v1/auth/password-recovery', request);
  }

  register(request: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>('/api/v1/auth/register', request);
  }

  token(): string | null {
    if (!this.isAuthenticated()) {
      this.clearSession();
      return null;
    }
    return this.session()?.accessToken ?? null;
  }

  logout(redirect = true): void {
    this.clearSession();
    if (redirect) {
      void this.router.navigate(['/login']);
    }
  }

  private clearSession(): void {
    sessionStorage.removeItem(SESSION_KEY);
    this.session.set(null);
  }

  private readSession(): LoginResponse | null {
    const value = sessionStorage.getItem(SESSION_KEY);
    if (!value) return null;
    try {
      const parsed = JSON.parse(value) as LoginResponse;
      if (!parsed.accessToken || new Date(parsed.expiresAt).getTime() <= Date.now()) {
        sessionStorage.removeItem(SESSION_KEY);
        return null;
      }
      return parsed;
    } catch {
      sessionStorage.removeItem(SESSION_KEY);
      return null;
    }
  }
}
