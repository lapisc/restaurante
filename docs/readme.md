# Sabor del Mar

Una app para un restaurante debe entenderse como un canal propio y unificado que integre en un solo lugar el pedido, la reserva, el pago y la relación con el cliente, en lugar de dispersar esas funciones en diferentes lugares. El objetivo central es que el cliente pueda navegar el menú, personalizar su pedido y pagar en pocos toques, mientras el restaurante reduzca fricciones operativas y dependa menos de intermediarios que retengan datos y cobren comisiones.

Buscando diseñar una interfaz simple, rápida y coherente: categorías claras, fotos legibles, precios visibles, opciones de modificación y un flujo simple sin fricción que incluya acciones por una sola pulsación. La app también es capaz de mantener los pedidos sin confirmar, El pedido sobrevive a cualquier combinación de "app muere" y "no hay conexión" porque está en una tabla persistente que se escribe atómicamente antes de que la UI confirme al usuario, y el mecanismo de sincronización es igualmente persistente: no hay nada que reconstruir, solo que reintentar.

También buscamos permitir que el cliente consulte el menú completo del restaurante en cualquier momento, incluso sin conexión a internet, y garantizar que al restablecerse la conexión el menú local se alinee automáticamente con la versión actual en el servidor. De esta manera el usuario nunca verá una pantalla de "cargando menú", la aplicación siempre refleja el estado más reciente posible del menú, y la ausencia de conexión no impedirá ni el acceso al menú ni la posterior sincronización: ambas cosas estarán desacopladas en el tiempo.

## diagrama

![diagrama](\d.jpg)
