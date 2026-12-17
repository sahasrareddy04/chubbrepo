import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-policies',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h2>Available Insurance Policies</h2>
    <ul>
      <li>
        Health Shield Plus — <a routerLink="/policy-details/101">View Details</a>
      </li>
      <li>
        Term Life Secure — <a routerLink="/policy-details/102">View Details</a>
      </li>
      <li>
        Auto Guard Comprehensive — <a routerLink="/policy-details/103">View Details</a>
      </li>
    </ul>
  `,
})
export class Policies {}