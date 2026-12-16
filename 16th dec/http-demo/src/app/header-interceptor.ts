import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
// Replace with your actual auth/token service if needed
// import { AuthService } from '../services/auth.service';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  // const token = inject(AuthService).getToken();
  const token = localStorage.getItem('access_token');

  // Skip adding auth header for public/auth endpoints if needed
  if (req.url.includes('/auth/login')) {
    return next(req);
  }

  let headers = req.headers;

  if (!headers.has('Content-Type') && !(req.body instanceof FormData)) {
    headers = headers.set('Content-Type', 'application/json');
  }

  if (token) {
    headers = headers.set('Authorization', `Bearer ${token}`);
  }

  const clonedReq = req.clone({ headers });
  return next(clonedReq);
};