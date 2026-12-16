import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        let message = 'An unexpected error occurred.';

        if (error.status === 0) {
          message = 'Network error: unable to reach the server.';
        } else if (error.status === 401) {
          message = 'Session expired. Please sign in again.';
          router.navigate(['/login']);
        } else if (error.status === 403) {
          message = 'You do not have permission to perform this action.';
        } else if (error.status >= 500) {
          message = 'Server error. Please try again later.';
        } else if (error.error?.message) {
          message = error.error.message;
        }

        console.error(`[HTTP ${error.status}] ${req.method} ${req.url}:`, message, error);
      }

      return throwError(() => error);
    })
  );
};