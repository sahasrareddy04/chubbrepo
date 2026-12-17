import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h2>404 — Page Not Found</h2>
    <p>The URL you entered does not match any route.</p>
    <a routerLink="/home">Go to Home</a>
  `,
})
export class PageNotFound {}