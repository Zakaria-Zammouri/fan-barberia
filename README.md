# FAN Barbería — Tienda online

Sitio e-commerce completo para **FAN Barbería**: perfumería árabe, colonias, styling, cuidado de cabello y barba. Construido con **Angular 22** (standalone, signals, SCSS) y preparado para pedidos por **WhatsApp**.

---

## Puesta en marcha

```bash
npm install
npm start
```

Abre `http://localhost:4200`.

Compilar para producción:

```bash
npm run build
```

El resultado queda en `dist/fan-barberia/browser`.

### Publicar el sitio

**Sitio en línea:** https://fanbarberia.vercel.app

El proyecto ya incluye configuración para **Netlify**, **Vercel** y **Cloudflare Pages**, además del archivo `public/_redirects` para que las rutas de Angular funcionen al recargar.

- Guía completa en francés: [`GUIDE-DEPLOIEMENT.md`](GUIDE-DEPLOIEMENT.md)
- ZIP listo para arrastrar a Netlify Drop: `dist/fan-barberia-demo-netlify.zip`

Para actualizar la versión publicada en Vercel:

```bash
npm run build
npx vercel deploy --prod --yes
```

---

## Qué incluye

- **Catálogo real de 54 productos** con 58 imágenes, descripciones en español de España, notas olfativas, características, SKU, valoraciones y tamaños.
- **Categorías**: Perfumes (15), Colonias (13), Styling (20), Cabello (7), Barba (2), Afeitado (3).
- **Marcas**: Lattafa, Afnan, Asdaaf, ANAQA.
- **Tienda** con filtros por categoría y marca; búsqueda, ordenación y carga progresiva. Los filtros se sincronizan con la URL (`/tienda?categoria=perfumes&q=khamrah&orden=novedades`).
- **Precios visibles con IVA incluido** en tarjetas, fichas, cesta y resumen; los gastos de envío se confirman por WhatsApp.
- **Ficha de producto** con galería, pirámide olfativa, pestañas de información, cantidad, añadir a la cesta, pedido directo por WhatsApp y productos relacionados.
- **Cesta** persistente (`localStorage`) con control de cantidades y checkout validado.
- **Favoritos** persistentes.
- **Checkout por WhatsApp**: formulario español validado (nombre, teléfono, email, dirección, CP, ciudad, provincia, privacidad). Genera un mensaje de pedido completo y abre el chat con FAN.
- **Buscador global** (Ctrl/Cmd + K).
- **Páginas** de inicio, tienda, producto, cesta, favoritos, historia, contacto, legal y 404.
- **Diseño responsive** con identidad de barbería de lujo: tinta, crema y oro; Cormorant Garamond + Manrope.
- **SEO básico**: títulos por ruta, meta description, Open Graph, JSON-LD de tienda, `lang="es"`.
- **Accesibilidad**: navegación por teclado, foco visible, etiquetas ARIA, enlace de salto al contenido y contraste cuidado.

---

## Pedidos por WhatsApp

Todos los botones de compra y consulta apuntan a:

**+34 603 26 79 64** → `https://wa.me/34603267964`

Atención **24 h / 24 h**, todos los días. Instagram: [@fan_barberia](https://www.instagram.com/fan_barberia?avpt=d25rNXkxb3o0M29h).

La web **no cobra online**. Los precios se muestran con IVA incluido; los gastos de envío, el pago (Bizum, transferencia o enlace seguro) y la entrega se confirman por WhatsApp.

### Cambiar el número o el Instagram

Edita `src/app/core/services/whatsapp.service.ts`:

```ts
export const WHATSAPP_NUMBER = '34603267964';
export const WHATSAPP_DISPLAY = '+34 603 26 79 64';
export const INSTAGRAM_URL = 'https://www.instagram.com/fan_barberia?avpt=d25rNXkxb3o0M29h';
```

---

## Personalización rápida

| Qué | Dónde |
| --- | --- |
| Productos, textos e imágenes | `src/app/core/data/products.ts` |
| Colores, tipografía y estilos globales | `src/styles.scss` |
| Cabecera, menú, footer y buscador | `src/app/app.html` + `app.scss` |
| Imágenes de producto | `public/images/products/` |
| Logotipo / imagen de perfil | `public/images/brand/fan-barberia-profile.svg`, `public/favicon.svg` |
| Datos de contacto y FAQ | `src/app/pages/contact/contact.ts` |
| Textos legales | `src/app/pages/legal/legal.ts` |
| Horario y enlaces de contacto | `src/app/pages/contact/contact.ts` |

### Imagen de perfil

El logotipo de FAN se ha recreado como **SVG vectorial** en `public/images/brand/fan-barberia-profile.svg` y se usa como favicon e imagen de marca. Si quieres usar la fotografía original de los frascos FAN:

1. Guarda la imagen como `public/images/brand/fan-barberia-profile.jpg`.
2. Sustituye las referencias al SVG en `src/index.html` (favicon/OG) y en el componente `brand-mark` si quieres mostrarla en la cabecera.

### Correo de contacto

El correo usado en contacto y textos legales es `hola@fanbarberia.es`. Cámbialo en:

- `src/app/pages/contact/contact.ts`
- `src/app/pages/legal/legal.ts`

---

## Estructura

```
src/
  app/
    core/
      data/products.ts        # catálogo completo
      models/product.ts
      services/               # catálogo, cesta, favoritos, WhatsApp, UI
      utils/format.ts
      directives/reveal.directive.ts
    shared/
      brand-mark/             # emblema FAN en SVG
      product-card/
      cart-drawer/
      toast/
    pages/
      home/ shop/ product-detail/ cart/
      wishlist/ about/ contact/ legal/ not-found/
    app.ts / app.html / app.scss
    app.config.ts
    app.routes.ts
  styles.scss                 # sistema de diseño
  index.html                  # metadatos, fuentes, iconos SVG
public/
  images/products/            # 58 imágenes
  images/brand/               # imagen de marca
```

---

## Notas

- Los datos de la cesta, favoritos y datos de envío se guardan solo en el navegador (`fan-cart-v1`, `fan-wishlist-v1`, `fan-customer-v1`). No hay backend.
- El boletín de la portada es demostrativo: muestra confirmación sin enviar datos a ningún servidor.
- Las valoraciones y número de reseñas son contenido de escaparate; sustitúyelas por reseñas reales cuando las tengas.
- Antes de publicar, revisa los textos legales con un asesor y añade los datos fiscales reales (razón social, NIF, domicilio).
