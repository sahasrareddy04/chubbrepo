import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ReactiveEmployee} from './reactive-employee/reactive-employee';
import{EmployeeSkills} from './employee-skills/employee-skills';
import { PurchaseOrder } from './purchase-order/purchase-order';
import { EmployeeWorkExperienceComponent } from './employee-work-experience/employee-work-experience';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveEmployee, EmployeeSkills, PurchaseOrder, EmployeeWorkExperienceComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('reactive-forms');
}
