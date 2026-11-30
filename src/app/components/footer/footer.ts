import { Component } from '@angular/core';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
  readonly instagramUrl: string;
  readonly whatsappUrl: string;

  constructor(contact: ContactService) {
    this.instagramUrl = contact.instagramUrl;
    this.whatsappUrl = contact.whatsappUrl('Hola, quiero hacer una consulta a Charming.');
  }
}
