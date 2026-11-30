import { Component, HostListener, inject, signal } from '@angular/core';
import { PortfolioItem } from '../../models/portfolio-item.model';
import { CatalogService } from '../../services/catalog.service';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.html',
})
export class GalleryComponent {
  private readonly catalog = inject(CatalogService);

  readonly categories = this.catalog.categories;
  readonly activeCategory = signal<string>('Todos');
  readonly selectedItem = signal<PortfolioItem | null>(null);

  get visibleItems(): PortfolioItem[] {
    const category = this.activeCategory();
    return category === 'Todos'
      ? this.catalog.portfolio
      : this.catalog.portfolio.filter((item) => item.category === category);
  }

  setCategory(category: string): void {
    this.activeCategory.set(category);
  }

  openLightbox(item: PortfolioItem): void {
    this.selectedItem.set(item);
  }

  closeLightbox(): void {
    this.selectedItem.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeLightbox();
  }
}
