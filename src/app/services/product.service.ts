import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

const PLACEHOLDER = 'assets/placeholder.svg';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly products: Product[] = [
    {
      id: 1,
      name: 'Chillo Frito Entero',
      description: 'Chillo fresco de carne suave y piel crocante, marinado con ajo, cítricos y especias.',
      price: 480,
      rating: 5,
      time: 30,
      category: 'Pescados',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQii1Tda6GuijNIWNXmH5thwVEp6ik4xoMbOf-pGlJ59Q&s',
    },
    {
      id: 2,
      name: 'Camarones al Ajillo',
      description: 'Camarones salteados en mantequilla de ajo, vino blanco y perejil fresco.',
      price: 360,
      rating: 5,
      time: 18,
      category: 'Mariscos',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT3tvowFnTkp4kIn1wtAUkgmVutDANqHwIsiJ3WNd_kiiGf9pSsb9QtjU&s=10',
    },
    {
      id: 3,
      name: 'Jalea Mixta del Mar',
      description: 'Generosa combinación de pescado, calamar y camarones fritos, coronada con salsa criolla.',
      price: 520,
      rating: 4,
      time: 24,
      category: 'Mariscos',
      image: PLACEHOLDER,
    },
    {
      id: 4,
      name: 'Ceviche Clásico',
      description: 'Pescado fresco marinado al momento en limón con cebolla morada, cilantro y ají.',
      price: 295,
      rating: 5,
      time: 12,
      category: 'Ceviches',
      image: PLACEHOLDER,
    },
    {
      id: 5,
      name: 'Canasta Crujiente',
      description: 'Tiras de pescado empanizadas, camarones y calamares crujientes con salsa tártara.',
      price: 395,
      rating: 4,
      time: 20,
      category: 'Mariscos',
      image: PLACEHOLDER,
    },
    {
      id: 6,
      name: 'Pescado Frito',
      description:
        'Pescado entero fresco, sazonado con nuestra mezcla de la casa y frito hasta quedar dorado y crujiente. Servido con tostones, ensalada fresca y limón.',
      price: 420,
      rating: 5,
      time: 25,
      category: 'Pescados',
      image: PLACEHOLDER,
    },
    {
      id: 7,
      name: 'Ceviche de Camarón',
      description: 'Camarones cocidos en limón con pepino, cebolla morada y un toque de ají amarillo.',
      price: 330,
      rating: 5,
      time: 14,
      category: 'Ceviches',
      image: PLACEHOLDER,
    },
    {
      id: 8,
      name: 'Pulpo a la Parrilla',
      description: 'Pulpo tierno sellado a la parrilla con aceite de oliva, pimentón y papas doradas.',
      price: 450,
      rating: 4,
      time: 28,
      category: 'Mariscos',
      image: PLACEHOLDER,
    },
  ];

  getAll(): Product[] {
    return [...this.products];
  }

  getById(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  /** Simula una recarga desde el servidor (para pull-to-refresh). */
  refresh(): Promise<Product[]> {
    return new Promise((resolve) => setTimeout(() => resolve(this.getAll()), 900));
  }
}
