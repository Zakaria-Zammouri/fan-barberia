import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { UiService } from '../../core/services/ui.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { ProductCard } from '../../shared/product-card/product-card';

@Component({
  selector: 'app-wishlist',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProductCard, RevealDirective],
  template: `
    <section class="page-head">
      <div class="container page-head__inner">
        <nav class="crumbs" aria-label="Migas de pan">
          <a routerLink="/">Inicio</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Favoritos</span>
        </nav>
        <h1 class="display display--sm">Tus favoritos</h1>
        <p class="lead">
          Guarda aquí las fragancias y esenciales que te enamoran. Los conservamos en
          este dispositivo para cuando vuelvas.
        </p>
      </div>
    </section>

    <section class="container wishlist">
      @if (wishlist.products().length === 0) {
        <div class="empty">
          <svg class="icon" aria-hidden="true"><use href="#i-heart"></use></svg>
          <h2>Aún no tienes favoritos</h2>
          <p class="text-muted">
            Pulsa el corazón de cualquier producto para guardarlo y compararlo con calma
            más tarde.
          </p>
          <a routerLink="/tienda" class="btn">
            Descubrir la colección
            <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg>
          </a>
        </div>
      } @else {
        <div class="wishlist__bar" appReveal>
          <p>
            <strong>{{ wishlist.count() }}</strong>
            {{ wishlist.count() === 1 ? 'producto guardado' : 'productos guardados' }}
          </p>
          <button type="button" class="wishlist__clear" (click)="clear()">
            <svg class="icon" aria-hidden="true"><use href="#i-trash"></use></svg>
            Vaciar favoritos
          </button>
        </div>

        <div class="grid grid-4">
          @for (product of wishlist.products(); track product.id) {
            <app-product-card [product]="product" appReveal />
          }
        </div>

        <div class="wishlist__foot" appReveal>
          <p>¿Te decides? Puedes pedir cualquiera de ellos por WhatsApp y te asesoramos.</p>
          <a routerLink="/tienda" class="link-arrow">
            Seguir explorando
            <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg>
          </a>
        </div>
      }
    </section>
  `,
  styles: `
    .wishlist {
      padding-block: clamp(2rem, 4vw, 3.5rem) clamp(4rem, 7vw, 6rem);
    }

    .wishlist__bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--line);
      font-size: 0.8rem;
      color: var(--muted);
    }

    .wishlist__bar strong {
      color: var(--ink);
    }

    .wishlist__clear {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      color: var(--muted);
      font-size: 0.7rem;
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .wishlist__clear:hover {
      color: var(--danger);
    }

    .wishlist__clear .icon {
      width: 14px;
      height: 14px;
    }

    .wishlist__foot {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 1px solid var(--line);
    }

    .wishlist__foot p {
      color: var(--muted);
      font-size: 0.8rem;
    }

    .wishlist__foot .link-arrow {
      font-size: 0.66rem;
    }
  `,
})
export class WishlistPage {
  readonly wishlist = inject(WishlistService);
  private readonly ui = inject(UiService);

  clear(): void {
    if (window.confirm('¿Quieres vaciar tu lista de favoritos?')) {
      this.wishlist.clear();
      this.ui.showToast('Lista de favoritos vaciada.', 'info');
    }
  }
}
