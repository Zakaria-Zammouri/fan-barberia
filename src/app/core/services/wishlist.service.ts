import { computed, effect, Injectable, signal } from '@angular/core';
import { PRODUCTS } from '../data/products';
import { Product } from '../models/product';

const STORAGE_KEY = 'fan-wishlist-v1';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private readonly _ids = signal<string[]>(this.restore());

  readonly ids = this._ids.asReadonly();
  readonly count = computed(() => this._ids().length);
  readonly products = computed<Product[]>(() =>
    this._ids()
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p)),
  );

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this._ids()));
      } catch {
        // Ignore storage failures.
      }
    });
  }

  has(id: string): boolean {
    return this._ids().includes(id);
  }

  toggle(id: string): boolean {
    const exists = this.has(id);
    this._ids.update((ids) =>
      exists ? ids.filter((item) => item !== id) : [...ids, id],
    );
    return !exists;
  }

  remove(id: string): void {
    this._ids.update((ids) => ids.filter((item) => item !== id));
  }

  clear(): void {
    this._ids.set([]);
  }

  private restore(): string[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(
        (id): id is string =>
          typeof id === 'string' && PRODUCTS.some((p) => p.id === id),
      );
    } catch {
      return [];
    }
  }
}
