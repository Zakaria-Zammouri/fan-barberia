import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-brand-mark',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      class="brand-mark"
      viewBox="0 0 100 100"
      role="img"
      aria-label="Emblema FAN Barbería"
    >
      <circle cx="50" cy="50" r="47.5" fill="none" stroke="currentColor" stroke-width="1.3" />
      <circle cx="50" cy="50" r="42.5" fill="none" stroke="#c8a45e" stroke-width="0.7" opacity="0.9" />

      <g>
        <rect x="44.5" y="13" width="11" height="2.4" rx="1.2" fill="#c8a45e" />
        <rect x="46" y="15.4" width="8" height="15" rx="4" fill="currentColor" />
        <path d="M46 18.5 54 15.4M46 22 54 18.9M46 25.5 54 22.4M46 29 54 25.9" stroke="#17130d" stroke-width="1.2" opacity="0.85" />
        <rect x="44.5" y="30.4" width="11" height="2.4" rx="1.2" fill="#c8a45e" />
      </g>

      <g fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round">
        <circle cx="20.5" cy="46.5" r="2.8" />
        <circle cx="20.5" cy="55.5" r="2.8" />
        <path d="M23 47.8 33 56M23 54.2 33 46" />
        <circle cx="79.5" cy="46.5" r="2.8" />
        <circle cx="79.5" cy="55.5" r="2.8" />
        <path d="M77 47.8 67 56M77 54.2 67 46" />
      </g>

      <text
        x="50"
        y="61"
        text-anchor="middle"
        fill="currentColor"
        font-family="Georgia, 'Times New Roman', serif"
        font-size="27"
        letter-spacing="2.4"
      >FAN</text>

      <text
        x="50.5"
        y="73.5"
        text-anchor="middle"
        fill="currentColor"
        font-family="Manrope, 'Segoe UI', sans-serif"
        font-size="7.4"
        font-weight="600"
        letter-spacing="2.9"
      >BARBERÍA</text>

      <rect x="37" y="79" width="26" height="0.9" fill="#c8a45e" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-block;
      line-height: 0;
    }

    .brand-mark {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
  `,
})
export class BrandMark {}
