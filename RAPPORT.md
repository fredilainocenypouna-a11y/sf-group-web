# SF GROUP — Rapport d'audit, d'architecture et de mise en ligne

**Date :** 27 décembre 2026
**Dépôt :** https://github.com/fredilainocenypouna-a11y/sf-group-web
**Site (accès unique) :** https://fredilainocenypouna-a11y.github.io/sf-group-web/ → redirige vers le site SF GROUP

---

## 1. Ce qui est en ligne

| Site | URL | Pages |
|------|-----|-------|
| **SF GROUP** | https://fredilainocenypouna-a11y.github.io/sf-group-web/group/ | Accueil, À propos, Branches, Produits, Actualités, Contact, Mentions légales, Confidentialité |
| **SF Digital Solutions** | https://fredilainocenypouna-a11y.github.io/sf-group-web/digital/ | Accueil, Services, Produits, Portfolio, Devis, Mentions légales, Confidentialité |
| **SF Events** | https://fredilainocenypouna-a11y.github.io/sf-group-web/events/ | Accueil (packs et options), Commander, Mentions légales, Confidentialité |
| **SF Learning** | https://fredilainocenypouna-a11y.github.io/sf-group-web/learning/ | Accueil / Catalogue, Mentions légales, Confidentialité |
| **SF Immobilier** | https://fredilainocenypouna-a11y.github.io/sf-group-web/immobilier/ | Accueil / Annonces, Mentions légales, Confidentialité |

**Vérification du 27/12/2026 :** la racine et les 5 sites répondent **HTTP 200**. Les 25 pages, les feuilles de style, le script, le sprite d'icônes, le logo, les 12 captures SF MUSIQUE, les visuels SF BIBLE / SF PROTECT et l'affiche Luango répondent tous **HTTP 200**.

---

## 2. Audit des ressources trouvées sur le PC

### Identité visuelle
- **Logo officiel SF GROUP** : `sf-musique-main/public/assets/logo-sf-group.jpg` (1344×756, 243 Ko), copie identique dans `Downloads/sf-hack-academy-v1.1/SF GROUP.jpeg`. C'est le seul logo SF GROUP trouvé. Il est utilisé **tel quel** dans `design-system/brand/` (copie conforme + versions web redimensionnées sans déformation + favicon recadré sur le monogramme).
- Les autres fichiers cités (`SF GROUP.jpeg`, `logo-sf-group.jpg`, `logo-sf.png`, `icon.png`, `logo.png`) se trouvent dans `sf-musique-main/public/assets/`. `logo-sf.png` / `icon.png` / `logo.png` sont l'icône de l'application **SF MUSIQUE**, pas le logo SF GROUP.
- Aucune charte graphique, aucun dossier `files/` séparé, aucun document commercial ou catalogue sur ce PC.

### SF GROUP (maison mère)
- Aucun site existant. Aucun document officiel trouvé (date de création, RCCM/NIU, histoire, organigramme, clients, certifications).

### SF Digital Solutions
- **SF MUSIQUE** : `sf-musique-main/` (application Electron + React, marque « SF MUSIQUE 5.0 »), `site/` (page vitrine en ligne sur https://fredilainocenypouna-a11y.github.io/sf-musique-site/ ), 12 captures `site/assets/shots/*.webp` (reprises dans `digital/assets/shots/`), captures brutes `captures/*.png` (660×876), icône `site/assets/logo-sf.webp`, TikTok `@sfmusique`, pitch dans `tiktok/posts.md`. **Statut : non publiée publiquement**, sortie annoncée sur TikTok et WhatsApp.
- **SF BIBLE** : `Downloads/la-sainte-bible-—-versions-modernes-(fr)/` (React 19 + TypeScript + Vite + Electron, audit `AUDIT_SF_BIBLE.md`), capture `Downloads/image1.png` (reprise dans `digital/assets/sf-bible.webp`). **En développement**, non publiée.
- **SF PROTECT** : uniquement un visuel `screenshots/sf-protect.png` (repris dans `digital/assets/sf-protect.webp`). Aucun code, aucune fiche.
- **SF SENTINEL** et **SF CONNECT** : **aucune ressource trouvée** sur le PC.
- **SF IMMO** (hors liste officielle des produits SF Digital Solutions) : `Downloads/SF IMMO/` — logiciel de gestion immobilière C#/.NET, 14 captures `Store/screenshot-*.png`, description `Store/description-fr.md`, `Store/remaining-work.md` (pas encore soumis au Microsoft Store), logo `Downloads/SF_IMMO_logo_pack_corrige/`. Non présenté sur les sites comme un produit fini ; à rattacher éventuellement à SF Immobilier.
- **SF Hack Academy** : `Downloads/sf-hack-academy-v1.1/` — prototype de jeu sérieux en pixel art, en développement, non rattaché à une branche. Non publié sur les sites.

### SF Events
- **Aucun fichier** sur le PC. Seuls les tarifs et conditions validés par Fredilain sont publiés.

### SF Learning
- **Aucun fichier, catalogue ou grille tarifaire** trouvé sur le PC. Le tarif débutant « 11 000 FCFA », les « ~20 catégories » et les « ~340 formations » ne sont **pas confirmés par un fichier** : ils ne sont donc **pas affichés**. Le site présente la branche et renvoie vers WhatsApp / email pour obtenir les informations.

### SF Immobilier
- **6 annonces** fournies par Fredilain (publiées sur Facebook Marketplace par « SF Groupp ») : Ngoyo 9 000 000 ; Ngoyo marché central 12 000 000 ; Luango 3 000 000 ; Parcelle 500 m² avec construction existante 10 500 000 ; Ngoyo centrale 40 000 000 ; Quartier 11 Morts 5 000 000 FCFA.
- **Affiches officielles Luango** : `Downloads/Affiche immobilière colorée pour terrain à vendre.png` et `Downloads/Terrain à vendre à Pointe-Indienne.png` (reprises en webp). Elles indiquent : secteur Pointe-Indienne, terrain de 1 000 m² divisible en 2 lots de 500 m², **500 m² = 3 000 000 FCFA**, **1 000 m² = 6 000 000 FCFA**, prix légèrement négociable, contacts +242 06 109 04 52 / +242 05 303 07 30. L'annonce « Luango 3 000 000 FCFA » correspond donc au lot de 500 m².
- **Photos Marketplace** : introuvables sur le PC. Les fichiers `Parcelle balisée dans une prairie nuageuse.png` et les autres visuels générés ne sont pas des photos réelles : **non utilisés comme photos**. Cinq annonces utilisent une illustration SVG originale créée pour SF GROUP, badgée « Visuel d'illustration » ; l'annonce Luango utilise l'affiche officielle.
- Le logo `SF_IMMO_logo_pack_corrige` (maison + clé) est une identité distincte du logo SF GROUP : il n'est pas utilisé comme logo officiel du site.

### Autres sites existants
- Page vitrine SF MUSIQUE : https://fredilainocenypouna-a11y.github.io/sf-musique-site/ (en ligne, HTTP 200).
- Comptes GitHub publics de Fredilain : `cv`, `sf-musique`, `SF-Musique-3.0.0`, `sf-musique-site`, `sf-musique-tiktok`, `winget-pkgs`. **Aucun autre site SF GROUP ni de site de branche.**

---

## 3. Contradictions et points à vérifier

1. `sf-musique-main/README.md` parle de « SF Musique 3.0 » alors que l'application et le site sont en **5.0**.
2. **Luango** : l'affiche indique 3 000 000 FCFA pour 500 m² et 6 000 000 FCFA pour 1 000 m². L'annonce « Luango 3 000 000 FCFA » est donc publiée pour le lot de 500 m². À confirmer.
3. L'affiche Luango mentionne un **second numéro** (+242 05 303 07 30) absent des coordonnées fournies. Il est signalé sur la page SF Immobilier.
4. **SF IMMO** (logiciel de gestion immobilière) existe mais ne figure pas dans la liste des produits de SF Digital Solutions.
5. **SF Learning** : aucun élément sur le PC ne confirme le tarif de 11 000 FCFA ni les volumes annoncés (20 catégories, 340 formations).
6. La capture « Paroles » de SF MUSIQUE ne montre pas de paroles synchronisées (`tiktok/posts.md` le signale). Elle est présente dans la galerie mais n'est pas mise en avant.
7. Les mentions légales ne contiennent volontairement **aucun numéro RCCM/NIU** : ils sont indiqués comme « à ajouter dès réception des documents officiels ».

---

## 4. Architecture retenue

- **Dépôt unique** `sf-group-web` sur `github.com/fredilainocenypouna-a11y`, publié par **GitHub Pages** (branche `main`, dossier racine, `.nojekyll`).
- **HTML/CSS/JS statique**, sans dépendance ni build obligatoire à l'exécution. Le générateur `tools/build.mjs` (Bun) sert à produire les 25 pages à partir d'un gabarit commun ; les fichiers HTML peuvent aussi être modifiés directement.

```
sf-group-web/
├── index.html                 redirection vers group/
├── config/sites.js            URLs des 5 sites (seul fichier à changer pour un domaine définitif)
├── design-system/
│   ├── brand/                 logo officiel (copie, webp, 560 jpg, favicons recadrés)
│   ├── css/tokens.css         palette, typographie, espacements, accents par branche
│   ├── css/components.css     en-tête, héros, boutons, cartes, tarifs, annonces, formulaires, pied de page…
│   ├── icons.svg              37 icônes SVG originales
│   ├── js/sf.js               liens configurés, menu mobile, sélecteur de sites, apparitions
│   └── README.md              règles d'usage du logo et du design system
├── group/                     index, a-propos, branches, produits, actualites, contact + 2 pages légales
├── digital/                   index, services, produits, portfolio, devis + 2 pages légales
├── events/                    index, commander + 2 pages légales
├── learning/                  index + 2 pages légales
├── immobilier/                index + 2 pages légales
├── tools/                     build.mjs (génération), check.mjs (contrôle), lib/, pages/
└── RAPPORT.md
```

### Navigation intersites
- **Menu « Nos sites »** dans l'en-tête de chaque page : SF GROUP, SF Digital Solutions, SF Events, SF Learning, SF Immobilier.
- **Pied de page** : « Les sites du groupe » (5 liens), contact complet, TikTok, site SF MUSIQUE, GitHub, pages légales.
- **Liens croisés contextuels** : SF GROUP renvoie vers les 4 branches, les fiches produits et les actualités ; chaque branche renvoie vers SF GROUP (fil d'Ariane, pied de page, bandeau final) et vers les autres branches.
- **URLs configurables** : chaque lien inter-sites porte `data-site` et `data-path` ; `config/sites.js` définit les URLs de base. Un changement de domaine se fait dans ce seul fichier.

### Design system
- Palette tirée du logo : bleu nuit `#040D20` / `#071A3E`, bleus `#0B63CE` / `#1479E8` / `#2F8BFF`, ciel `#4FC3F7`, fond `#F4F7FC`.
- **Accent par branche** : SF GROUP bleu `#2F8BFF` ; SF Digital Solutions cyan `#19B5E0` ; SF Events rose `#E64B86` ; SF Learning vert `#16A87E` ; SF Immobilier ambre `#E7A21A`. Le bleu nuit et le blanc restent dominants sur les cinq sites.
- Typographie système (aucune police externe), échelle de titres fluide, espacements base 4 px, rayons, ombres.
- Composants : en-tête, héros avec carte logo, en-tête de page, boutons, cartes, cartes de branche, badges de statut, encadrés, packs et tableaux de tarifs, étapes, blocs produit, galeries de captures, annonces avec filtres, formulaires, contact, appel à l'action, pied de page, texte long.
- Animations : apparition douce, transitions courtes, désactivation complète avec `prefers-reduced-motion`.
- Accessibilité : lien d'évitement, `<main>`, un seul `h1` par page, focus visible, contrastes, menu mobile avec `aria-expanded` et fermeture par `Échap`, icônes décoratives masquées.
- **Logo** : jamais redessiné, recoloré ni déformé ; proportions conservées ; plaque blanche sur fond sombre ; jamais inversé. Détails dans `design-system/README.md`.

### Fonctionnalités sans serveur
- **Devis (SF Digital Solutions)** : le formulaire compose un message (nom, type de besoin, description, délai) et met à jour deux liens : WhatsApp et email. Aucune donnée n'est envoyée au site.
- **Commande (SF Events)** : choix du pack (passé dans l'URL depuis la page Packs), options, calcul automatique du total et de l'acompte de 50 % ; le message WhatsApp / email inclut le récapitulatif et la mention d'autorisation écrite pour la voix d'un tiers.
- **Annonces (SF Immobilier)** : filtre par quartier et tri par prix (ordre de publication, prix croissant, prix décroissant), liens WhatsApp pré-remplis par annonce.

---

## 5. Contenu réel publié, par branche

- **SF GROUP** : présentation du groupe à Pointe-Noire, les 4 branches, les 5 produits numériques de SF Digital Solutions (statuts réels), 5 actualités non datées, contact complet, mentions légales, confidentialité.
- **SF Digital Solutions** : services documentés (applications de bureau, multimédia, mobiles), 5 fiches produits avec statut, 12 captures SF MUSIQUE 5.0, capture SF BIBLE, visuel SF PROTECT, portfolio, page Devis.
- **SF Events** : packs Starter 5 000, Personal 10 000, Voice 20 000 FCFA ; options Personnage 10 000, Affiche 5 000, Visualizer 10 000, Remix 5 000, Instrumental 3 000, Réécriture 5 000, Révision 3 000, Clip IA 20 000 à 40 000 FCFA sur devis ; 50 % à la commande ; délai 24 à 72 h ; autorisation écrite pour la voix d'un tiers ; page Commander avec estimation.
- **SF Learning** : branche formation en ligne, catalogue en cours de publication, contacts WhatsApp / email / adresse.
- **SF Immobilier** : les 6 annonces avec prix d'origine, l'affiche officielle Luango et ses informations, illustrations pour les 5 annonces sans photo, avertissements sur la source et la confirmation avant engagement, contact WhatsApp / téléphone.

---

## 6. Ce qui a été laissé de côté faute d'information

| Sujet | Ce qui manque |
|-------|---------------|
| SF Learning | Catalogue complet (catégories, formations, durées, niveaux), tarifs (dont le tarif débutant 11 000 FCFA non confirmé), modalités d'inscription et de paiement, lien de la plateforme. |
| SF Events | Composition détaillée des packs Starter, Personal et Voice ; périmètre du Clip IA et de chaque option ; exemples de réalisations (audio, images, vidéos) ; modalités de paiement (Mobile Money, numéro). |
| SF Digital Solutions | Fiches SF SENTINEL, SF CONNECT, SF PROTECT (fonctionnalités, captures, statut, date) ; date de sortie et canal de téléchargement de SF MUSIQUE 5.0 ; statut et écrans supplémentaires de SF BIBLE ; grille de prestations et tarifs de services ; position de SF IMMO. |
| SF Immobilier | Photos réelles des 6 annonces ; surfaces et quartiers précis pour 5 annonces (seule « Parcelle 500 m² avec construction existante » donne une surface) ; disponibilité à jour ; lien de la page Facebook « SF Groupp » ; confirmation du second numéro et des montants Luango. |
| SF GROUP | RCCM / NIU et informations légales complètes ; année de création et histoire ; nom officiel du représentant légal ; page Facebook officielle ; éventuelles certifications ou références clients (aucune n'a été inventée). |
| Technique | Domaines définitifs (les URLs GitHub Pages sont configurables dans `config/sites.js`). |

---

## 7. Ce qu'il faut demander à Fredilain

1. **SF Learning** — le catalogue : catégories, titres des formations, niveau, durée, tarif de chaque formation ; confirmation du tarif débutant à 11 000 FCFA ; nombre réel de catégories et de formations ; comment s'inscrire et payer ; lien d'accès à la plateforme s'il existe.
2. **SF Events** — ce qui est inclus dans chaque pack (Starter, Personal, Voice) ; ce que couvre exactement le Clip IA (20 000 à 40 000 FCFA) ; le détail de chaque option ; 2 ou 3 exemples de réalisations à montrer ; les moyens de paiement acceptés.
3. **SF Digital Solutions** — une fiche par produit manquant : SF SENTINEL, SF CONNECT, SF PROTECT (à quoi sert le produit, fonctionnalités, captures, statut, date) ; la date de sortie de SF MUSIQUE 5.0 et le lien de téléchargement ; des captures supplémentaires de SF BIBLE ; une grille de services et tarifs si SF Digital en propose ; le rattachement de SF IMMO (SF Digital ou SF Immobilier).
4. **SF Immobilier** — les photos réelles des 6 annonces ; les surfaces et quartiers manquants ; la disponibilité actuelle de chaque parcelle ; le lien de la page Facebook « SF Groupp » ; la confirmation du +242 05 303 07 30 ; pour Luango, confirmer 500 m² = 3 000 000 FCFA et 1 000 m² = 6 000 000 FCFA.
5. **SF GROUP** — RCCM / NIU, année de création, courte histoire du groupe, nom exact du représentant légal, page Facebook officielle.
6. **Domaines** — les noms de domaine définitifs (par exemple `sf-group.cg` et sous-domaines) pour remplacer les URLs GitHub Pages dans `config/sites.js`.

---

## 8. Vérifications effectuées

- `bun tools/build.mjs` : 25 pages générées.
- `bun tools/check.mjs` : 25 pages, 1 481 liens internes, 37 icônes du sprite, **0 erreur** (liens, scripts, balises clés, unicité du `h1`).
- En ligne : racine et 5 sites HTTP 200 ; 25 pages et ressources (CSS, JS, icônes, logo, 12 captures, visuels, affiche) HTTP 200.
- Navigateur (27/12/2026) : rendu contrôlé sur SF GROUP (accueil), SF Immobilier (accueil + annonces), SF Digital Solutions (produits), SF Events (commande : pack Voice présélectionné, Personnage + Affiche + Clip IA → total 35 000 FCFA + clip IA sur devis, acompte 17 500 FCFA), menu mobile à 390 px (ouverture/fermeture, `aria-expanded`).
- Non vérifié : l'envoi réel des messages WhatsApp et email (ouverture de l'application externe), le rendu sur tous les navigateurs et tailles d'écran.
