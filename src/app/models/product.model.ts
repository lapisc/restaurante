export type Category = 'Pescados' | 'Mariscos' | 'Ceviches';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  rating: number;
  time: number; // minutos
  category: Category;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
