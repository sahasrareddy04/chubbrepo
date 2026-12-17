import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-policy-details',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h2>Policy Details</h2>
    <p>Viewing information for Policy ID: <strong>{{ policyId }}</strong></p>
    <a routerLink="/policies">Back to Policies</a>
  `,
})
export class PolicyDetails {
  private readonly route = inject(ActivatedRoute);
  readonly policyId = this.route.snapshot.paramMap.get('id') ?? 'N/A';
}