import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { Product } from '../../core/models/product';
import { CatalogService } from '../../core/services/catalog.service';
import { CartService } from '../../core/services/cart.service';
import { UiService } from '../../core/services/ui.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { euro } from '../../core/utils/format';
import { ProductCard } from '../../shared/product-card/product-card';

type PanelId = 'descripcion' | 'notas' | 'envio';

@Component({
  selector: 'app-product-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProductCard, RevealDirective],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetailPage {
  readonly id = input.required<string>();

  private readonly catalog = inject(CatalogService);
  private readonly cart = inject(CartService);
  private readonly wishlist = inject(WishlistService);
  private readonly whatsapp = inject(WhatsappService);
  private readonly ui = inject(UiService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly product = computed<Product | undefined>(() => this.catalog.getById(this.id()));
  readonly formatPrice = euro;
  readonly categoryName = computed(() => {
    const product = this.product();
    return product ? this.catalog.getCategory(product.category)?.name ?? '' : '';
  });
  readonly related = computed(() => {
    const product = this.product();
    return product ? this.catalog.related(product, 4) : [];
  });
  readonly inWishlist = computed(() => {
    const product = this.product();
    return product ? this.wishlist.has(product.id) : false;
  });

  readonly qty = signal(1);
  readonly activeImage = signal(0);
  readonly openPanel = signal<PanelId>('descripcion');
  readonly notesRows = computed(() => {
    const notes = this.product()?.notes;
    if (!notes) {
      return [];
    }
    return [
      { label: 'Salida', value: notes.top },
      { label: 'Corazón', value: notes.heart },
      { label: 'Fondo', value: notes.base },
    ];
  });

  constructor() {
    effect(() => {
      const product = this.product();
      if (!product) {
        this.title.setTitle('Producto no encontrado | FAN Barbería');
        return;
      }
      this.title.setTitle(`${product.name} · ${product.brand} | FAN Barbería`);
      this.meta.updateTag({
        name: 'description',
        content: `${product.name} de ${product.brand}. ${product.shortDescription}`,
      });
      this.meta.updateTag({
        property: 'og:title',
        content: `${product.name} · ${product.brand} | FAN Barbería`,
      });
      this.meta.updateTag({ property: 'og:description', content: product.shortDescription });
      this.meta.updateTag({ property: 'og:image', content: product.image });
      this.qty.set(1);
      this.activeImage.set(0);
    });
  }

  get gallery(): string[] {
    const product = this.product();
    if (!product) {
      return [];
    }
    return product.gallery.length > 0 ? product.gallery : [product.image];
  }

  changeQty(delta: number): void {
    this.qty.update((value) => Math.min(99, Math.max(1, value + delta)));
  }

  selectImage(index: number): void {
    this.activeImage.set(index);
  }

  addToCart(): void {
    const product = this.product();
    if (!product) {
      return;
    }
    this.cart.add(product.id, this.qty());
    this.ui.showToast(`${product.name} × ${this.qty()} añadido a tu cesta.`);
    this.ui.openCart();
  }

  toggleWishlist(): void {
    const product = this.product();
    if (!product) {
      return;
    }
    const added = this.wishlist.toggle(product.id);
    this.ui.showToast(
      added ? `${product.name} guardado en favoritos.` : `${product.name} eliminado de favoritos.`,
      added ? 'success' : 'info',
    );
  }

  openWhatsapp(): void {
    const product = this.product();
    if (!product) {
      return;
    }
    const message = [
      '¡Hola FAN Barbería! 👋',
      '',
      'Quiero pedir este producto:',
      `*${product.name}* — ${product.brand}`,
      `Formato: ${product.size}`,
      `Cantidad: ${this.qty()}`,
      `Precio: ${euro(product.price)}`,
      `Referencia: ${product.sku}`,
      '',
      '¿Me confirmáis disponibilidad, gastos de envío y forma de pago? ¡Gracias!',
    ].join('\n');
    this.whatsapp.open(this.whatsapp.link(message));
  }

  togglePanel(panel: PanelId): void {
    this.openPanel.update((current) => (current === panel ? 'descripcion' : panel));
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
