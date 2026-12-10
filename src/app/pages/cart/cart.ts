import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { CartService } from '../../core/services/cart.service';
import { UiService } from '../../core/services/ui.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { euro } from '../../core/utils/format';

const PROVINCES = [
  'A Coruña',
  'Álava',
  'Albacete',
  'Alicante',
  'Almería',
  'Asturias',
  'Ávila',
  'Badajoz',
  'Barcelona',
  'Burgos',
  'Cáceres',
  'Cádiz',
  'Cantabria',
  'Castellón',
  'Ceuta',
  'Ciudad Real',
  'Córdoba',
  'Cuenca',
  'Girona',
  'Granada',
  'Guadalajara',
  'Guipúzcoa',
  'Huelva',
  'Huesca',
  'Islas Baleares',
  'Jaén',
  'La Rioja',
  'Las Palmas',
  'León',
  'Lleida',
  'Lugo',
  'Madrid',
  'Málaga',
  'Melilla',
  'Murcia',
  'Navarra',
  'Ourense',
  'Palencia',
  'Pontevedra',
  'Salamanca',
  'Santa Cruz de Tenerife',
  'Segovia',
  'Sevilla',
  'Soria',
  'Tarragona',
  'Teruel',
  'Toledo',
  'Valencia',
  'Valladolid',
  'Vizcaya',
  'Zamora',
  'Zaragoza',
];

@Component({
  selector: 'app-cart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ReactiveFormsModule, RevealDirective],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class CartPage {
  readonly cart = inject(CartService);
  private readonly whatsapp = inject(WhatsappService);
  private readonly ui = inject(UiService);
  private readonly fb = inject(FormBuilder);

  readonly formatPrice = euro;

  readonly provinces = PROVINCES;
  readonly submitted = signal(false);
  readonly orderSent = signal(false);
  readonly lastLink = signal('');

  readonly orderNumber = computed(() => {
    const now = new Date();
    const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate(),
    ).padStart(2, '0')}`;
    const random = Math.floor(1000 + Math.random() * 9000);
    return `FAN-${stamp}-${random}`;
  });

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    phone: [
      '',
      [Validators.required, Validators.pattern(/^(\+?34)?[\s.-]?[6-9]\d{2}[\s.-]?\d{2}[\s.-]?\d{2}[\s.-]?\d{2}$/)],
    ],
    email: ['', [Validators.email]],
    address: ['', [Validators.required, Validators.minLength(5)]],
    postalCode: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
    city: ['', [Validators.required]],
    province: ['', [Validators.required]],
    notes: [''],
    privacy: [false, [Validators.requiredTrue]],
  });

  constructor() {
    const saved = this.restoreCustomer();
    if (saved) {
      this.form.patchValue(saved);
    }
  }

  isInvalid(control: AbstractControl): boolean {
    return control.invalid && (control.touched || this.submitted());
  }

  increment(id: string): void {
    this.cart.increment(id);
  }

  decrement(id: string): void {
    this.cart.decrement(id);
  }

  remove(id: string): void {
    this.cart.remove(id);
    this.ui.showToast('Producto eliminado de la cesta.', 'info');
  }

  clear(): void {
    if (window.confirm('¿Quieres vaciar por completo tu cesta?')) {
      this.cart.clear();
      this.ui.showToast('Tu cesta se ha vaciado.', 'info');
    }
  }

  consult(): void {
    this.whatsapp.open(this.whatsapp.cartLink(this.cart.detailed()));
  }

  submit(): void {
    this.submitted.set(true);

    if (this.cart.detailed().length === 0) {
      this.ui.showToast('Tu cesta está vacía. Añade algún producto primero.', 'error');
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.ui.showToast('Revisa los campos marcados antes de continuar.', 'error');
      const firstInvalid = document.querySelector<HTMLElement>(
        'form .ng-invalid[formcontrolname], form input.ng-invalid, form select.ng-invalid',
      );
      firstInvalid?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstInvalid?.focus({ preventScroll: true });
      return;
    }

    const value = this.form.getRawValue();
    this.saveCustomer(value);

    const link = this.whatsapp.orderLink(this.cart.detailed(), {
      name: value.name,
      phone: value.phone,
      email: value.email || undefined,
      address: value.address,
      city: value.city,
      postalCode: value.postalCode,
      province: value.province,
      notes: value.notes || undefined,
    });

    this.whatsapp.open(link);
    this.lastLink.set(link);
    this.orderSent.set(true);
    this.ui.showToast('Pedido preparado. Confírmalo en la conversación de WhatsApp.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  finish(): void {
    this.cart.clear();
    this.orderSent.set(false);
    this.submitted.set(false);
    this.form.reset({ privacy: false });
    this.ui.showToast('Gracias por tu pedido. ¡Hasta la próxima!');
  }

  private saveCustomer(value: {
    name: string;
    phone: string;
    email: string;
    address: string;
    postalCode: string;
    city: string;
    province: string;
  }): void {
    try {
      localStorage.setItem(
        'fan-customer-v1',
        JSON.stringify({
          name: value.name,
          phone: value.phone,
          email: value.email,
          address: value.address,
          postalCode: value.postalCode,
          city: value.city,
          province: value.province,
        }),
      );
    } catch {
      // Optional convenience only.
    }
  }

  private restoreCustomer(): Partial<{
    name: string;
    phone: string;
    email: string;
    address: string;
    postalCode: string;
    city: string;
    province: string;
  }> | null {
    try {
      const raw = localStorage.getItem('fan-customer-v1');
      if (!raw) {
        return null;
      }
      const parsed: unknown = JSON.parse(raw);
      return typeof parsed === 'object' && parsed !== null
        ? (parsed as Record<string, string>)
        : null;
    } catch {
      return null;
    }
  }
}
