import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { CatalogService } from '../../core/services/catalog.service';
import { UiService } from '../../core/services/ui.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { ProductCard } from '../../shared/product-card/product-card';

interface Testimonial {
  quote: string;
  name: string;
  city: string;
  initials: string;
}

interface Faq {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProductCard, RevealDirective],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {
  private readonly catalog = inject(CatalogService);
  private readonly whatsapp = inject(WhatsappService);
  private readonly ui = inject(UiService);

  readonly categories = this.catalog.categories;
  readonly featured = this.catalog.featured;
  readonly newArrivals = this.catalog.newArrivals;
  readonly spotlight = this.catalog.getById('khamrah');
  readonly waLink = this.whatsapp.consultationLink();

  readonly trustItems = [
    {
      icon: 'i-truck',
      title: 'Envío 24/48 h',
      text: 'Preparado con cuidado y enviado desde España.',
    },
    {
      icon: 'i-shield',
      title: 'Productos originales',
      text: 'Selección de distribuidores autorizados.',
    },
    {
      icon: 'i-whatsapp',
      title: 'Asesoría real',
      text: 'Te ayudamos a elegir por WhatsApp, sin prisa.',
    },
    {
      icon: 'i-rotate',
      title: 'Devoluciones 14 días',
      text: 'Compra tranquilo con derecho a devolución.',
    },
  ];

  readonly values = [
    'Selección cuidada de perfumes árabes y marcas de barbería.',
    'Atención personal: te asesoramos antes y después de comprar.',
    'Envíos rápidos desde España, con seguimiento incluido.',
  ];

  readonly testimonials: Testimonial[] = [
    {
      quote:
        'Pedí Khamrah sin saber muy bien qué esperar y me guiaron por WhatsApp. Llegó en dos días y el aroma dura todo el día. Repetiré seguro.',
      name: 'Carlos M.',
      city: 'Madrid',
      initials: 'CM',
    },
    {
      quote:
        'El aceite de barba y la cera son otra liga. Se nota que han elegido los productos con criterio y el trato es de barbería de verdad.',
      name: 'Iván R.',
      city: 'Valencia',
      initials: 'IR',
    },
    {
      quote:
        'Buscaba algo dulce pero elegante y Yara fue el consejo perfecto. El pedido llegó rapidísimo y con una nota escrita a mano. Detalle de diez.',
      name: 'Sofía L.',
      city: 'Sevilla',
      initials: 'SL',
    },
  ];

  readonly faqs: Faq[] = [
    {
      question: '¿Cómo puedo hacer un pedido?',
      answer:
        'Añade los productos que te gusten a la cesta y pulsa «Tramitar pedido». Completa tus datos y envía el resumen por WhatsApp: te confirmamos disponibilidad, envío y forma de pago en minutos.',
    },
    {
      question: '¿Cuánto tarda el envío?',
      answer:
        'Preparamos los pedidos en 24 horas laborables. La entrega en península suele ser de 24 a 48 horas desde la confirmación. Los precios ya incluyen IVA; los gastos de envío se confirman por WhatsApp.',
    },
    {
      question: '¿Los perfumes son originales?',
      answer:
        'Sí. Trabajamos con distribuidores y mayoristas autorizados de Lattafa, Afnan, Asdaaf y ANAQA. Cada pedido se revisa antes de salir para garantizar que recibes el producto correcto.',
    },
    {
      question: '¿Puedo devolver un producto?',
      answer:
        'Dispones de 14 días naturales desde la recepción para solicitarlo. El producto debe estar sin abrir y en su precinto original por motivos de higiene. Escríbenos y te explicamos el proceso paso a paso.',
    },
    {
      question: '¿Me ayudáis a elegir una fragancia?',
      answer:
        'Claro. Cuéntanos qué aromas te gustan y para qué ocasión lo buscas. Te proponemos dos o tres opciones honestas y sin compromiso por WhatsApp.',
    },
  ];

  readonly email = signal('');
  readonly subscribed = signal(false);
  readonly emailError = signal(false);
  readonly openFaq = signal<number | null>(0);

  readonly spotlightNotes = computed(() => {
    const product = this.spotlight;
    if (!product?.notes) {
      return [];
    }
    return [
      { label: 'Salida', value: product.notes.top },
      { label: 'Corazón', value: product.notes.heart },
      { label: 'Fondo', value: product.notes.base },
    ];
  });

  toggleFaq(index: number): void {
    this.openFaq.update((current) => (current === index ? null : index));
  }

  subscribe(event: Event): void {
    event.preventDefault();
    const value = this.email().trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (!valid) {
      this.emailError.set(true);
      return;
    }
    this.emailError.set(false);
    this.subscribed.set(true);
    this.email.set('');
    this.ui.showToast('Gracias por apuntarte. Te escribiremos con novedades y rituales.');
  }

  onEmailInput(event: Event): void {
    this.email.set((event.target as HTMLInputElement).value);
    if (this.emailError()) {
      this.emailError.set(false);
    }
  }
}
