import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';

export interface Session {
  token: string;
  name: string;
  role: 'admin' | 'cashier';
}

const KEY = 'supermarket-session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly session = signal<Session | null>(JSON.parse(sessionStorage.getItem(KEY) ?? 'null'));

  readonly user = this.session.asReadonly();
  readonly isAdmin = computed(() => this.session()?.role === 'admin');

  login(email: string, password: string) {
    return this.http.post<Session>('/api/auth/login', { email, password }).pipe(
      tap((session) => {
        sessionStorage.setItem(KEY, JSON.stringify(session));
        this.session.set(session);
      }),
    );
  }

  logout() {
    sessionStorage.removeItem(KEY);
    this.session.set(null);
  }
}
