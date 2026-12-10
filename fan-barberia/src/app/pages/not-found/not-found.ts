import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/services/catalog.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { BrandMark } from '../../shared/brand-mark/brand-mark';

@Component({
  selector: 'app-not-found',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, BrandMark],
  template: `
    <section class="notfound">
      <div class="container notfound__inner">
        <div class="notfound__art" aria-hidden="true">
          <span class="notfound__mark"><app-brand-mark /></span>
          <span class="notfound__code">404</span>
        </div>

        <div class="notfound__copy">
          <span class="eyebrow">Página extraviada</span>
          <h1 class="display">Aquí no hay<br /><em>nada que peinar</em></h1>
          <p class="lead">
            La página que buscas no existe o ha cambiado de sitio. No pasa nada: la
            colección sigue donde siempre.
          </p>

          <div class="notfound__actions">
            <a routerLink="/" class="btn btn--lg">
              Volver al inicio
              <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg>
            </a>
            <a routerLink="/tienda" class="btn btn--outline btn--lg">Ver la tienda</a>
          </div>

          <div class="notfound__links">
            <span>Quizá buscabas:</span>
            @for (product of suggestions; track product.id) {
              <a [routerLink]="['/producto', product.id]">{{ product.name }}</a>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .notfound {
      display: grid;
      place-items: center;
      min-height: calc(100vh - var(--header-h) - 220px);
      padding-block: clamp(3rem, 7vw, 6rem);
      background:
        radial-gradient(60rem 40rem at 85% 10%, rgba(200, 164, 94, 0.18), transparent 62%),
        var(--cream);
    }

    .notfound__inner {
      display: grid;
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
      align-items: center;
      gap: clamp(2rem, 5vw, 5rem);
    }

    .notfound__art {
      position: relative;
      display: grid;
      place-items: center;
      aspect-ratio: 1;
    }

    .notfound__mark {
      display: block;
      width: 58%;
      color: var(--ink);
      opacity: 0.9;
    }

    .notfound__code {
      position: absolute;
      bottom: 4%;
      right: 4%;
      font-family: var(--font-display);
      font-size: clamp(3rem, 6vw, 4.6rem);
      font-weight: 600;
      line-height: 1;
      color: var(--gold-deep);
      opacity: 0.55;
    }

    .notfound__art::before {
      content: '';
      position: absolute;
      inset: 6%;
      border: 1px solid var(--line-strong);
      border-radius: 50%;
    }

    .notfound__copy {
      display: grid;
      justify-items: start;
      gap: 1.1rem;
    }

    .notfound__copy h1 em {
      font-style: italic;
      color: var(--gold-deep);
    }

    .notfound__copy .lead {
      max-width: 50ch;
    }

    .notfound__actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.65rem;
      margin-top: 0.35rem;
    }

    .notfound__links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.35rem 0.7rem;
      margin-top: 0.75rem;
      padding-top: 1.25rem;
      border-top: 1px solid var(--line);
      font-size: 0.72rem;
      color: var(--muted);
    }

    .notfound__links a {
      font-weight: 600;
      color: var(--ink);
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .notfound__links a:hover {
      color: var(--gold-deep);
    }

    @media (max-width: 760px) {
      .notfound__inner {
        grid-template-columns: minmax(0, 1fr);
      }

      .notfound__art {
        max-width: 260px;
        margin-inline: auto;
      }

      .notfound__actions,
      .notfound__actions .btn {
        width: 100%;
      }
    }
  `,
})
export class NotFoundPage {
  private readonly catalog = inject(CatalogService);
  private readonly whatsapp = inject(WhatsappService);

  readonly suggestions = this.catalog.featured.slice(0, 3);
  readonly waLink = this.whatsapp.consultationLink();
}
