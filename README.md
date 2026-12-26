# SF GROUP — Écosystème web officiel

Dépôt des cinq sites web de **SF GROUP** (groupe entrepreneurial, Pointe-Noire, Congo) :

| Dossier | Site | URL GitHub Pages |
|---------|------|------------------|
| `group/` | SF GROUP (institutionnel) | https://fredilainocenypouna-a11y.github.io/sf-group-web/group/ |
| `digital/` | SF Digital Solutions | https://fredilainocenypouna-a11y.github.io/sf-group-web/digital/ |
| `events/` | SF Events | https://fredilainocenypouna-a11y.github.io/sf-group-web/events/ |
| `learning/` | SF Learning | https://fredilainocenypouna-a11y.github.io/sf-group-web/learning/ |
| `immobilier/` | SF Immobilier | https://fredilainocenypouna-a11y.github.io/sf-group-web/immobilier/ |

Le dossier `design-system/` contient le socle visuel partagé (tokens, composants, icônes, logo officiel).
Le fichier `config/sites.js` contient **toutes les URLs des sites** : c'est le seul fichier à modifier pour changer de domaine.

## Structure

```
sf-group-web/
├── index.html                 → redirige vers group/
├── config/sites.js            → URLs des 5 sites (configurable)
├── design-system/
│   ├── brand/                 → logo officiel SF GROUP (copie non modifiée + versions web)
│   ├── css/tokens.css         → palette, typographie, espacements, accents par branche
│   ├── css/components.css     → boutons, cartes, navigation, pied de page, tarifs, annonces…
│   ├── icons.svg              → jeu d'icônes original (sprite SVG)
│   ├── js/sf.js               → menu mobile, liens configurés, animations
│   └── README.md              → règles d'usage du logo et du design system
├── group/                     → 6 pages + 2 pages légales
├── digital/                   → 5 pages + 2 pages légales
├── events/                    → 2 pages + 2 pages légales
├── learning/                  → 1 page + 2 pages légales
├── immobilier/                → 1 page + 2 pages légales
├── tools/                     → générateur statique (Bun) des pages HTML
└── RAPPORT.md                 → audit, architecture, contenus réels, informations manquantes
```

## URLs configurables

Tous les liens entre sites utilisent `data-site` / `data-path` :

```html
<a data-site="digital" data-path="produits.html" href="../digital/produits.html">…</a>
```

Au chargement, `design-system/js/sf.js` remplace le `href` par `SF_CONFIG.sites[key].url + data-path`.
Pour passer sur les domaines définitifs, modifiez `config/sites.js` :

```js
group:      { url: "https://groupe.sf-group.cg/" },
digital:    { url: "https://digital.sf-group.cg/" },
events:     { url: "https://events.sf-group.cg/" },
learning:   { url: "https://learning.sf-group.cg/" },
immobilier: { url: "https://immobilier.sf-group.cg/" }
```

## Prévisualiser en local

```bash
# depuis le dossier sf-group-web
bunx serve .            # ou : python -m http.server 8080
```

Ouvrir http://localhost:8080/group/ (le script `sf.js` et le sprite d'icônes nécessitent HTTP, pas `file://`).

## Modifier le contenu

Deux possibilités :

1. **Éditer directement les fichiers HTML** de chaque dossier (`group/*.html`, etc.).
2. **Éditer le générateur** dans `tools/pages/*.mjs` puis régénérer :

```bash
bun tools/build.mjs
```

## Publier

GitHub Pages sert la branche `main`, dossier racine (`/`) :

```bash
git add -A
git commit -m "Mise à jour du site"
git push origin main
```

Le déploiement prend environ une minute.

## Règles de contenu

- Aucun prix, prestation, fonctionnalité, client, date de fondation ni certification n'est inventé.
- Les produits en développement sont signalés « En développement » ou « Bientôt disponible ».
- Les produits SF MUSIQUE, SF BIBLE, SF SENTINEL, SF CONNECT et SF PROTECT sont présentés comme des produits de SF Digital Solutions, jamais comme des entreprises indépendantes.
- Le logo officiel SF GROUP n'est jamais redessiné, déformé ni remplacé.
- Les formulaires (devis, commande) ne stockent rien : ils préparent un message WhatsApp ou email.

Voir `RAPPORT.md` pour l'audit complet et la liste des informations à fournir.
