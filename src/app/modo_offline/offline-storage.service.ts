import { Injectable, inject } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { CartItem } from '../models/product.model';

const KEY = 'pedido_pendiente';

@Injectable({ providedIn: 'root' })
export class OfflineStorageService {
  private readonly storage = inject(Storage);
  private readonly ready = this.storage.create(); // se crea una sola vez

  async savePendingOrder(items: CartItem[]): Promise<void> {
    const db = await this.ready;
    await db.set(KEY, items);
  }

  async getPendingOrder(): Promise<CartItem[]> {
    const db = await this.ready;
    return (await db.get(KEY)) ?? [];
  }

  async clearPendingOrder(): Promise<void> {
    const db = await this.ready;
    await db.remove(KEY);
  }
}
