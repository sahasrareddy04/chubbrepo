import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  private cartService = inject(CartService);

  items = this.cartService.cartItems;
  totalItems = this.cartService.totalItems;
  totalPrice = this.cartService.totalPrice;

  showPaymentForm = signal<boolean>(false);
  paymentMethod = signal<string>('UPI (Mock)');
  orderPlaced = signal<boolean>(false);

  increaseQty(productId: number): void {
    this.cartService.updateQuantity(productId, 1);
  }

  decreaseQty(productId: number): void {
    this.cartService.updateQuantity(productId, -1);
  }

  remove(productId: number): void {
    this.cartService.removeItem(productId);
  }

  openMockPayment(): void {
    this.showPaymentForm.set(true);
    this.orderPlaced.set(false);
  }

  completeMockPayment(event: Event): void {
    event.preventDefault();
    this.cartService.clearCart();
    this.showPaymentForm.set(false);
    this.orderPlaced.set(true);
  }
}