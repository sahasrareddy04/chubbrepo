import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ReactiveEmployee} from './reactive-employee/reactive-employee';
import{EmployeeSkills} from './employee-skills/employee-skills';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveEmployee, EmployeeSkills],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('reactive-forms');
}
