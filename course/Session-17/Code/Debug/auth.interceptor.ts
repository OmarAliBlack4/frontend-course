// Replace auth.interceptor.ts with this file and fix the 2 bugs.
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const token = auth.user()?.token;

  const outgoing = token ? request.clone({ setHeaders: { Authorization: `${token}` } }) : request;

  return next(outgoing).pipe(
    catchError((error: HttpErrorResponse) => {
      // the token is missing or no longer valid
      if (error.status === 404 && !request.url.endsWith('/auth/login')) {
        auth.logout();
        router.navigate(['/login']);
      }
      return throwError(() => error);
    }),
  );
};
