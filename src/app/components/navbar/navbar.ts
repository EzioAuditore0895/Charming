import { Component, signal } from '@angular/core';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
})
export class NavbarComponent {
  readonly menuOpen = signal(false);
  readonly orderUrl: string;

  constructor(contact: ContactService) {
    this.orderUrl = contact.whatsappUrl('Hola, quiero hacer una consulta sobre un producto personalizado.');
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
}
