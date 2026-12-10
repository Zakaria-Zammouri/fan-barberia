import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { UiService } from '../../core/services/ui.service';
import { INSTAGRAM_URL, WhatsappService } from '../../core/services/whatsapp.service';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactPage {
  private readonly fb = inject(FormBuilder);
  private readonly whatsapp = inject(WhatsappService);
  private readonly ui = inject(UiService);

  readonly phoneDisplay = this.whatsapp.phoneDisplay;
  readonly waLink = this.whatsapp.consultationLink();
  readonly instagramLink = INSTAGRAM_URL;
  readonly sent = signal(false);
  readonly submitted = signal(false);

  readonly subjects = [
    'Asesoría de perfume',
    'Estado de mi pedido',
    'Disponibilidad de un producto',
    'Devolución o cambio',
    'Colaboración o mayorista',
    'Otro asunto',
  ];

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['Asesoría de perfume', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  readonly cards = [
    {
      icon: 'i-whatsapp',
      title: 'WhatsApp',
      text: 'La vía más rápida. Respondemos a cualquier hora.',
      action: 'Abrir conversación',
      href: this.waLink,
      external: true,
    },
    {
      icon: 'i-phone',
      title: 'Teléfono',
      text: `${this.whatsapp.phoneDisplay} · atención 24 h.`,
      action: 'Llamar ahora',
      href: 'tel:+34603267964',
      external: false,
    },
    {
      icon: 'i-mail',
      title: 'Correo',
      text: 'hola@fanbarberia.es · respuesta en menos de 24 h.',
      action: 'Escribir un correo',
      href: 'mailto:hola@fanbarberia.es',
      external: false,
    },
    {
      icon: 'i-clock',
      title: 'Horario',
      text: 'Abierto 24 h / 24 h, todos los días.',
      action: 'Ver preguntas frecuentes',
      href: '#faq',
      external: false,
    },
  ];

  readonly faqs = [
    {
      question: '¿Puedo pedir sin registrarme?',
      answer:
        'Sí. La web funciona sin cuenta: añades productos, completas tus datos y confirmas por WhatsApp. No guardamos contraseñas ni datos de pago.',
    },
    {
      question: '¿Cómo se paga el pedido?',
      answer:
        'Te confirmamos disponibilidad y total por WhatsApp. Puedes pagar por Bizum, transferencia o enlace de pago seguro con tarjeta.',
    },
    {
      question: '¿Enviáis a Baleares y Canarias?',
      answer:
        'Sí. Los plazos y costes pueden variar; te lo confirmamos antes de cerrar el pedido para que no haya sorpresas.',
    },
    {
      question: '¿Puedo recoger en tienda?',
      answer:
        'Trabajamos principalmente online. Si estás en la zona, escríbenos y buscamos la mejor forma de entregarte el pedido.',
    },
  ];

  isInvalid(name: 'name' | 'email' | 'subject' | 'message'): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  submit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.ui.showToast('Revisa los campos del formulario.', 'error');
      return;
    }

    const value = this.form.getRawValue();
    const link = this.whatsapp.link(
      [
        '¡Hola FAN Barbería! 👋',
        '',
        `Soy ${value.name}.`,
        `Asunto: ${value.subject}`,
        `Email: ${value.email}`,
        '',
        value.message,
      ].join('\n'),
    );

    this.whatsapp.open(link);
    this.sent.set(true);
    this.ui.showToast('Mensaje preparado. Envíalo por WhatsApp para completarlo.');
  }

  reset(): void {
    this.form.reset({ subject: 'Asesoría de perfume' });
    this.sent.set(false);
    this.submitted.set(false);
  }
}
