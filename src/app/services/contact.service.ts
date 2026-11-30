import { Injectable } from '@angular/core';

const CONTACT = {
  whatsappNumber: '',
  instagramUrl: 'https://www.instagram.com/',
};

@Injectable({ providedIn: 'root' })
export class ContactService {
  readonly instagramUrl = CONTACT.instagramUrl;

  whatsappUrl(message: string): string {
    const number = CONTACT.whatsappNumber.replace(/\D/g, '');
    const baseUrl = number ? `https://wa.me/${number}` : 'https://wa.me/';
    return `${baseUrl}?text=${encodeURIComponent(message)}`;
  }
}
