import { Component, input, output } from '@angular/core';

export interface Marks {
  math: number;
  science: number;
  english: number;
}

@Component({
  selector: 'app-student',
  standalone: true,
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {
  marks = input.required<Marks>();

  markChange = output<Marks>();
  resetMarks = output<void>();

  updateSubject(subject: keyof Marks, delta: number): void {
    const current = this.marks();
    const nextValue = Math.min(100, Math.max(0, current[subject] + delta));

    this.markChange.emit({
      ...current,
      [subject]: nextValue,
    });
  }

  onReset(): void {
    this.resetMarks.emit();
  }
}