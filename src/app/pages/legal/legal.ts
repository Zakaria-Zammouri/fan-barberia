import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WhatsappService } from '../../core/services/whatsapp.service';

interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

@Component({
  selector: 'app-legal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './legal.html',
  styleUrl: './legal.scss',
})
export class LegalPage {
  private readonly whatsapp = inject(WhatsappService);
  readonly waLink = this.whatsapp.consultationLink();
  readonly email = 'hola@fanbarberia.es';
  readonly updated = 'Última actualización: enero de 2026';

  readonly sections: LegalSection[] = [
    {
      id: 'aviso-legal',
      title: '1. Aviso legal',
      paragraphs: [
        'Este sitio web pertenece a FAN Barbería, proyecto de venta online de perfumería y productos de barbería con atención personal desde España. Para cualquier comunicación puedes escribirnos a hola@fanbarberia.es o por WhatsApp al +34 603 26 79 64.',
        'El acceso y uso de la web atribuye la condición de usuario e implica la aceptación de las presentes condiciones. Si no estás de acuerdo con ellas, te pedimos que no utilices el sitio.',
        'Los contenidos, textos, fotografías, marcas y elementos gráficos están protegidos por derechos de propiedad intelectual e industrial. Queda prohibida su reproducción total o parcial sin autorización expresa.',
      ],
    },
    {
      id: 'privacidad',
      title: '2. Política de privacidad',
      paragraphs: [
        'Tratamos tus datos personales con la única finalidad de gestionar tu consulta, preparar tu pedido y mantener la comunicación necesaria para completarlo. La base jurídica es la ejecución de la relación comercial y tu consentimiento al enviarnos el mensaje.',
      ],
      bullets: [
        'Datos que recogemos: nombre, teléfono, correo electrónico, dirección de entrega y notas del pedido.',
        'Finalidad: gestión de pedidos, envíos, atención al cliente y, si lo aceptas, comunicaciones comerciales.',
        'Conservación: durante el tiempo necesario para la relación comercial y los plazos legales aplicables.',
        'Destinatarios: empresas de transporte y proveedores de pago estrictamente necesarios para completar el pedido.',
        'Derechos: puedes solicitar acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a hola@fanbarberia.es.',
      ],
    },
    {
      id: 'cookies',
      title: '3. Cookies y almacenamiento local',
      paragraphs: [
        'Esta web no utiliza cookies publicitarias ni de seguimiento de terceros. Para que la experiencia funcione utilizamos el almacenamiento local del navegador (localStorage), que guarda tu cesta, tu lista de favoritos y los datos de envío que hayas decidido recordar.',
        'Esta información permanece en tu dispositivo y puedes eliminarla en cualquier momento desde los ajustes de tu navegador o vaciando la cesta y los favoritos desde la propia web.',
      ],
    },
    {
      id: 'compras',
      title: '4. Condiciones de compra',
      paragraphs: [
        'Este catálogo muestra los precios de venta con IVA incluido. Los gastos de envío se calculan según el destino y se confirman por WhatsApp antes de cerrar la compra. Una vez recibido tu mensaje, confirmamos disponibilidad, método de pago y plazo de entrega.',
        'La web no realiza cobros automáticos. El pago se realiza por Bizum, transferencia bancaria o enlace de pago seguro con tarjeta, siempre después de la confirmación por nuestra parte.',
        'Nos reservamos el derecho de cancelar un pedido si detectamos un error manifiesto en el precio, falta de stock o indicios de fraude, informando al cliente y devolviendo cualquier importe abonado.',
      ],
    },
    {
      id: 'envios',
      title: '5. Envíos y entregas',
      paragraphs: [
        'Preparamos los pedidos en un plazo de 24 horas laborables desde la confirmación del pago. La entrega en península suele completarse en 24/48 horas adicionales con seguimiento.',
        'El importe del envío depende del destino y del tamaño del pedido; te lo confirmamos por WhatsApp antes de cerrar la compra. Baleares, Canarias, Ceuta y Melilla pueden tener plazos y tarifas diferentes.',
        'Si el transportista no consigue entregar el paquete, se dejará aviso y se acordará una nueva entrega. Los gastos derivados de una dirección incorrecta facilitada por el cliente podrían repercutirse.',
      ],
    },
    {
      id: 'devoluciones',
      title: '6. Devoluciones y desistimiento',
      paragraphs: [
        'Como consumidor dispones de 14 días naturales desde la recepción para ejercer el derecho de desistimiento, sin necesidad de justificación.',
        'Por motivos de higiene y seguridad, los productos de perfumería, cosmética y cuidado personal deben devolverse sin abrir, con el precinto original intacto y en perfecto estado. No se aceptan devoluciones de productos abiertos o usados salvo defecto de fabricación.',
        'Para iniciar una devolución escríbenos por WhatsApp o a hola@fanbarberia.es indicando tu número de pedido. Te indicaremos la forma de envío. El reembolso se realiza por el mismo método de pago en un plazo máximo de 14 días desde la recepción del producto devuelto.',
      ],
    },
    {
      id: 'responsabilidad',
      title: '7. Responsabilidad y garantías',
      paragraphs: [
        'Todos los productos ofrecidos son originales y proceden de distribuidores autorizados. Si recibes un producto defectuoso o distinto al solicitado, contacta con nosotros y lo solucionaremos lo antes posible.',
        'Las descripciones, notas olfativas e imágenes son orientativas. El resultado de un perfume depende de la piel, la temperatura y el uso. Si tienes dudas, te recomendamos consultarnos antes de comprar.',
        'La web puede contener enlaces a sitios de terceros. No nos hacemos responsables de sus contenidos ni de sus políticas de privacidad.',
      ],
    },
    {
      id: 'ley',
      title: '8. Legislación aplicable',
      paragraphs: [
        'Estas condiciones se rigen por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales del domicilio del consumidor, conforme a la normativa de consumo vigente.',
        'Si detectas cualquier error en la web o quieres plantear una reclamación, escríbenos antes de acudir a otras vías: intentaremos resolverlo de forma directa y rápida.',
      ],
    },
  ];
}
