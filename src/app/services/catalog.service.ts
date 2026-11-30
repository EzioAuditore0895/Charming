import { Injectable } from '@angular/core';
import { PORTFOLIO } from '../data/portfolio';
import { PRODUCTS } from '../data/products';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  readonly products = PRODUCTS;
  readonly portfolio = PORTFOLIO;
  readonly categories = ['Todos', 'Tazas', 'Textil', 'Papelería', 'Regalos'] as const;
}
