import { CurrencyPipe, Location } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonFooter, IonIcon, ToastController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cartOutline, chevronBack, timeOutline } from 'ionicons/icons';

import { BottomNavComponent } from '../../components/bottom-nav/bottom-nav.component';
import { RatingStarsComponent } from '../../components/rating-stars/rating-stars.component';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';

const MAX_ZOOM = 4;

@Component({
  selector: 'app-product-info',
  standalone: true,
  imports: [CurrencyPipe, IonContent, IonFooter, IonIcon, BottomNavComponent, RatingStarsComponent],
  templateUrl: 'product-info.page.html',
  styleUrls: ['product-info.page.scss'],
})
export class ProductInfoPage {
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);
  private readonly cart = inject(CartService);
  private readonly toast = inject(ToastController);
  private readonly productService = inject(ProductService);

  //Se lee de la ruta product-info/:id, si no hay id usa el primer producto.
  readonly product: Product =
    this.productService.getById(Number(this.route.snapshot.paramMap.get('id'))) ?? this.productService.getAll()[0];

  // Estado del pinch-to-zoom
  readonly scale = signal(1);
  readonly origin = signal('50% 50%');
  readonly animating = signal(false);
  private startDistance = 0;

  constructor() {
    addIcons({ cartOutline, chevronBack, timeOutline });
  }

  goBack(): void {
    this.location.back();
  }

  async addToCart(): Promise<void> {
    this.cart.add(this.product);
    const toast = await this.toast.create({ message: 'Agregado al pedido', duration: 1500, position: 'top' });
    await toast.present();
  }

  /** Gesto: pinch/zoom sobre la imagen */
  onTouchStart(e: TouchEvent, hero: HTMLElement): void {
    if (e.touches.length !== 2) return;

    const rect = hero.getBoundingClientRect();
    const [a, b] = [e.touches[0], e.touches[1]];
    this.startDistance = this.distance(a, b);
    this.origin.set(`${(a.clientX + b.clientX) / 2 - rect.left}px ${(a.clientY + b.clientY) / 2 - rect.top}px`);
    this.animating.set(false);
  }

  onTouchMove(e: TouchEvent): void {
    if (e.touches.length !== 2 || !this.startDistance) return;

    const ratio = this.distance(e.touches[0], e.touches[1]) / this.startDistance;
    this.scale.set(Math.min(Math.max(ratio, 1), MAX_ZOOM));
  }

  onTouchEnd(e: TouchEvent): void {
    if (e.touches.length >= 2) return;

    // Al soltar, la imagen vuelve suavemente a su tamaño original
    this.startDistance = 0;
    this.animating.set(true);
    this.scale.set(1);
  }

  private distance(a: Touch, b: Touch): number {
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  }
}
