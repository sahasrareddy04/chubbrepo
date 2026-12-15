import { Component, inject } from '@angular/core';
import { CalcService } from '../calc';

@Component({
  selector: 'app-calc',
  imports: [],
  templateUrl: './calc.html',
})
export class CalcComp {
  private calcService = inject(CalcService);
  result: number | null = null;
  operationLabel = '';

  onAdd(): void {
    this.operationLabel = 'Add (3 + 4)';
    this.result = this.calcService.add(3, 4);
  }

  onSub(): void {
    this.operationLabel = 'Sub (10 - 4)';
    this.result = this.calcService.sub(10, 4);
  }

  onMul(): void {
    this.operationLabel = 'Mul (3 * 4)';
    this.result = this.calcService.mul(3, 4);
  }

  onDiv(): void {
    this.operationLabel = 'Div (20 / 4)';
    this.result = this.calcService.div(20, 4);
  }
}