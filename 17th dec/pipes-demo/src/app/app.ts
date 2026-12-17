import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { GradePipe } from './pipes/grade-pipe';
import { FileSizePipe } from './pipes/file-size-pipe';
import { DiscountPipe } from './pipes/discount-pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CurrencyPipe, GradePipe, FileSizePipe, DiscountPipe],
  template: `
    <h1>Angular Custom Pipe Exercises</h1>
    <hr />

    <h2>1. Employee Grade Pipe</h2>
    <p>85 Marks: {{ 85 | grade }}</p>
    <p>95 Marks: {{ 95 | grade }}</p>
    <p>65 Marks: {{ 65 | grade }}</p>
    <p>45 Marks: {{ 45 | grade }}</p>
    <p>25 Marks: {{ 25 | grade }}</p>
    <p>110 Marks: {{ 110 | grade }}</p>
    <hr />

    <h2>2. File Size Conversion Pipe</h2>
    <p>500 Bytes: {{ 500 | fileSize }}</p>
    <p>1024 Bytes: {{ 1024 | fileSize }}</p>
    <p>2048 Bytes: {{ 2048 | fileSize }}</p>
    <p>1048576 Bytes: {{ 1048576 | fileSize }}</p>
    <p>1073741824 Bytes: {{ 1073741824 | fileSize }}</p>
    <hr />

    <h2>3. Discount Pipe</h2>
    <p>Price: {{ 5000 | discount:20 }}</p>
    <p>Price: {{ 1000 | discount }}</p>
    <p>Price: {{ 2000 | discount:15 }}</p>
    <p>Price: {{ 8000 | discount:25 | currency: 'INR' }}</p>
  `,
})
export class App {}