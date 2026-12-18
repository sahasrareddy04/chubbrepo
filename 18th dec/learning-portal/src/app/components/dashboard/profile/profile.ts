import { Component, inject } from '@angular/core';
import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-profile',
  template: `
    <h3>Profile</h3>
    @if (user) {
      <p>Name: {{ user.firstName }} {{ user.lastName }}</p>
      <p>Username: {{ user.username }}</p>
      <p>Email: {{ user.email }}</p>
    }
  `,
})
export class Profile {
  user = inject(AuthService).getUser();
}