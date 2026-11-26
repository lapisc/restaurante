import { Injectable, computed, signal } from '@angular/core';
import { CartItem, Product } from '../models/product.model';

const TIP_RATE = 0.1;

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>([]);

  readonly items = this._items.asReadonly();
  readonly count = computed(() => this._items().reduce((n, i) => n + i.quantity, 0));
  readonly subtotal = computed(() => this._items().reduce((s, i) => s + i.product.price * i.quantity, 0));
  readonly tip = computed(() => Math.round(this.subtotal() * TIP_RATE));
  readonly total = computed(() => this.subtotal() + this.tip());

  add(product: Product): void {
    this._items.update((items) => {
      const found = items.find((i) => i.product.id === product.id);
      return found
        ? items.map((i) => (i === found ? { ...i, quantity: i.quantity + 1 } : i))
        : [...items, { product, quantity: 1 }];
    });
  }

  increase(id: number): void {
    this._items.update((items) =>
      items.map((i) => (i.product.id === id ? { ...i, quantity: i.quantity + 1 } : i))
    );
  }

  decrease(id: number): void {
    this._items.update((items) =>
      items
        .map((i) => (i.product.id === id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );
  }

  remove(id: number): void {
    this._items.update((items) => items.filter((i) => i.product.id !== id));
  }

  clear(): void {
    this._items.set([]);
  }
}
