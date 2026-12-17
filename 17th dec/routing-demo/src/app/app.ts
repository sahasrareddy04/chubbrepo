import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav>
      <a routerLink="/home">Home</a> |
      <a routerLink="/policies">Policies</a> |
      <a routerLink="/policy-details/101">Policy 101 Details</a> |
      <a routerLink="/about">About</a>
    </nav>
    <hr />
    <router-outlet />
  `,
})
export class App {}