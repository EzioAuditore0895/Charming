import { Component } from '@angular/core';
import { ContactComponent } from './components/contact/contact';
import { GalleryComponent } from './components/gallery/gallery';
import { HeroComponent } from './components/hero/hero';
import { NavbarComponent } from './components/navbar/navbar';
import { ProcessComponent } from './components/process/process';
import { ProductsComponent } from './components/products/products';
import { StoryComponent } from './components/story/story';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    HeroComponent,
    StoryComponent,
    ProductsComponent,
    GalleryComponent,
    ProcessComponent,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
}
