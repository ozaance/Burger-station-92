# Burger Station 92

Site vitrine + commande en ligne pour **Burger Station**, French street food halal & fait maison à Bois-Colombes (92).

Implémentation du design `Burger Station 92.dc.html` (Claude Design) en HTML / CSS / JS statique, sans dépendance de build.

## Lancer le site

C'est un site 100% statique. Ouvrez `index.html` directement, ou servez le dossier :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## Structure

```
.
├── index.html          # Structure des pages (header, hero, menu, commande, avis, à propos, contact, footer, panier, paiement)
├── css/
│   ├── tokens.css      # Design tokens (couleurs, typo, espacements) — repris du design system
│   └── styles.css      # Styles de mise en page et composants
├── js/
│   └── app.js          # Données du menu, onglets, panier, tunnel de commande/paiement
└── assets/
    └── logo.svg        # Logo (placeholder — voir ci-dessous)
```

## Fonctionnalités

- Menu par catégories (Burgers, Sandwichs, Tacos, Pizzas, Crêpes salées) avec onglets.
- Panier latéral : ajout, quantités, retrait, total.
- Tunnel de paiement (démo, non connecté à un vrai PSP) + écran de confirmation.
- Navigation mobile, animations d'apparition au scroll, design responsive.

## À faire avant la mise en ligne

Le design d'origine référence des photos qui n'ont pas pu être extraites du projet Claude Design
(dépassement de la limite de taille de l'API). Déposez vos propres images dans `assets/` :

| Fichier attendu | Emplacement | Utilisé pour |
|---|---|---|
| `assets/logo.png` | remplace le placeholder `logo.svg` (ou gardez le SVG) | logo de marque |
| `assets/hero-storefront.png` | fond de la bannière (hero) | photo burgers / devanture |
| `assets/about.png` | section « Le fait maison » | photo équipe / boutique |
| `assets/map.png` | section « Nous trouver » | capture du plan Google Maps |

> Le `logo.svg` fourni est un placeholder aux couleurs de la marque (sceau chrome + or).
> Si vous ajoutez `logo.png`, remplacez les références `assets/logo.svg` dans `index.html` par `assets/logo.png`.

Le **paiement** est une démonstration : branchez Stripe (ou un autre PSP) dans `completeOrder()` de `js/app.js` pour un vrai encaissement.
