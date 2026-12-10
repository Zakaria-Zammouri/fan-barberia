import { Injectable } from '@angular/core';
import { DetailedCartLine, Product } from '../models/product';
import { euro } from '../utils/format';

export const WHATSAPP_NUMBER = '34603267964';
export const WHATSAPP_DISPLAY = '+34 603 26 79 64';
export const INSTAGRAM_URL =
  'https://www.instagram.com/fan_barberia?avpt=d25rNXkxb3o0M29h';
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

export interface OrderCustomer {
  name: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  postalCode: string;
  province: string;
  notes?: string;
}

@Injectable({ providedIn: 'root' })
export class WhatsappService {
  readonly phoneDisplay = WHATSAPP_DISPLAY;

  productLink(product: Product): string {
    const message = [
      '¡Hola FAN Barbería! 👋',
      '',
      'Me interesa este producto de la web:',
      `*${product.name}* — ${product.brand}`,
      `Formato: ${product.size}`,
      `Precio: ${euro(product.price)}`,
      `Referencia: ${product.sku}`,
      '',
      '¿Me confirmáis disponibilidad y forma de envío? ¡Gracias!',
    ].join('\n');
    return this.link(message);
  }

  productInquiryLink(productName: string): string {
    return this.link(
      `¡Hola FAN Barbería! 👋 Quiero más información sobre *${productName}*. ¿Me ayudáis?`,
    );
  }

  orderLink(items: DetailedCartLine[], customer: OrderCustomer): string {
    const lines = items
      .map(
        (item, index) =>
          `${index + 1}. *${item.name}* × ${item.qty} — ${euro(item.price * item.qty)}\n   ${item.brand} · ${item.size} · Ref. ${item.sku}`,
      )
      .join('\n');
    const subtotal = items.reduce((total, item) => total + item.price * item.qty, 0);

    const message = [
      '🛒 *NUEVO PEDIDO — FAN BARBERÍA*',
      '',
      lines,
      '',
      `*Subtotal: ${euro(subtotal)}* (IVA incluido)`,
      'Gastos de envío a confirmar.',
      '',
      '*DATOS DE ENVÍO*',
      `Nombre: ${customer.name}`,
      `Teléfono: ${customer.phone}`,
      customer.email ? `Email: ${customer.email}` : '',
      `Dirección: ${customer.address}`,
      `Código postal: ${customer.postalCode} · Ciudad: ${customer.city}`,
      `Provincia: ${customer.province}`,
      customer.notes ? `Notas: ${customer.notes}` : '',
      '',
      'Quiero confirmar la disponibilidad, los gastos de envío y el método de pago. ¡Gracias!',
    ]
      .filter((line) => line !== '')
      .join('\n');

    return this.link(message);
  }

  cartLink(items: DetailedCartLine[]): string {
    const lines = items
      .map(
        (item, index) =>
          `${index + 1}. *${item.name}* × ${item.qty} — ${euro(item.price * item.qty)}`,
      )
      .join('\n');
    const subtotal = items.reduce((total, item) => total + item.price * item.qty, 0);

    return this.link(
      [
        '¡Hola FAN Barbería! 👋',
        '',
        'Quiero consultar este pedido:',
        lines,
        '',
        `Subtotal: ${euro(subtotal)} (IVA incluido)`,
        'Gastos de envío a confirmar.',
        '',
        '¿Me confirmáis disponibilidad y forma de envío? ¡Gracias!',
      ].join('\n'),
    );
  }

  contactLink(name: string, message: string): string {
    return this.link(
      ['¡Hola FAN Barbería! 👋', '', `Soy ${name}.`, message].join('\n'),
    );
  }

  consultationLink(): string {
    return this.link(
      '¡Hola FAN Barbería! 👋 Me gustaría recibir asesoría personalizada sobre un producto.',
    );
  }

  link(message: string): string {
    return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
  }

  open(url: string): void {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
