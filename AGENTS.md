\# CONTEXTO

Proyecto Ionic + Angular (standalone, Angular 17+, signals, control flow @if/@for) para un restaurante de pescados y mariscos. Respuestas en español, breves y simples.



\## OBJETIVO Y PLAN ACTUAL

Objetivo: app de restaurante con 5 pantallas (main, product-list, product-info, cart, mapa), con gestos y modo offline funcional.

Plan en curso: implementar mapa usando plugins nativos de capacitor, APIs de geolocalización, mapas interactivos Leaflet.js y la fórmula de Haversine para cálculo de distancias.



\## LO QUE SE HA HECHO

* Estilo basado en referencias: fondo crema, acento dorado, tipografías Fraunces, Instrument Sans y JetBrains Mono.
* Tema en theme/variables.scss y utilidades compartidas en global.scss.
* Servicios: ProductService (8 platillos, imágenes con assets/placeholder.svg) y CartService (signals: items, count, subtotal, tip 10%, total; métodos add, increase, decrease, remove, clear).
* Componentes: BottomNavComponent (input `active`, badge del carrito) y RatingStarsComponent.
* LongPressDirective (appLongPress, output longPress).
* Páginas:

  * main: un botón a /product-list y un botón a /mapa.
  * product-list: tarjetas, búsqueda, chips de categoría, pull-to-refresh con ion-refresher, long-press con ActionSheet.
  * product-info: lee el id de la ruta `product-info/:id`, pinch-zoom con touch events, botón de agregar al pedido.
  * cart: swipe para eliminar con ion-item-sliding, resumen de totales, botón de confirmar.
  * mapa: vacío.
* app.routes.ts mínimo con las rutas necesarias.

