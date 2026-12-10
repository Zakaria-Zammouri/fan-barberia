import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { BrandMark } from '../../shared/brand-mark/brand-mark';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RevealDirective, BrandMark],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutPage {
  private readonly whatsapp = inject(WhatsappService);

  readonly waLink = this.whatsapp.consultationLink();

  readonly stats = [
    { value: '+900', label: 'pedidos entregados' },
    { value: '4,9/5', label: 'valoración media' },
    { value: '54', label: 'referencias seleccionadas' },
    { value: '24/48 h', label: 'entrega en península' },
  ];

  readonly values = [
    {
      icon: 'i-sparkle',
      title: 'Curaduría, no catálogo',
      text: 'Probamos, comparamos y descartamos. Solo entra en la tienda lo que usaríamos nosotros. Por eso hay 54 referencias y no 500.',
    },
    {
      icon: 'i-user',
      title: 'Trato de barbería',
      text: 'Detrás de cada pedido hay una persona que te responde. Sin bots, sin respuestas copiadas y sin prisas por vender.',
    },
    {
      icon: 'i-shield',
      title: 'Originalidad garantizada',
      text: 'Trabajamos con distribuidores autorizados de Lattafa, Afnan, Asdaaf y ANAQA. Cada unidad se revisa antes de salir.',
    },
    {
      icon: 'i-truck',
      title: 'Envíos con cuidado',
      text: 'Embalaje protegido, preparación en el día y seguimiento. Porque un frasco bien elegido merece llegar impecable.',
    },
  ];

  readonly steps = [
    {
      number: '01',
      title: 'Escuchamos',
      text: 'Qué aromas te gustan, qué ocasión buscas y cuánto quieres gastar. Sin juicios y sin tecnicismos innecesarios.',
    },
    {
      number: '02',
      title: 'Seleccionamos',
      text: 'Te proponemos dos o tres opciones honestas. Si ninguna encaja, te lo decimos: preferimos acertar a vender.',
    },
    {
      number: '03',
      title: 'Probamos',
      text: 'Cuando es posible, probamos la fragancia en piel y valoramos su evolución, estela y duración real.',
    },
    {
      number: '04',
      title: 'Acompañamos',
      text: 'Después de la compra seguimos ahí. Dudas de uso, combinaciones o una reposición: escríbenos cuando quieras.',
    },
  ];
}
