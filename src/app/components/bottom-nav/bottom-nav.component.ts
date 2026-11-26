import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { calendarOutline, cartOutline, homeOutline, restaurantOutline } from 'ionicons/icons';
import { CartService } from '../../services/cart.service';

export type NavTab = 'home' | 'menu' | 'cart' | 'reserve';

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [RouterLink, IonIcon],
  templateUrl: 'bottom-nav.component.html',
  styleUrls: ['bottom-nav.component.scss'],
})
export class BottomNavComponent {
  /** Pestaña resaltada en dorado. */
  @Input() active: NavTab = 'home';

  readonly cart = inject(CartService);

  readonly tabs: { id: NavTab; label: string; icon: string; path: string }[] = [
    { id: 'home', label: 'Inicio', icon: 'home-outline', path: '/main' },
    { id: 'menu', label: 'Menú', icon: 'restaurant-outline', path: '/product-list' },
    { id: 'cart', label: 'Pedido', icon: 'cart-outline', path: '/cart' },
    { id: 'reserve', label: 'Reservar', icon: 'calendar-outline', path: '/reservar' },
  ];

  constructor() {
    addIcons({ homeOutline, restaurantOutline, cartOutline, calendarOutline });
  }
}
