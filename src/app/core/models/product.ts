export type CategoryId = 'perfumes' | 'colonias' | 'styling' | 'cabello' | 'barba' | 'afeitado';

export interface OlfactoryNotes {
  top: string;
  heart: string;
  base: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  price: number;
  oldPrice?: number;
  image: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  features: string[];
  notes?: OlfactoryNotes;
  size: string;
  sku: string;
  rating: number;
  reviews: number;
  badge?: string;
  featured?: boolean;
  isNew?: boolean;
}

export interface Category {
  id: CategoryId;
  name: string;
  tagline: string;
  description: string;
  image: string;
}

export interface CartLine {
  id: string;
  qty: number;
}

export interface DetailedCartLine extends Product {
  qty: number;
}
