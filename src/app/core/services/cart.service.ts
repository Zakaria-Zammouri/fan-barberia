import { computed, effect, Injectable, signal } from '@angular/core';
import { CartLine, DetailedCartLine } from '../models/product';
import { PRODUCTS } from '../data/products';

const STORAGE_KEY = 'fan-cart-v1';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _lines = signal<CartLine[]>(this.restore());

  readonly lines = this._lines.asReadonly();

  readonly detailed = computed<DetailedCartLine[]>(() =>
    this._lines()
      .map((line) => {
        const product = PRODUCTS.find((p) => p.id === line.id);
        if (!product) {
          return null;
        }
        return {
          ...product,
          qty: line.qty,
        };
      })
      .filter((line): line is DetailedCartLine => Boolean(line)),
  );

  readonly count = computed(() =>
    this.detailed().reduce((total, line) => total + line.qty, 0),
  );

  readonly subtotal = computed(() =>
    this.detailed().reduce((total, line) => total + line.price * line.qty, 0),
  );

  constructor() {
    effect(() => {
      const lines = this._lines();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
      } catch {
        // Storage can be unavailable in private mode; the cart still works in memory.
      }
    });
  }

  add(id: string, qty = 1): void {
    if (!PRODUCTS.some((p) => p.id === id)) {
      return;
    }
    const amount = Math.max(1, Math.floor(qty));
    this._lines.update((lines) => {
      const existing = lines.find((line) => line.id === id);
      if (existing) {
        return lines.map((line) =>
          line.id === id ? { ...line, qty: Math.min(99, line.qty + amount) } : line,
        );
      }
      return [...lines, { id, qty: amount }];
    });
  }

  setQty(id: string, qty: number): void {
    const amount = Math.max(0, Math.min(99, Math.floor(qty)));
    if (amount === 0) {
      this.remove(id);
      return;
    }
    this._lines.update((lines) =>
      lines.map((line) => (line.id === id ? { ...line, qty: amount } : line)),
    );
  }

  increment(id: string): void {
    const line = this._lines().find((l) => l.id === id);
    if (line) {
      this.setQty(id, line.qty + 1);
    }
  }

  decrement(id: string): void {
    const line = this._lines().find((l) => l.id === id);
    if (line) {
      this.setQty(id, line.qty - 1);
    }
  }

  remove(id: string): void {
    this._lines.update((lines) => lines.filter((line) => line.id !== id));
  }

  clear(): void {
    this._lines.set([]);
  }

  qtyOf(id: string): number {
    return this._lines().find((line) => line.id === id)?.qty ?? 0;
  }

  private restore(): CartLine[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed
        .filter(
          (line): line is CartLine =>
            typeof line === 'object' &&
            line !== null &&
            typeof (line as CartLine).id === 'string' &&
            typeof (line as CartLine).qty === 'number' &&
            (line as CartLine).qty > 0 &&
            PRODUCTS.some((p) => p.id === (line as CartLine).id),
        )
        .map((line) => ({
          id: line.id,
          qty: Math.min(99, Math.max(1, Math.floor(line.qty))),
        }));
    } catch {
      return [];
    }
  }
}
