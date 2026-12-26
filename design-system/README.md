# Design System SF GROUP

Socle visuel commun aux cinq sites. Objectif : que chaque branche reste immédiatement reconnaissable comme **SF GROUP**, avec une couleur d'accent propre.

## 1. Couleurs

Palette institutionnelle tirée du logo officiel SF GROUP (bleus et bleu nuit).

| Token | Valeur | Usage |
|-------|--------|-------|
| `--navy-950` | `#040D20` | fonds sombres, pied de page |
| `--navy-900` | `#071A3E` | titres, dégradé héros |
| `--navy-800` | `#0A2250` | dégradés, illustrations |
| `--blue-600` | `#0B63CE` | accent principal SF GROUP |
| `--blue-500` | `#1479E8` | liens, états |
| `--blue-400` | `#2F8BFF` | accent lumineux sur fond sombre |
| `--sky-400` | `#4FC3F7` | reflet clair du monogramme |
| `--ink` | `#0B1730` | texte courant |
| `--muted` | `#54657F` | texte secondaire |
| `--bg` | `#F4F7FC` | fond de page |
| `--surface` | `#FFFFFF` | cartes |
| `--line` | `#D9E3F2` | bordures |

### Variante d'accent par branche

Définie sur `<body data-branch="…">` dans `css/tokens.css`.

| Branche | `data-branch` | Accent | Accent bouton / texte | Fond doux |
|---------|---------------|--------|------------------------|-----------|
| SF GROUP | `group` | `#2F8BFF` | `#0B63CE` / `#084FA6` | `#E5F1FF` |
| SF Digital Solutions | `digital` | `#19B5E0` | `#086F94` / `#076C90` | `#E0F6FC` |
| SF Events | `events` | `#E64B86` | `#B92C63` / `#A32456` | `#FDE7EF` |
| SF Learning | `learning` | `#16A87E` | `#0B7356` / `#0A6E52` | `#E1F6EF` |
| SF Immobilier | `immobilier` | `#E7A21A` | `#8A5A00` | `#FDF1DA` |

Règle : le bleu nuit et le blanc restent dominants sur tous les sites. La couleur de branche ne sert qu'aux accents (icônes, boutons, traits, badges, lueur du héros). Le bandeau du pied de page reprend les cinq couleurs pour rappeler la famille.

## 2. Typographie

- Police : pile système `"Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`. Aucun chargement de police externe (rapidité, vie privée, mode hors ligne).
- Échelle fluide : `--fs-xs` 0.78rem → `--fs-4xl` clamp(2.15rem, 5.4vw, 3.8rem).
- Titres : gras 800, interlignage serré (1.04 à 1.18), lettrage négatif.
- Texte courant : 1rem, interlignage 1.6 ; chapô de section 1.03rem.

## 3. Espacements, rayons, ombres

- Base 4 px : `--space-1` (4px) à `--space-20` (80px).
- Marge de section : `--section-y` = clamp(48px, 7vw, 88px).
- Conteneur : 1160 px, gouttière clamp(16px, 4vw, 32px).
- Rayons : 8 / 12 / 16 / 24 px, pilules 999 px.
- Ombres : `--shadow-sm`, `--shadow`, `--shadow-lg`.

## 4. Composants (`css/components.css`)

- **En-tête** `.site-header` : logo officiel + nom du site, navigation, menu « Nos sites », bouton menu mobile accessible (`aria-expanded`).
- **Héros** `.hero` + `.hero-card` : fond bleu nuit, lueur d'accent, carte blanche avec le logo officiel.
- **En-tête de page** `.page-head` + fil d'Ariane `.breadcrumb`.
- **Boutons** `.btn` + `.btn-primary`, `.btn-ghost`, `.btn-light`, tailles `.btn-sm`, `.btn-lg`, `.btn-block`.
- **Cartes** `.card`, `.branch-card` (une couleur par branche), `.card-icon`, `.card-link`.
- **Badges** `.badge`, `.badge-soon` (bientôt), `.badge-live` (en ligne), `.badge-neutral` (en développement / à venir).
- **Encadrés** `.note`, `.note-neutral`.
- **Tarifs** `.pricing-grid`, `.pack`, `.price-table`.
- **Étapes** `.steps`, `.step`.
- **Produits** `.product`, `.product-art`, `.feature-list`, `.shots`, `.shot`.
- **Annonces** `.listing-grid`, `.listing`, `.listing-media`, `.listing-price`, `.filter-bar`.
- **Formulaires** `.form`, `.field`, `.check`, `.estimate`.
- **Contact** `.contact-grid`, `.contact-card`.
- **Appel à l'action** `.cta-band`, **pied de page** `.site-footer`.
- **Texte long** `.prose` (mentions légales, confidentialité).

## 5. Icônes

- Sprite SVG original `icons.svg` (34 icônes, trait 1.8, 24×24, `currentColor`).
- Usage : `<svg class="icon" aria-hidden="true"><use href="../design-system/icons.svg#i-code"></use></svg>`.
- Aucune icône copiée d'un autre site. Les icônes sont décoratives (`aria-hidden`) ; le texte porte le sens.

## 6. Animations

- Apparition douce `.reveal` (fondu + translation 16 px) déclenchée par `IntersectionObserver`.
- Transition sur les boutons, cartes et annonces (2 à 4 px de translation).
- `prefers-reduced-motion: reduce` désactive toutes les animations et transitions.

## 7. Accessibilité

- Langue `fr`, lien d'évitement « Aller au contenu principal », repère `<main id="contenu">`.
- Structure de titres : un seul `<h1>` par page, sections en `<h2>`/`<h3>`.
- Contrastes : texte principal `#0B1730` sur `#FFFFFF`/`#F4F7FC` ; texte blanc sur bleu nuit ; boutons accent foncé avec texte blanc ; accent clair sur fond sombre avec texte bleu nuit.
- Focus visible (contour 3 px), cibles tactiles ≥ 44 px sur les commandes mobiles.
- Menu mobile : `aria-controls`, `aria-expanded`, fermeture par `Échap`.
- Images : `alt` descriptifs ; icônes décoratives masquées.

## 8. Règles d'usage du logo officiel

Fichier source : `brand/sf-group-logo.jpg` (copie exacte de `sf-musique-main/public/assets/logo-sf-group.jpg`, 1344×756).

Déclinaisons autorisées, dérivées **sans redessin ni déformation** :

| Fichier | Origine | Usage |
|---------|---------|-------|
| `brand/sf-group-logo.jpg` | copie conforme | image de partage (Open Graph), archive |
| `brand/sf-group-logo.webp` | redimensionné 840 px, proportions conservées | héros, panneaux |
| `brand/sf-group-logo-560.jpg` | redimensionné 560 px, proportions conservées | en-tête, pied de page |
| `brand/favicon-32.png`, `favicon-128.png`, `apple-touch-icon.png` | recadrage carré du monogramme SF, sans retouche | favicons |

Règles :

1. **Ne jamais redessiner, recolorer, déformer, incliner, détourer ni remplacer le logo.**
2. Toujours conserver les proportions (largeur et hauteur fixées ensemble).
3. Le logo officiel a un fond blanc : sur fond clair, l'afficher tel quel ; sur fond bleu nuit (pied de page), l'afficher dans une plaque blanche arrondie (`.logo-plate`), jamais en inversion de couleur.
4. Espace de protection minimal : 12 px autour du logo (ou 8 px sur mobile).
5. Taille minimale : 38 px de haut sur mobile, 44 px sur pied de page, 48 px en en-tête.
6. Le logo est toujours accompagné du nom de la branche en texte à côté (en-tête) ou dans la carte de héros, pour que chaque site reste identifiable.
7. Les visuels de produits (icône SF MUSIQUE, badge SF PROTECT, affiche Luango) sont des documents de marque séparés : ils ne remplacent jamais le logo SF GROUP.

## 9. JavaScript commun (`js/sf.js`)

- Applique les URLs de `config/sites.js` aux liens `data-site` et `data-ext`.
- Ouvre / ferme le menu mobile et le sélecteur « Nos sites ».
- Ajoute une ombre à l'en-tête au défilement.
- Révèle les blocs `.reveal`.
- Met à jour l'année du pied de page.

Les scripts spécifiques (devis, commande, filtres d'annonces) sont intégrés dans leurs pages respectives et fonctionnent sans serveur.
