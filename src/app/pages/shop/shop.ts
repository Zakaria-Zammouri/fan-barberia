import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { Product, CategoryId } from '../../core/models/product';
import { CatalogService } from '../../core/services/catalog.service';
import { UiService } from '../../core/services/ui.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { normalizeText } from '../../core/utils/format';
import { ProductCard } from '../../shared/product-card/product-card';

type SortKey = 'relevancia' | 'novedades' | 'valoracion';

interface SortOption {
  value: SortKey;
  label: string;
}

@Component({
  selector: 'app-shop',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProductCard, RevealDirective],
  templateUrl: './shop.html',
  styleUrl: './shop.scss',
})
export class ShopPage {
  private readonly catalog = inject(CatalogService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly ui = inject(UiService);
  private readonly whatsapp = inject(WhatsappService);
  private readonly destroyRef = inject(DestroyRef);

  readonly categories = this.catalog.categories;
  readonly brands = this.catalog.brands;
  readonly sortOptions: SortOption[] = [
    { value: 'relevancia', label: 'Relevancia' },
    { value: 'novedades', label: 'Novedades' },
    { value: 'valoracion', label: 'Mejor valorados' },
  ];
  readonly pageSize = 12;

  readonly activeCategory = signal<CategoryId | 'todos'>('todos');
  readonly query = signal('');
  readonly activeBrands = signal<string[]>([]);
  readonly sort = signal<SortKey>('relevancia');
  readonly visible = signal(this.pageSize);
  readonly filtersOpen = signal(false);

  readonly activeCategoryInfo = computed(() => {
    const id = this.activeCategory();
    return id === 'todos' ? null : this.catalog.getCategory(id) ?? null;
  });

  readonly title = computed(() => this.activeCategoryInfo()?.name ?? 'Toda la colección');
  readonly tagline = computed(
    () => this.activeCategoryInfo()?.tagline ?? 'Perfumería árabe & barbería de autor',
  );
  readonly description = computed(
    () =>
      this.activeCategoryInfo()?.description ??
      'Perfumes de alta estela, colonias frescas y esenciales de styling, cabello, barba y afeitado. Todo lo que necesitas para tu ritual, seleccionado con criterio.',
  );

  readonly counts = computed(() => {
    const map = new Map<string, number>();
    map.set('todos', this.catalog.products.length);
    for (const category of this.catalog.categories) {
      map.set(
        category.id,
        this.catalog.products.filter((p) => p.category === category.id).length,
      );
    }
    return map;
  });

  readonly hasActiveFilters = computed(
    () => this.activeBrands().length > 0 || this.sort() !== 'relevancia',
  );

  readonly results = computed<Product[]>(() => {
    const category = this.activeCategory();
    const term = normalizeText(this.query());
    const words = term.split(/\s+/).filter(Boolean);
    const brands = this.activeBrands();

    const filtered = this.catalog.products.filter((product) => {
      if (category !== 'todos' && product.category !== category) {
        return false;
      }
      if (brands.length > 0 && !brands.includes(product.brand)) {
        return false;
      }
      if (words.length > 0) {
        const cat = this.catalog.getCategory(product.category);
        const haystack = normalizeText(
          [
            product.name,
            product.brand,
            product.shortDescription,
            product.description,
            product.size,
            cat?.name ?? '',
          ].join(' '),
        );
        if (!words.every((word) => haystack.includes(word))) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...filtered];
    switch (this.sort()) {
      case 'novedades':
        sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
        break;
      case 'valoracion':
        sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      default: {
        // Los destacados respetan el orden curado del catálogo; el resto, las reseñas.
        const curatedOrder = new Map(this.catalog.products.map((p, i) => [p.id, i]));
        const position = (p: Product) => curatedOrder.get(p.id) ?? 0;
        sorted.sort(
          (a, b) =>
            Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
            (a.featured && b.featured ? position(a) - position(b) : 0) ||
            b.reviews - a.reviews,
        );
      }
    }
    return sorted;
  });

  readonly visibleResults = computed(() => this.results().slice(0, this.visible()));
  readonly hasMore = computed(() => this.results().length > this.visible());

  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const category = params.get('categoria');
      const valid =
        category && this.catalog.getCategory(category)
          ? (category as CategoryId)
          : 'todos';
      this.activeCategory.set(valid);

      const q = params.get('q') ?? '';
      this.query.set(q);

      const order = params.get('orden');
      if (order === 'novedades') {
        this.sort.set('novedades');
      }

      this.visible.set(this.pageSize);
    });
  }

  get waLink(): string {
    return this.whatsapp.consultationLink();
  }

  setCategory(id: CategoryId | 'todos'): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { categoria: id === 'todos' ? null : id, q: null },
      queryParamsHandling: 'merge',
    });
    this.visible.set(this.pageSize);
    this.filtersOpen.set(false);
  }

  clearQuery(): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: null },
      queryParamsHandling: 'merge',
    });
  }

  toggleBrand(brand: string): void {
    this.activeBrands.update((brands) =>
      brands.includes(brand) ? brands.filter((b) => b !== brand) : [...brands, brand],
    );
    this.visible.set(this.pageSize);
  }

  isBrandActive(brand: string): boolean {
    return this.activeBrands().includes(brand);
  }

  setSort(event: Event): void {
    this.sort.set((event.target as HTMLSelectElement).value as SortKey);
    this.visible.set(this.pageSize);
  }

  clearAll(): void {
    this.activeBrands.set([]);
    this.sort.set('relevancia');
    this.visible.set(this.pageSize);
    void this.router.navigate(['/tienda']);
  }

  loadMore(): void {
    this.visible.update((value) => value + this.pageSize);
  }

  toggleFilters(): void {
    this.filtersOpen.update((open) => !open);
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.query.set(value);
    this.visible.set(this.pageSize);
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: value.trim() || null },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  askHelp(): void {
    this.ui.showToast('Abriendo WhatsApp con tu asesoría personalizada…', 'info');
    this.whatsapp.open(this.whatsapp.consultationLink());
  }
}
