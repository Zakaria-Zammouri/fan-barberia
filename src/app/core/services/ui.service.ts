import { effect, Injectable, signal } from '@angular/core';

export type ToastTone = 'success' | 'info' | 'error';

export interface ToastMessage {
  id: number;
  text: string;
  tone: ToastTone;
}

@Injectable({ providedIn: 'root' })
export class UiService {
  readonly cartOpen = signal(false);
  readonly menuOpen = signal(false);
  readonly searchOpen = signal(false);
  readonly toast = signal<ToastMessage | null>(null);

  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      const locked = this.cartOpen() || this.menuOpen();
      document.body.classList.toggle('no-scroll', locked);
    });
  }

  openCart(): void {
    this.closeMenu();
    this.closeSearch();
    this.cartOpen.set(true);
  }

  closeCart(): void {
    this.cartOpen.set(false);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
    if (this.menuOpen()) {
      this.closeSearch();
    }
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  openSearch(): void {
    this.closeMenu();
    this.searchOpen.set(true);
  }

  closeSearch(): void {
    this.searchOpen.set(false);
  }

  showToast(text: string, tone: ToastTone = 'success'): void {
    this.toast.set({ id: Date.now(), text, tone });
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.timer = setTimeout(() => this.toast.set(null), 3600);
  }
}
