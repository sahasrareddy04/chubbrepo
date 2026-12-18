import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  currentUser: any = null;

  login(username: string, password: string) {
    return this.http.post<any>('https://dummyjson.com/auth/login', {
      username,
      password,
    }).pipe(
      tap(res => {
        this.currentUser = res;
        localStorage.setItem('user', JSON.stringify(res));
      })
    );
  }

  isLoggedIn(): boolean {
    if (!this.currentUser) {
      const saved = localStorage.getItem('user');
      if (saved) this.currentUser = JSON.parse(saved);
    }
    return !!this.currentUser;
  }

  getUser() {
    this.isLoggedIn();
    return this.currentUser;
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('user');
  }
}