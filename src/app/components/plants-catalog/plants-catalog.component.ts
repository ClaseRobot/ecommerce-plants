import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlantsService } from '../../services/plants.service';

@Component({
  selector: 'app-plants-catalog',
  imports: [CommonModule],
  templateUrl: './plants-catalog.component.html',
  styleUrl: './plants-catalog.component.css'
})
export class PlantsCatalogComponent {
  plantsService = inject(PlantsService);

  addToCart(plant: any): void {
    this.plantsService.addToCart(plant);
    alert(`${plant.name} agregada al carrito`);
  }
}
