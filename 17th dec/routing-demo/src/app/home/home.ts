import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h2>Welcome</h2>
    <p>Welcome to our insurance portal. Explore available plans to get started.</p>
    <a routerLink="/policies">View Policies</a>
  `,
})
export class Home {}