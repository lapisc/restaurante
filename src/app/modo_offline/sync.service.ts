import { Injectable, effect, inject, untracked } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { RedService } from '../services/red.service';
import { OfflineStorageService } from './offline-storage.service';

@Injectable({ providedIn: 'root' })
export class SyncService {
  private readonly network = inject(RedService);
  private readonly offlineStorage = inject(OfflineStorageService);
  private readonly toast = inject(ToastController);

  private wasOnline = this.network.online();

  constructor() {
    effect(() => {
      const online = this.network.online();
      if (online === this.wasOnline) return; // ignora el estado inicial
      this.wasOnline = online;

      untracked(() => (online ? this.onReconnect() : this.onDisconnect()));
    });
  }

  private onDisconnect(): void {
    this.showToast('Estás sin conexión, tus datos se guardarán localmente');
  }

  private async onReconnect(): Promise<void> {
    const pending = await this.offlineStorage.getPendingOrder();
    // para una API, aquí se enviariaría el `pending` al servidor.
    console.log('Sincronizando pedido pendiente:', pending);
    this.showToast('Conexión restaurada, datos sincronizados');
  }

  private async showToast(message: string): Promise<void> {
    const toast = await this.toast.create({ message, duration: 2500, position: 'top' });
    await toast.present();
  }
}
