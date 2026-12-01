import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import type { RefresherCustomEvent } from '@ionic/angular';
import {
  ActionSheetController,
  IonContent,
  IonFooter,
  IonHeader,
  IonIcon,
  IonRefresher,
  IonRefresherContent,
  ToastController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cartOutline, chevronForward, closeOutline, eyeOutline, timeOutline } from 'ionicons/icons';

import { RedService } from '../../services/red.service';
import { BottomNavComponent } from '../../components/bottom-nav/bottom-nav.component';
import { RatingStarsComponent } from '../../components/rating-stars/rating-stars.component';
import { LongPressDirective } from '../../directives/long-press.directive';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CurrencyPipe,
    IonContent,
    IonFooter,
    IonHeader,
    IonIcon,
    IonRefresher,
    IonRefresherContent,
    BottomNavComponent,
    RatingStarsComponent,
    LongPressDirective,
  ],
  templateUrl: 'product-list.page.html',
  styleUrls: ['product-list.page.scss'],
})
export class ProductListPage {
  private readonly productService = inject(ProductService);
  private readonly cart = inject(CartService);
  private readonly router = inject(Router);
  private readonly actionSheet = inject(ActionSheetController);
  private readonly toast = inject(ToastController);
  private readonly network = inject(RedService);

  readonly categories = ['Todos', 'Pescados', 'Mariscos', 'Ceviches'];

  readonly products = signal<Product[]>(this.productService.getAll());
  readonly query = signal('');
  readonly category = signal('Todos');

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const c = this.category();
    return this.products().filter(
      (p) => (c === 'Todos' || p.category === c) && (!q || p.name.toLowerCase().includes(q)),
    );
  });

  constructor() {
    addIcons({ cartOutline, chevronForward, closeOutline, eyeOutline, timeOutline });
  }

  // Gesto: pull-to-refresh
  async refresh(event: RefresherCustomEvent): Promise<void> {
    if (!this.network.online()) {
      await event.target.complete();
      this.showToast('Sin conexión. No se pudo actualizar el menú');
      return;
    }

    this.products.set(await this.productService.refresh());
    await event.target.complete();
    this.showToast('Menú actualizado');
  }

  openProduct(product: Product): void {
    this.router.navigate(['/product-info', product.id]);
  }

  // Gesto: long-press para menú contextual
  async openContextMenu(product: Product): Promise<void> {
    const sheet = await this.actionSheet.create({
      header: product.name,
      buttons: [
        { text: 'Ver detalle', icon: 'eye-outline', handler: () => this.openProduct(product) },
        { text: 'Agregar al pedido', icon: 'cart-outline', handler: () => this.addToCart(product) },
        { text: 'Cancelar', icon: 'close-outline', role: 'cancel' },
      ],
    });
    await sheet.present();
  }

  private addToCart(product: Product): void {
    this.cart.add(product);
    this.showToast('Agregado al pedido');
  }

  private async showToast(message: string): Promise<void> {
    const toast = await this.toast.create({ message, duration: 1500, position: 'top' });
    await toast.present();
  }
}
