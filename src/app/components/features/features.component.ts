import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-features',
  imports: [CommonModule],
  templateUrl: './features.component.html',
  styleUrl: './features.component.css'
})
export class FeaturesComponent {
  features: Feature[] = [
    {
      icon: '✔️',
      title: 'Plantas de calidad',
      description: 'Seleccionamos solo plantas sanas y robustas para garantizar su durabilidad.'
    },
    {
      icon: '🚚',
      title: 'Envío seguro',
      description: 'Empacamos con cuidado para que lleguen en perfecto estado a tu puerta.'
    },
    {
      icon: '📞',
      title: 'Asesoría gratis',
      description: 'Te ayudamos a elegir la planta perfecta para tu espacio y necesidades.'
    },
    {
      icon: '💚',
      title: '100% Eco-friendly',
      description: 'Empaques biodegradables y prácticas sustentables en todo nuestro proceso.'
    },
    {
      icon: '🎁',
      title: 'Guías de cuidado',
      description: 'Cada planta viene con instrucciones detalladas para su cuidado óptimo.'
    },
    {
      icon: '⭐',
      title: 'Garantía de vida',
      description: 'Si tu planta no prospera, te ofrecemos reemplazo en el primer mes.'
    }
  ];
}
