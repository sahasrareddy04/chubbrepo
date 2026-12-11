import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-employee',
  imports: [FormsModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee {
  employeeId = 101;
  employeeName = 'Rahul Sharma';
  designation = 'Software Architect';
  experience = 18;
  salary = 85000;
  department = 'IT';

updateEmployeeDetails(){
  console.log('Employee Details Updated');
}
}

