import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { CartItem, Product } from '../models/product.model';
import { OfflineStorageService } from '../modo_offline/offline-storage.service';

const TIP_RATE = 0.1;

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>([]);
  private readonly offlineStorage = inject(OfflineStorageService);

  readonly items = this._items.asReadonly();
  readonly count = computed(() => this._items().reduce((n, i) => n + i.quantity, 0));
  readonly subtotal = computed(() => this._items().reduce((s, i) => s + i.product.price * i.quantity, 0));
  readonly tip = computed(() => Math.round(this.subtotal() * TIP_RATE));
  readonly total = computed(() => this.subtotal() + this.tip());
  private readonly restored = signal(false);

  constructor() {
    this.restore();

    // Guarda  cada vez que cambie el pedido
    effect(() => {
      const items = this._items();
      if (!this.restored()) return;

      if (items.length) {
        this.offlineStorage.savePendingOrder(items);
      } else {
        this.offlineStorage.clearPendingOrder();
      }
    });
  }

  private async restore(): Promise<void> {
    const saved = await this.offlineStorage.getPendingOrder();
    if (saved.length) this._items.set(saved);
    this.restored.set(true);
  }

  add(product: Product): void {
    this._items.update((items) => {
      const found = items.find((i) => i.product.id === product.id);
      return found
        ? items.map((i) => (i === found ? { ...i, quantity: i.quantity + 1 } : i))
        : [...items, { product, quantity: 1 }];
    });
  }

  increase(id: number): void {
    this._items.update((items) => items.map((i) => (i.product.id === id ? { ...i, quantity: i.quantity + 1 } : i)));
  }

  decrease(id: number): void {
    this._items.update((items) =>
      items.map((i) => (i.product.id === id ? { ...i, quantity: i.quantity - 1 } : i)).filter((i) => i.quantity > 0),
    );
  }

  remove(id: number): void {
    this._items.update((items) => items.filter((i) => i.product.id !== id));
  }

  clear(): void {
    this._items.set([]);
  }
}
