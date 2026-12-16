import { Component, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, Subscription } from 'rxjs';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shopping-cart.html',
  styleUrl: './shopping-cart.css'
})
export class ShoppingCartComponent implements OnDestroy {
  private cartSubject$ = new Subject<number>();

  cartCount = signal(0);

  sub1Active = signal(false);
  sub1Value = signal<number | null>(null);

  sub2Active = signal(false);
  sub2Value = signal<number | null>(null);

  logs = signal<string[]>([]);

  private sub1: Subscription | null = null;
  private sub2: Subscription | null = null;

  addProduct(): void {
    const next = this.cartCount() + 1;
    this.cartCount.set(next);
    this.cartSubject$.next(next);
  }

  removeProduct(): void {
    if (this.cartCount() <= 0) {
      return;
    }
    const next = this.cartCount() - 1;
    this.cartCount.set(next);
    this.cartSubject$.next(next);
  }

  toggleSub1(): void {
    if (this.sub1Active()) {
      this.sub1?.unsubscribe();
      this.sub1 = null;
      this.sub1Active.set(false);
      this.addLog('Subscriber 1 unsubscribed');
      return;
    }

    this.sub1Active.set(true);
    this.addLog('Subscriber 1 subscribed');
    this.sub1 = this.cartSubject$.subscribe((count) => {
      this.sub1Value.set(count);
      this.addLog(`Subscriber 1 received count: ${count}`);
    });
  }

  toggleSub2(): void {
    if (this.sub2Active()) {
      this.sub2?.unsubscribe();
      this.sub2 = null;
      this.sub2Active.set(false);
      this.addLog('Subscriber 2 unsubscribed');
      return;
    }

    this.sub2Active.set(true);
    this.addLog('Subscriber 2 subscribed');
    this.sub2 = this.cartSubject$.subscribe((count) => {
      this.sub2Value.set(count);
      this.addLog(`Subscriber 2 received count: ${count}`);
    });
  }

  resetDemo(): void {
    this.sub1?.unsubscribe();
    this.sub2?.unsubscribe();
    this.sub1 = null;
    this.sub2 = null;

    this.cartCount.set(0);
    this.sub1Active.set(false);
    this.sub1Value.set(null);
    this.sub2Active.set(false);
    this.sub2Value.set(null);
    this.logs.set([]);
  }

  private addLog(message: string): void {
    this.logs.update((prev) => [...prev, message]);
  }

  ngOnDestroy(): void {
    this.sub1?.unsubscribe();
    this.sub2?.unsubscribe();
    this.cartSubject$.complete();
  }
}