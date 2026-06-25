import { Injectable, signal } from '@angular/core';

export interface Plant {
  id: number;
  name: string;
  description: string;
  price: number;
  icon: string;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  rating: number;
}

@Injectable({
  providedIn: 'root'
})
export class PlantsService {
  private plantsSignal = signal<Plant[]>([
    {
      id: 1,
      name: 'Pothos',
      description: 'Planta trepadora ideal para principiantes. Resistente y muy decorativa.',
      price: 45,
      icon: '🪴'
    },
    {
      id: 2,
      name: 'Monstera',
      description: 'Planta exótica con hojas grandes. Purifica el aire naturalmente.',
      price: 65,
      icon: '🌱'
    },
    {
      id: 3,
      name: 'Snake Plant',
      description: 'Súper resistente y moderna. Perfecta para cualquier ambiente.',
      price: 55,
      icon: '🌿'
    },
    {
      id: 4,
      name: 'Calathea',
      description: 'Hojas hermosas y coloridas. Ideal para espacios con luz indirecta.',
      price: 52,
      icon: '🍃'
    },
    {
      id: 5,
      name: 'Philodendron',
      description: 'Elegante y fácil de cuidar. Crece rápido y se adapta bien.',
      price: 50,
      icon: '🌾'
    },
    {
      id: 6,
      name: 'Bamboo Palm',
      description: 'Purificadora de aire. Crea un ambiente tropical en tu hogar.',
      price: 70,
      icon: '🎋'
    }
  ]);

  private testimonialSignal = signal<Testimonial[]>([
    {
      id: 1,
      text: 'Excelente servicio. Las plantas llegaron perfectamente y se ven hermosas. Ahora mi apartamento tiene vida.',
      author: 'María G.',
      rating: 5
    },
    {
      id: 2,
      text: 'Las guías de cuidado fueron súper útiles. Mis plantas han crecido mucho y el ambiente en casa cambió completamente.',
      author: 'Juan P.',
      rating: 5
    },
    {
      id: 3,
      text: 'Recomiendo mucho. Las plantas son de excelente calidad y el envío fue rápido. Volvería a comprar.',
      author: 'Sofia M.',
      rating: 5
    }
  ]);

  plants = this.plantsSignal.asReadonly();
  testimonials = this.testimonialSignal.asReadonly();

  addToCart(plant: Plant): void {
    console.log(`${plant.name} added to cart`);
  }
}
