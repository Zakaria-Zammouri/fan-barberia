import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { UiService } from '../../core/services/ui.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { euro } from '../../core/utils/format';

@Component({
  selector: 'app-cart-drawer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './cart-drawer.html',
  styleUrl: './cart-drawer.scss',
})
export class CartDrawer {
  readonly cart = inject(CartService);
  readonly ui = inject(UiService);
  readonly formatPrice = euro;
  private readonly whatsapp = inject(WhatsappService);

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.ui.cartOpen()) {
      this.ui.closeCart();
    }
  }

  consult(): void {
    this.whatsapp.open(this.whatsapp.cartLink(this.cart.detailed()));
  }

  clear(): void {
    if (window.confirm('¿Quieres vaciar por completo tu cesta?')) {
      this.cart.clear();
      this.ui.showToast('Tu cesta se ha vaciado.', 'info');
    }
  }
}
