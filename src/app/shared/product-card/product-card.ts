import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/services/catalog.service';
import { CartService } from '../../core/services/cart.service';
import { UiService } from '../../core/services/ui.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { Product } from '../../core/models/product';
import { euro } from '../../core/utils/format';

@Component({
  selector: 'app-product-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly formatPrice = euro;

  private readonly catalog = inject(CatalogService);
  private readonly cart = inject(CartService);
  private readonly wishlist = inject(WishlistService);
  private readonly ui = inject(UiService);

  readonly categoryName = computed(
    () => this.catalog.getCategory(this.product().category)?.name ?? '',
  );
  readonly inWishlist = computed(() => this.wishlist.has(this.product().id));

  addToCart(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.cart.add(this.product().id);
    this.ui.showToast(`${this.product().name} se ha añadido a tu cesta.`);
  }

  toggleWishlist(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    const added = this.wishlist.toggle(this.product().id);
    this.ui.showToast(
      added
        ? `${this.product().name} guardado en favoritos.`
        : `${this.product().name} eliminado de favoritos.`,
      added ? 'success' : 'info',
    );
  }
}
