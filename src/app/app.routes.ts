import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'FAN Barbería | Perfumes árabes, barba y styling en España',
    loadComponent: () => import('./pages/home/home').then((m) => m.HomePage),
  },
  {
    path: 'tienda',
    title: 'Tienda | FAN Barbería',
    loadComponent: () => import('./pages/shop/shop').then((m) => m.ShopPage),
  },
  {
    path: 'producto/:id',
    title: 'Producto | FAN Barbería',
    loadComponent: () =>
      import('./pages/product-detail/product-detail').then((m) => m.ProductDetailPage),
  },
  {
    path: 'carrito',
    title: 'Tu cesta | FAN Barbería',
    loadComponent: () => import('./pages/cart/cart').then((m) => m.CartPage),
  },
  {
    path: 'favoritos',
    title: 'Favoritos | FAN Barbería',
    loadComponent: () => import('./pages/wishlist/wishlist').then((m) => m.WishlistPage),
  },
  {
    path: 'nosotros',
    title: 'Nuestra historia | FAN Barbería',
    loadComponent: () => import('./pages/about/about').then((m) => m.AboutPage),
  },
  {
    path: 'contacto',
    title: 'Contacto | FAN Barbería',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactPage),
  },
  {
    path: 'legal',
    title: 'Información legal | FAN Barbería',
    loadComponent: () => import('./pages/legal/legal').then((m) => m.LegalPage),
  },
  {
    path: '**',
    title: 'Página no encontrada | FAN Barbería',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFoundPage),
  },
];
