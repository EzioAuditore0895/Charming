import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
})
export class ContactComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly contact = inject(ContactService);

  readonly submitted = signal(false);
  readonly instagramUrl = this.contact.instagramUrl;
  readonly form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    product: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  get whatsappUrl(): string {
    return this.contact.whatsappUrl('Hola, quiero hacer una consulta sobre un producto personalizado.');
  }

  submit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, email, product, message } = this.form.getRawValue();
    const composedMessage = [
      'Hola, soy ' + name + '.',
      'Mi correo es ' + email + '.',
      'Me interesa: ' + product + '.',
      message,
    ].join('\n');
    window.open(this.contact.whatsappUrl(composedMessage), '_blank', 'noopener,noreferrer');
  }
}
