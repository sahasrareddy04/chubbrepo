import { Component, signal } from '@angular/core';
import { Users } from './users/users';
import {PostManagement} from './post-management/post-management';
import {UserSearch} from './user-search/user-search';
@Component({
  selector: 'app-root',
  imports: [Users, PostManagement, UserSearch],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('http-demo');
}
