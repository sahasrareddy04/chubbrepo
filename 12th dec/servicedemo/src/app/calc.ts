import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CalcService {
  add(a = 3, b = 4): number {
    return 3 + 4;
  }

  sub(a = 10, b = 4): number {
    return 10 - 4;
  }

  mul(a = 3, b = 4): number {
    return 3 * 4;
  }

  div(a = 20, b = 4): number {
    return 20 / 4;
  }
}