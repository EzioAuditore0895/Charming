import { Component } from '@angular/core';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
})
export class HeroComponent {
  readonly contactUrl: string;

  constructor(contact: ContactService) {
    this.contactUrl = contact.whatsappUrl('Hola, quiero conocer más sobre Charming.');
  }
}
