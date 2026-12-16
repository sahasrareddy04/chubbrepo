import { Component, signal } from '@angular/core';
import { Users } from './users/users';
import {PostManagement} from './post-management/post-management';
@Component({
  selector: 'app-root',
  imports: [Users, PostManagement],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('http-demo');
}
