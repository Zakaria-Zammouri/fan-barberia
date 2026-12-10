import {
  ChangeDetectionStrategy,
  Component,
  computed,
  HostListener,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CatalogService } from './core/services/catalog.service';
import { CartService } from './core/services/cart.service';
import { UiService } from './core/services/ui.service';
import { INSTAGRAM_URL, WhatsappService } from './core/services/whatsapp.service';
import { WishlistService } from './core/services/wishlist.service';
import { euro } from './core/utils/format';
import { CartDrawer } from './shared/cart-drawer/cart-drawer';
import { BrandMark } from './shared/brand-mark/brand-mark';
import { Toast } from './shared/toast/toast';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    CartDrawer,
    BrandMark,
    Toast,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly ui = inject(UiService);
  readonly cart = inject(CartService);
  readonly wishlist = inject(WishlistService);
  private readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);
  private readonly whatsapp = inject(WhatsappService);

  readonly searchQuery = signal('');
  readonly searchResults = computed(() =>
    this.catalog.search(this.searchQuery(), 5),
  );
  readonly scrolled = signal(false);
  readonly year = new Date().getFullYear();
  readonly waLink = this.whatsapp.consultationLink();
  readonly phoneDisplay = this.whatsapp.phoneDisplay;
  readonly instagramLink = INSTAGRAM_URL;

  readonly popularSearches = ['Khamrah', 'Yara', 'Cera', 'Barba', 'Colonia'];
  readonly formatPrice = euro;

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 12);
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.openSearch();
    }
    if (event.key === 'Escape') {
      if (this.ui.searchOpen()) {
        this.closeSearch();
      }
      if (this.ui.menuOpen()) {
        this.ui.closeMenu();
      }
    }
  }

  openSearch(): void {
    this.ui.openSearch();
    setTimeout(() => {
      const input = document.getElementById('site-search') as HTMLInputElement | null;
      input?.focus();
    }, 80);
  }

  closeSearch(): void {
    this.ui.closeSearch();
    this.searchQuery.set('');
  }

  onSearchInput(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  setQuery(term: string): void {
    this.searchQuery.set(term);
  }

  goSearch(event?: Event): void {
    event?.preventDefault();
    const query = this.searchQuery().trim();
    this.closeSearch();
    void this.router.navigate(['/tienda'], {
      queryParams: query ? { q: query } : {},
    });
  }

  openProduct(id: string): void {
    this.closeSearch();
    void this.router.navigate(['/producto', id]);
  }

  closeMenuAndSearch(): void {
    this.ui.closeMenu();
    this.ui.closeSearch();
  }
}
