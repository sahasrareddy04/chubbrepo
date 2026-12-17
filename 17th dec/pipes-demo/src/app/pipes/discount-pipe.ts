import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
  standalone: true,
})
export class DiscountPipe implements PipeTransform {
  transform(price: unknown, discountPercent: number = 10): number {
    if (typeof price !== 'number' || Number.isNaN(price) || !Number.isFinite(price)) {
      return 0;
    }

    const safeDiscount =
      typeof discountPercent === 'number' && !Number.isNaN(discountPercent)
        ? discountPercent
        : 10;

    return price - (price * safeDiscount) / 100;
  }
}