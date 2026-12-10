import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UiService } from '../../core/services/ui.service';

@Component({
  selector: 'app-toast',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (ui.toast(); as toast) {
      <div
        class="toast"
        [class.toast--info]="toast.tone === 'info'"
        [class.toast--error]="toast.tone === 'error'"
        role="status"
        aria-live="polite"
      >
        <span class="toast__icon" aria-hidden="true">
          <svg class="icon">
            <use [attr.href]="toast.tone === 'info' ? '#i-sparkle' : '#i-check'"></use>
          </svg>
        </span>
        <p>{{ toast.text }}</p>
        <button type="button" (click)="ui.toast.set(null)" aria-label="Cerrar aviso">
          <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
        </button>
      </div>
    }
  `,
  styles: `
    .toast {
      position: fixed;
      left: 50%;
      bottom: 1.5rem;
      z-index: 200;
      display: flex;
      align-items: center;
      gap: 0.7rem;
      width: max-content;
      max-width: min(92vw, 440px);
      padding: 0.7rem 0.8rem 0.7rem 0.7rem;
      border: 1px solid rgba(247, 242, 232, 0.16);
      border-radius: 999px;
      background: rgba(23, 19, 13, 0.96);
      color: var(--cream);
      box-shadow: 0 18px 50px -18px rgba(0, 0, 0, 0.7);
      backdrop-filter: blur(10px);
      transform: translateX(-50%);
      animation: toastIn 0.4s var(--ease-out) both;
    }

    .toast__icon {
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      flex: none;
      border-radius: 50%;
      background: var(--gold);
      color: var(--ink);
    }

    .toast__icon .icon {
      width: 16px;
      height: 16px;
    }

    .toast p {
      font-size: 0.78rem;
      font-weight: 600;
      line-height: 1.35;
    }

    .toast button {
      display: grid;
      place-items: center;
      width: 28px;
      height: 28px;
      flex: none;
      border-radius: 50%;
      color: var(--cream);
      opacity: 0.6;
    }

    .toast button:hover {
      opacity: 1;
      background: rgba(247, 242, 232, 0.1);
    }

    .toast button .icon {
      width: 14px;
      height: 14px;
    }

    .toast--info .toast__icon {
      background: var(--cream-deep);
    }

    @keyframes toastIn {
      from {
        opacity: 0;
        transform: translate(-50%, 16px);
      }
      to {
        opacity: 1;
        transform: translate(-50%, 0);
      }
    }
  `,
})
export class Toast {
  readonly ui = inject(UiService);
}
