import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlantsService } from '../../services/plants.service';

@Component({
  selector: 'app-testimonials',
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.css'
})
export class TestimonialsComponent {
  plantsService = inject(PlantsService);
}
