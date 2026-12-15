import { Component } from '@angular/core';

interface Student {
  name: string;
  marks: number;
}

interface Product {
  id: number;
  name: string;
  stock: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
})
export class App {
  // Exercise 2: Student Grades
  students: Student[] = [
    { name: 'Rahul', marks: 85 },
    { name: 'Priya', marks: 72 },
    { name: 'David', marks: 45 },
    { name: 'Sneha', marks: 30 },
    { name: 'Arjun', marks: 95 },
  ];

  // Exercise 3: Product Stock Status
  products: Product[] = [
    { id: 101, name: 'Laptop', stock: 10 },
    { id: 102, name: 'Mouse', stock: 0 },
    { id: 103, name: 'Keyboard', stock: 3 },
    { id: 104, name: 'Monitor', stock: 15 },
  ];

  purchaseProduct(product: Product): void {
    if (product.stock > 0) {
      product.stock -= 1;
    }
  }

  // Exercise 4: Day of the Week
  day: number = 1;
  days: number[] = [1, 2, 3, 4, 5, 6, 7];

  setDay(value: number): void {
    this.day = value;
  }

  // Exercise 5: City Management
  cities: string[] = ['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];
  showList: boolean = true;

  deleteCity(index: number): void {
    this.cities.splice(index, 1);
  }

  clearAll(): void {
    this.cities = [];
  }

  toggleVisibility(): void {
    this.showList = !this.showList;
  }
}