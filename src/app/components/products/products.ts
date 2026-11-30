import { Component, inject } from '@angular/core';
import { CatalogService } from '../../services/catalog.service';
import { ContactService } from '../../services/contact.service';
import { ProductCardComponent } from '../product-card/product-card';

@Component({
  selector: 'app-products',
  imports: [ProductCardComponent],
  templateUrl: './products.html',
})
export class ProductsComponent {
  private readonly catalog = inject(CatalogService);
  private readonly contact = inject(ContactService);

  readonly products = this.catalog.products;

  consultationUrl(productName: string): string {
    return this.contact.whatsappUrl(`Hola, quería consultar por ${productName}.`);
  }
}
