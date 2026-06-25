import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { PlantsCatalogComponent } from './components/plants-catalog/plants-catalog.component';
import { FeaturesComponent } from './components/features/features.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeroComponent } from './components/hero/hero.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, HeroComponent, PlantsCatalogComponent, FeaturesComponent, TestimonialsComponent, ContactComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('plants');

}
