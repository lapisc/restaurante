import { CurrencyPipe, Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonContent,
  IonFooter,
  IonHeader,
  IonIcon,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonList,
  ToastController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { add, cartOutline, checkmark, chevronBack, remove, trashOutline } from 'ionicons/icons';

import { BottomNavComponent } from '../../components/bottom-nav/bottom-nav.component';
import { CartService } from '../../services/cart.service';
import { RedService } from '../../services/red.service';
import { EstadoRedComponent } from '../../components/estado-red/estado-red.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CurrencyPipe,
    RouterLink,
    IonContent,
    IonFooter,
    IonHeader,
    IonIcon,
    IonItem,
    IonItemOption,
    IonItemOptions,
    IonItemSliding,
    IonList,
    BottomNavComponent,
    EstadoRedComponent,
  ],
  templateUrl: 'cart.page.html',
  styleUrls: ['cart.page.scss'],
})
export class CartPage {
  readonly cart = inject(CartService);
  private readonly location = inject(Location);
  private readonly toast = inject(ToastController);
  readonly red = inject(RedService);

  constructor() {
    addIcons({ add, cartOutline, checkmark, chevronBack, remove, trashOutline });
  }

  goBack(): void {
    this.location.back();
  }

  // Gesto: swipe sobre un item para eliminar
  remove(id: number): void {
    this.cart.remove(id);
  }

  async confirm(): Promise<void> {
    this.cart.clear();
    const toast = await this.toast.create({ message: '¡Pedido confirmado!', duration: 2000, position: 'top' });
    await toast.present();
  }
}
