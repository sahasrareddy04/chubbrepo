import { Component, signal } from '@angular/core';
import { Marks, Student } from './student/student';
import { EmployeeList } from './student-list/student-list';
import {ProductList} from './product-list/product-list';

const INITIAL_MARKS: Marks = {
  math: 75,
  science: 80,
  english: 85,
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Student, EmployeeList, ProductList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  studentName = 'Arjun Kumar';
  maxMarks = 300;
  marks = signal<Marks>({ ...INITIAL_MARKS });

  get totalMarks(): number {
    const { math, science, english } = this.marks();
    return math + science + english;
  }

  get percentage(): string {
    return ((this.totalMarks / this.maxMarks) * 100).toFixed(2) + '%';
  }

  get isPassed(): boolean {
    const { math, science, english } = this.marks();
    return (this.totalMarks / this.maxMarks) * 100 >= 40 && math >= 35 && science >= 35 && english >= 35;
  }

  handleMarkChange(updated: Marks): void {
    this.marks.set(updated);
  }

  handleResetMarks(): void {
    this.marks.set({ ...INITIAL_MARKS });
  }
}