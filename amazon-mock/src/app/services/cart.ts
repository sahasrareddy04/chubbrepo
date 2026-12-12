import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../models/product';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private itemsSignal = signal<CartItem[]>([]);

  // Public read-only signal for components
  cartItems = this.itemsSignal.asReadonly();

  // Derived totals using computed()
  totalItems = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.quantity, 0)
  );

  totalPrice = computed(() =>
    this.itemsSignal().reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )
  );

  addToCart(product: Product): void {
    this.itemsSignal.update((currentItems) => {
      const existingIndex = currentItems.findIndex(
        (item) => item.product.id === product.id
      );

      if (existingIndex > -1) {
        // Create a new array with updated quantity (immutable update pattern)
        return currentItems.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentItems, { product, quantity: 1 }];
    });
  }

  updateQuantity(productId: number, change: number): void {
    this.itemsSignal.update((currentItems) =>
      currentItems
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  getQuantity(productId: number): number {
  return (
    this.itemsSignal().find((item) => item.product.id === productId)?.quantity ??
    0
  );
}

  removeItem(productId: number): void {
    this.itemsSignal.update((currentItems) =>
      currentItems.filter((item) => item.product.id !== productId)
    );
  }

  clearCart(): void {
    this.itemsSignal.set([]);
  }
}