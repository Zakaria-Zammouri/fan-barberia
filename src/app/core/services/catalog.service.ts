import { Injectable } from '@angular/core';
import {
  BRANDS,
  CATEGORIES,
  FEATURED_IDS,
  PRODUCTS,
} from '../data/products';
import { Category, Product } from '../models/product';
import { normalizeText } from '../utils/format';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  readonly products = PRODUCTS;
  readonly categories = CATEGORIES;
  readonly brands = BRANDS;
  readonly featured = FEATURED_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    (p): p is Product => Boolean(p),
  );
  readonly newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 6);

  getById(id: string | null | undefined): Product | undefined {
    if (!id) {
      return undefined;
    }
    return PRODUCTS.find((p) => p.id === id);
  }

  getCategory(id: string | null | undefined): Category | undefined {
    return CATEGORIES.find((c) => c.id === id);
  }

  related(product: Product, limit = 4): Product[] {
    const sameCategory = PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id,
    );
    const sameBrand = PRODUCTS.filter(
      (p) =>
        p.brand === product.brand &&
        p.category !== product.category &&
        p.id !== product.id,
    );
    const fillers = this.featured.filter(
      (p) => p.id !== product.id && !sameCategory.includes(p) && !sameBrand.includes(p),
    );
    return [...sameCategory, ...sameBrand, ...fillers].slice(0, limit);
  }

  search(query: string, limit = 6): Product[] {
    const term = normalizeText(query);
    if (!term) {
      return [];
    }
    const words = term.split(/\s+/).filter(Boolean);
    return PRODUCTS.filter((product) => {
      const category = this.getCategory(product.category);
      const haystack = normalizeText(
        [
          product.name,
          product.brand,
          product.shortDescription,
          product.description,
          product.size,
          category?.name ?? '',
        ].join(' '),
      );
      return words.every((word) => haystack.includes(word));
    }).slice(0, limit);
  }
}
