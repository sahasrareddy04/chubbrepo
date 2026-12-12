import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Employee {
  getEmployees() {
        return ['Rahul', 'Priya', 'David', 'Sneha']; // api call -- database
    }
}
