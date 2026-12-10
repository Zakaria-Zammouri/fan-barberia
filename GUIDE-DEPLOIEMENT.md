# Mettre FAN Barbería en ligne

> **Le site est déjà en ligne :** **https://fanbarberia.vercel.app**  
> Il est public, en HTTPS, et fonctionne sans que ton PC soit allumé.

Objectif : obtenir une **URL publique accessible 24 h/24**, sans avoir à lancer le projet sur ton PC.

Le site est **100 % statique** : pas de serveur, pas de base de données, pas de maintenance. Le panier et les favoris sont stockés dans le navigateur du visiteur, et les commandes partent vers **WhatsApp**.

## Ce qui est déjà prêt

| Élément | Emplacement |
| --- | --- |
| Version production compilée | `dist/fan-barberia/browser/` |
| Archive prête à envoyer | `dist/fan-barberia-demo-netlify.zip` (~5 Mo) |
| Redirections Angular (SPA) | `public/_redirects` |
| Configuration Netlify | `netlify.toml` |
| Configuration Vercel | `vercel.json` |

> Important : ne pas ouvrir `index.html` par double-clic (`file://`). Les routes Angular ne fonctionneraient pas. Il faut passer par une URL d'hébergement.

---

## Option 1 — Netlify Drop (recommandée, 3 minutes)

1. Ouvrir **https://app.netlify.com/drop**
2. Créer un compte gratuit (Google, GitHub ou email).
3. Glisser **le fichier** `dist/fan-barberia-demo-netlify.zip` sur la page  
   (ou glisser le dossier `dist/fan-barberia/browser`).
4. Attendre le message **Site deployed** : une URL provisoire s'affiche.
5. Aller dans **Site configuration → Change site name**, choisir par exemple `fan-barberia`.
6. Le site est en ligne sur **https://fan-barberia.netlify.app**.
7. Vérifier les liens directs : `/tienda`, `/producto/khamrah`, `/contacto`, `/legal`.

Netlify fournit le HTTPS gratuitement. Pour un nom de domaine personnalisé (ex. `fanbarberia.es`) : **Domain management → Add a domain**, puis suivre les instructions DNS.

### Mettre à jour le site plus tard

```bash
npm run build
```

Puis glisser à nouveau le dossier `dist/fan-barberia/browser` (ou un nouveau ZIP) sur le même site Netlify. L'URL ne change pas.

---

## Option 2 — Netlify avec Git (mises à jour automatiques)

1. Créer un dépôt GitHub/GitLab avec le projet.
2. Sur Netlify : **Add new site → Import an existing project**, choisir le dépôt.
3. Netlify lit automatiquement `netlify.toml` :
   - commande : `npm run build`
   - dossier publié : `dist/fan-barberia/browser`
   - Node 22
4. Chaque `git push` redéploie le site automatiquement.

### Ou en ligne de commande

```bash
npx netlify-cli login
npx netlify-cli deploy --prod --dir=dist/fan-barberia/browser
```

---

## Option 3 — Vercel (déjà utilisé)

Le site est publié sur **https://fanbarberia.vercel.app**.

Pour mettre à jour cette version après une modification :

```bash
npm run build
npx vercel deploy --prod --yes
```

Le projet est déjà lié au compte Vercel : aucune reconfiguration n'est nécessaire. `vercel.json` gère le build et les redirections Angular.

> Le plan gratuit Vercel (Hobby) est prévu pour un usage personnel / non commercial. Si le client exploite la boutique de manière commerciale, passer au plan Pro ou basculer vers Netlify / Cloudflare Pages (les configurations sont déjà prêtes).

### Première mise en ligne sur un autre compte Vercel

```bash
npx vercel login
npx vercel deploy --prod --yes
```

Laisser les valeurs par défaut : Vercel détecte Angular et `vercel.json`. L'URL `*.vercel.app` et le HTTPS sont fournis automatiquement.

---

## Option 4 — Cloudflare Pages

1. **Workers & Pages → Create → Pages → Upload assets**.
2. Envoyer **le contenu** de `dist/fan-barberia/browser` (pas le dossier parent).
3. Déployer : Cloudflare fournit une URL `*.pages.dev`.
4. Le fichier `_redirects` inclus gère les routes Angular (`/tienda`, `/produit/...`).

---

## Option 5 — Hébergement classique (cPanel, OVH, Hostinger…)

1. Envoyer **le contenu** de `dist/fan-barberia/browser` dans `public_html` (ou `www`).
2. Activer le HTTPS.
3. Ajouter un fichier `.htaccess` à la racine pour les routes Angular :

```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

Sans cette règle, l'accueil fonctionne mais un rafraîchissement sur `/tienda` renvoie une erreur 404.

---

## Checklist après publication

- [ ] La page d'accueil s'affiche en HTTPS.
- [ ] Le menu fonctionne (Tienda, Nosotros, Contacto, Legal).
- [ ] Un lien direct vers `/tienda` et `/producto/khamrah` fonctionne après rafraîchissement.
- [ ] Le téléphone ouvre bien **+34 603 26 79 64**.
- [ ] Le bouton WhatsApp ouvre la conversation avec le bon numéro.
- [ ] Instagram ouvre `@fan_barberia`.
- [ ] Aucun prix n'est affiché.
- [ ] Les horaires indiquent **24 h / 24 h**.
- [ ] Ajout au panier, quantités et commande WhatsApp fonctionnent.
- [ ] Le message WhatsApp contient les produits et l'adresse, **sans montant**.
- [ ] Le site est lisible sur mobile.

---

## Bon à savoir

- **Aucun paiement en ligne** : le client confirme le prix, les frais de port et le paiement par WhatsApp.
- **Aucun backend** : rien à maintenir, aucun risque de panne serveur.
- **Panier et favoris** : conservés dans le navigateur du visiteur (`localStorage`).
- **Email de contact** : `hola@fanbarberia.es` est encore un placeholder ; le remplacer par l'adresse réelle du client avant diffusion.
- **Domaine** : facultatif au début. Une adresse gratuite `*.netlify.app` suffit pour présenter le site au client.
