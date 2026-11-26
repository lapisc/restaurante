import { Routes } from '@angular/router';

// Rutas mínimas para que el proyecto funcione. Reemplázalas cuando quieras.
export const routes: Routes = [
  { path: '', redirectTo: 'main', pathMatch: 'full' },
  {
    path: 'main',
    loadComponent: () => import('./pages/main/main.page').then((m) => m.MainPage),
  },
  {
    path: 'product-list',
    loadComponent: () => import('./pages/product-list/product-list.page').then((m) => m.ProductListPage),
  },
  {
    path: 'product-info/:id',
    loadComponent: () => import('./pages/product-info/product-info.page').then((m) => m.ProductInfoPage),
  },
  {
    path: 'cart',
    loadComponent: () => import('./pages/cart/cart.page').then((m) => m.CartPage),
  },
  { path: '**', redirectTo: 'main' },
];
