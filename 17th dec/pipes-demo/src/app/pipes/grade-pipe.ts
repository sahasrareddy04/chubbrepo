import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'grade',
  standalone: true,
})
export class GradePipe implements PipeTransform {
  transform(value: unknown): string {
    if (typeof value !== 'number' || Number.isNaN(value) || value < 0 || value > 100) {
      return 'Invalid Score';
    }

    if (value >= 90) {
      return 'Excellent';
    }
    if (value >= 75) {
      return 'Very Good';
    }
    if (value >= 60) {
      return 'Good';
    }
    if (value >= 40) {
      return 'Average';
    }
    return 'Poor';
  }
}