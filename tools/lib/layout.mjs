/* ==========================================================================
   SF GROUP — gabarit HTML commun aux 5 sites
   ========================================================================== */

import { createHash } from "node:crypto";

export const BASE = "https://fredilainocenypouna-a11y.github.io/sf-group-web";

export const SITES = {
  group: { label: "SF GROUP", brand: "SF GROUP", sub: "Groupe entrepreneurial", tagline: "Groupe entrepreneurial", icon: "i-layers" },
  digital: { label: "SF Digital Solutions", brand: "SF DIGITAL SOLUTIONS", sub: "Branche de SF GROUP", tagline: "Logiciels et applications", icon: "i-code" },
  events: { label: "SF Events", brand: "SF EVENTS", sub: "Branche de SF GROUP", tagline: "Événementiel et créations musicales", icon: "i-music" },
  learning: { label: "SF Learning", brand: "SF LEARNING", sub: "Branche de SF GROUP", tagline: "Formation en ligne", icon: "i-grad" },
  immobilier: { label: "SF Immobilier", brand: "SF IMMOBILIER", sub: "Branche de SF GROUP", tagline: "Parcelles et terrains", icon: "i-pin" }
};

export const SITE_ORDER = ["group", "digital", "events", "learning", "immobilier"];

export const NAV = {
  group: [
    ["index.html", "Accueil"],
    ["a-propos.html", "À propos"],
    ["branches.html", "Branches"],
    ["produits.html", "Produits"],
    ["actualites.html", "Actualités"],
    ["contact.html", "Contact"]
  ],
  digital: [
    ["index.html", "Accueil"],
    ["services.html", "Services"],
    ["produits.html", "Produits"],
    ["portfolio.html", "Portfolio"],
    ["devis.html", "Devis"]
  ],
  events: [
    ["index.html", "Accueil"],
    ["commander.html", "Commander"]
  ],
  learning: [
    ["index.html", "Accueil"],
    ["index.html#catalogue", "Catalogue"],
    ["index.html#contact", "Contact"]
  ],
  immobilier: [
    ["index.html", "Accueil"],
    ["index.html#annonces", "Annonces"],
    ["index.html#contact", "Contact"]
  ]
};

export const CONTACT = {
  address: "Avenue des Esclaves, Arrondissement N°6 Ngoyo, Pointe-Noire, Congo",
  email: "fredipouna@gmail.com",
  phone: "+242 06 109 04 52",
  tel: "tel:+242061090452",
  wa: "https://wa.me/242061090452",
  tiktok: "https://www.tiktok.com/@sfmusique",
  siteMusique: "https://fredilainocenypouna-a11y.github.io/sf-musique-site/",
  github: "https://github.com/fredilainocenypouna-a11y",
  linkedin: "https://www.linkedin.com/in/fredilain-oceny-pouna"
};

export const FOUNDER = {
  name: "Fredilain Oceny POUNA",
  role: "Fondateur de SF GROUP",
  city: "Pointe-Noire, République du Congo",
  linkedin: "https://www.linkedin.com/in/fredilain-oceny-pouna",
  bio: "Fredilain Oceny POUNA est le fondateur de SF GROUP, groupe entrepreneurial basé à Pointe-Noire, en République du Congo. Il dirige les quatre branches du groupe : SF Digital Solutions, SF Events, SF Learning et SF Immobilier."
};

export const PHOTO_CREDITS = [
  ["Pointe-Noire", "ArnoBOUJIKA", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Wikim%C3%A9dia_R%C3%A9publique_du_Congo_-_Pointe_Noire._01.jpg"],
  ["Microphone sur scène (SF Events)", "Freestocks.org", "CC0 1.0", "https://stocksnap.io/photo/microphone-music-8KQC04JDT0"],
  ["Groupe sur scène (SF Events)", "Michael Mongin", "CC0 1.0", "https://stocksnap.io/photo/band-musicians-F5CE4RRRRY"],
  ["Apprentissage sur ordinateur (SF Learning)", "Kristin Hardwick", "CC0 1.0", "https://stocksnap.io/photo/woman-working-VYHFHSGD2L"],
  ["Salle de classe (SF Learning)", "Harrison Keely", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Students_in_a_high_school_classroom_in_North_Carolina_09.jpg"],
  ["Écran de code (SF Digital Solutions)", "One Idea LLC", "CC0 1.0", "https://stocksnap.io/photo/computer-code-AWXC4NOFZN"],
  ["Salle de serveurs (visuel d'illustration SF SENTINEL)", "Rawpixel (domaine public)", "CC0 1.0", "https://www.rawpixel.com/image/5906639/photo-image-light-desktop-wallpapers-public-domain"],
  ["Câbles réseau (visuel d'illustration SF CONNECT)", "Lenharth Systems", "CC0 1.0", "https://stocksnap.io/photo/network-cable-QVKM5X26VN"],
  ["Parcelles et terrains (5 photos d'illustration)", "Matt Bango, JJ Skys the Limit, Claudel Rheault", "CC0 1.0", "https://stocksnap.io/photo/grassy-field-QLGNECZNME"]
];

export function wa(text) {
  return CONTACT.wa + "?text=" + encodeURIComponent(text);
}

export function icon(name, extra = "") {
  return `<svg class="icon${extra ? " " + extra : ""}" aria-hidden="true" focusable="false"><use href="../design-system/icons.svg#${name}"></use></svg>`;
}

export function ext(href) {
  return `href="${href}" target="_blank" rel="noopener noreferrer"`;
}

/* Lien vers un autre site du groupe : URL de secours relative, remplacée par /config/sites.js */
export function siteLink(key, path = "") {
  return `data-site="${key}" data-path="${path}" href="../${key}/${path || "index.html"}"`;
}

function siteSwitcherLinks(current) {
  return SITE_ORDER.map((key) => {
    const s = SITES[key];
    return `<a ${siteLink(key)}${key === current ? ' aria-current="true"' : ""}><span>${s.label}</span><small>${s.tagline}</small></a>`;
  }).join("\n          ");
}

function navLinks(site, active) {
  return NAV[site].map(([href, label]) => {
    const isActive = href === active;
    return `<a href="${href}"${isActive ? ' aria-current="page"' : ""}>${label}</a>`;
  }).join("\n        ");
}

function header(site, active) {
  const s = SITES[site];
  return `<a class="skip-link" href="#contenu">Aller au contenu principal</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="index.html" aria-label="${s.label} — accueil">
        <img class="brand-logo" src="../design-system/brand/sf-group-logo-560.jpg" width="560" height="315" alt="Logo officiel SF GROUP">
        <span class="brand-text"><strong>${s.brand}</strong><small>${s.sub}</small></span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Ouvrir le menu de navigation">
        ${icon("i-menu", "icon-menu")}${icon("i-close", "icon-close")}
      </button>
      <nav id="site-nav" class="site-nav" aria-label="Navigation principale">
        ${navLinks(site, active)}
        <details class="site-switcher">
          <summary>Nos sites ${icon("i-chevron")}</summary>
          <div class="site-switcher-panel">
          ${siteSwitcherLinks(site)}
          </div>
        </details>
      </nav>
    </div>
  </header>`;
}

function footer(site) {
  const branchLinks = SITE_ORDER.map((key) => {
    const s = SITES[key];
    return `<li>${icon(s.icon)}<a ${siteLink(key)}${key === site ? ' aria-current="true"' : ""}>${s.label}</a></li>`;
  }).join("\n          ");

  return `<footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="logo-plate" href="index.html" aria-label="SF GROUP — accueil">
            <img src="../design-system/brand/sf-group-logo-560.jpg" width="560" height="315" alt="Logo officiel SF GROUP" loading="lazy">
          </a>
          <p>SF GROUP est un groupe entrepreneurial basé à Pointe-Noire (Congo) : logiciel, formation, immobilier, événementiel et créations musicales.</p>
        </div>
        <div class="footer-col">
          <h3>Les sites du groupe</h3>
          <ul>
          ${branchLinks}
          </ul>
        </div>
        <div class="footer-col">
          <h3>Contact</h3>
          <ul>
            <li>${icon("i-pin")}<span>${CONTACT.address}</span></li>
            <li>${icon("i-mail")}<a href="mailto:${CONTACT.email}">${CONTACT.email}</a></li>
            <li>${icon("i-phone")}<a href="${CONTACT.tel}">${CONTACT.phone}</a></li>
            <li>${icon("i-chat")}<a ${ext(CONTACT.wa)}>WhatsApp</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Liens</h3>
          <ul>
            <li>${icon("i-external")}<a ${ext(CONTACT.tiktok)}>TikTok @sfmusique</a></li>
            <li>${icon("i-external")}<a ${ext(CONTACT.siteMusique)}>Site SF MUSIQUE</a></li>
            <li>${icon("i-external")}<a ${ext(CONTACT.github)}>GitHub de Fredilain Oceny Pouna</a></li>
            <li>${icon("i-external")}<a ${ext(FOUNDER.linkedin)}>LinkedIn de Fredilain Oceny Pouna</a></li>
            <li>${icon("i-info")}<a ${siteLink("group", "contact.html")}>Contact SF GROUP</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span data-year>2026</span> SF GROUP — Pointe-Noire, Congo. Tous droits réservés.</span>
        <nav aria-label="Liens légaux">
          <a href="mentions-legales.html">Mentions légales</a>
          <a href="mentions-legales.html#credits-photos">Crédits photos</a>
          <a href="confidentialite.html">Politique de confidentialité</a>
          <a href="index.html">Accueil</a>
        </nav>
      </div>
    </div>
  </footer>`;
}

function sha256(text) {
  return "'sha256-" + createHash("sha256").update(text, "utf8").digest("base64") + "'";
}

export function page({ site, active, title, description, body, script = "" }) {
  const s = SITES[site];
  const canonical = `${BASE}/${site}/` + (active && active !== "index.html" ? active : "");
  const headScript = 'document.documentElement.classList.add("js");';
  const scriptHashes = [sha256(headScript)];
  for (const m of script.matchAll(/<script>([\s\S]*?)<\/script>/g)) scriptHashes.push(sha256(m[1]));
  const csp = [
    "default-src 'self'",
    `script-src 'self' ${scriptHashes.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' mailto: https://wa.me",
    "frame-src 'none'"
  ].join("; ");
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="${csp}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#071A3E">
  <meta name="author" content="SF GROUP">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" type="image/png" sizes="32x32" href="../design-system/brand/favicon-32.png">
  <link rel="icon" type="image/png" sizes="128x128" href="../design-system/brand/favicon-128.png">
  <link rel="apple-touch-icon" href="../design-system/brand/apple-touch-icon.png">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:site_name" content="${s.label}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${BASE}/design-system/brand/sf-group-logo.jpg">
  <meta name="twitter:card" content="summary">
  <link rel="stylesheet" href="../design-system/css/tokens.css">
  <link rel="stylesheet" href="../design-system/css/components.css">
  <script>document.documentElement.classList.add("js");</script>
</head>
<body data-branch="${site}">
  ${header(site, active)}
  <main id="contenu">
${body}
  </main>
  ${footer(site)}
  <script src="../config/sites.js"></script>
  <script src="../design-system/js/sf.js" defer></script>${script ? "\n  " + script : ""}
</body>
</html>
`;
}

/* ---- Blocs réutilisables ------------------------------------------------- */

export function heroCard() {
  return `<div class="hero-card">
          <img class="hero-logo" src="../design-system/brand/sf-group-logo.webp" width="840" height="472" alt="Logo officiel SF GROUP : monogramme SF bleu et bleu nuit">
          <div class="hero-card-foot">
            <strong>SF GROUP</strong>
            <span class="hero-chip">Site officiel</span>
          </div>
        </div>`;
}

export function hero({ tag, title, lead, actions = "", facts = "" }) {
  return `  <section class="hero on-dark">
    <div class="wrap hero-inner">
      <div>
        <span class="hero-tag"><span class="dot"></span>${tag}</span>
        <h1>${title}</h1>
        <p class="hero-lead">${lead}</p>
        ${actions ? `<div class="hero-actions">${actions}</div>` : ""}
        ${facts ? `<ul class="hero-facts">${facts}</ul>` : ""}
      </div>
      ${heroCard()}
    </div>
  </section>`;
}

export function pageHead({ tag, title, lead, crumbs = "" }) {
  return `  <section class="page-head on-dark">
    <div class="wrap">
      ${crumbs ? `<nav class="breadcrumb" aria-label="Fil d'Ariane">${crumbs}</nav>` : ""}
      ${tag ? `<span class="hero-tag"><span class="dot"></span>${tag}</span>` : ""}
      <h1>${title}</h1>
      ${lead ? `<p>${lead}</p>` : ""}
    </div>
  </section>`;
}

export const BRANCHES = [
  {
    key: "digital",
    icon: "i-code",
    name: "SF Digital Solutions",
    short: "Branche logiciel de SF GROUP : applications SF MUSIQUE, SF BIBLE, SF SENTINEL, SF CONNECT et SF PROTECT.",
    long: "Branche logiciel de SF GROUP. Elle développe et édite les produits numériques du groupe : SF MUSIQUE (centre multimédia), SF BIBLE (lecture de la Bible), SF SENTINEL, SF CONNECT et SF PROTECT."
  },
  {
    key: "events",
    icon: "i-music",
    name: "SF Events",
    short: "Événementiel et créations musicales : packs Starter, Personal et Voice, options de création et commande en ligne.",
    long: "Branche événementiel et créations musicales de SF GROUP. Packs de création Starter, Personal et Voice, options (personnage, affiche, visualizer, remix, instrumental, réécriture, révision, clip IA) et commande sur WhatsApp ou par email."
  },
  {
    key: "learning",
    icon: "i-grad",
    name: "SF Learning",
    short: "Branche formation de SF GROUP : formation en ligne. Le catalogue détaillé est en cours de publication.",
    long: "Branche formation de SF GROUP. SF Learning propose des formations en ligne. Le catalogue détaillé (catégories, formations et tarifs) est en cours de publication."
  },
  {
    key: "immobilier",
    icon: "i-pin",
    name: "SF Immobilier",
    short: "Branche immobilier de SF GROUP : annonces de parcelles et terrains à Pointe-Noire.",
    long: "Branche immobilier de SF GROUP. SF Immobilier publie des annonces de parcelles et de terrains à Pointe-Noire : Ngoyo, Ngoyo marché central, Luango, Ngoyo centrale et Quartier 11 Morts."
  }
];

export function branchCards() {
  return `<div class="grid cols-2">
          ${BRANCHES.map((b) => `<article class="card branch-card reveal" data-branch-card="${b.key}">
            <span class="card-icon">${icon(b.icon)}</span>
            <h3>${b.name}</h3>
            <p>${b.short}</p>
            <a class="card-link" ${siteLink(b.key)}>Découvrir ${b.name} ${icon("i-arrow")}</a>
          </article>`).join("\n          ")}
        </div>`;
}

export function ctaBand({ title = "Une question, un projet ?", text = "Écrivez à SF GROUP sur WhatsApp ou par email. Nous vous orientons vers la bonne branche." } = {}) {
  return `  <section class="section">
    <div class="wrap">
      <div class="cta-band on-dark reveal">
        <div>
          <h2>${title}</h2>
          <p>${text}</p>
        </div>
        <div class="hero-actions" style="margin-top:0">
          <a class="btn btn-primary btn-lg" ${ext(wa("Bonjour SF GROUP, j'ai une question."))}>${icon("i-chat")}Écrire sur WhatsApp</a>
          <a class="btn btn-ghost btn-lg" href="mailto:${CONTACT.email}">${icon("i-mail")}Envoyer un email</a>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---- Fondateur et photos d'illustration --------------------------------- */

export function founderBlock() {
  return `<div class="founder reveal">
          <span class="founder-avatar" aria-hidden="true">FP</span>
          <div>
            <span class="eyebrow">Fondateur</span>
            <h2>${FOUNDER.name}</h2>
            <span class="founder-role">${FOUNDER.role} — ${FOUNDER.city}</span>
            <p>${FOUNDER.bio}</p>
            <div class="founder-links">
              <a class="btn btn-ghost btn-sm" ${ext(FOUNDER.linkedin)}>${icon("i-external")}Profil LinkedIn</a>
              <a class="btn btn-ghost btn-sm" href="mailto:${CONTACT.email}">${icon("i-mail")}Écrire à SF GROUP</a>
            </div>
          </div>
        </div>`;
}

export function founderSection({ alt = false } = {}) {
  return `  <section class="section${alt ? " section-alt" : ""}" id="fondateur">
    <div class="wrap">
      ${founderBlock()}
    </div>
  </section>`;
}

export function illustrationFigure({ src, alt, caption, width, height, badge = "Visuel d'illustration" }) {
  return `<figure class="photo-figure reveal">
          <img src="${src}" width="${width}" height="${height}" loading="lazy" alt="${alt}">
          <figcaption><span>${caption}</span><span class="photo-badge">${badge}</span></figcaption>
        </figure>`;
}

/* ---- Pages légales communes ---------------------------------------------- */

export function legalMentions(site) {
  const s = SITES[site];
  return page({
    site,
    active: "mentions-legales.html",
    title: `Mentions légales — ${s.label}`,
    description: `Mentions légales du site ${s.label}, branche de SF GROUP (Pointe-Noire, Congo).`,
    body: `${pageHead({ tag: "Informations légales", title: "Mentions légales", lead: `Mentions légales du site ${s.label}.`, crumbs: `<a href="index.html">${s.label}</a><span aria-hidden="true">›</span><span>Mentions légales</span>` })}
  <section class="section">
    <div class="wrap prose">
      <h2>Éditeur du site</h2>
      <p><strong>SF GROUP</strong> — groupe entrepreneurial.<br>
      Siège : ${CONTACT.address}.<br>
      Fondateur et représentant : ${FOUNDER.name}, fondateur de SF GROUP.<br>
      Email : <a href="mailto:${CONTACT.email}">${CONTACT.email}</a><br>
      Téléphone / WhatsApp : <a href="${CONTACT.tel}">${CONTACT.phone}</a></p>
      <p>Ce site est le site officiel de ${site === "group" ? "SF GROUP, maison mère du groupe" : `la branche ${s.label} de SF GROUP`}.</p>

      <h2 id="fondateur">Fondateur</h2>
      <p>${FOUNDER.bio}</p>
      <p>Profil LinkedIn : <a ${ext(FOUNDER.linkedin)}>linkedin.com/in/fredilain-oceny-pouna</a>.</p>

      <h2>Informations légales</h2>
      <p>Les numéros d'immatriculation officiels (RCCM, NIU) et les coordonnées complètes de l'éditeur seront ajoutés dans cette section dès réception des documents officiels. Aucune information non vérifiée n'est publiée ici.</p>

      <h2>Hébergement</h2>
      <p>Ce site est hébergé par GitHub Pages : GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis — <a ${ext("https://github.com")}>github.com</a>.</p>

      <h2>Propriété intellectuelle</h2>
      <p>L'ensemble des contenus de ce site (textes, logo officiel SF GROUP, captures d'écran, affiches et visuels) est la propriété de SF GROUP et de son représentant, sauf mention contraire. Toute reproduction, modification ou rediffusion du logo officiel SF GROUP sans autorisation écrite est interdite.</p>

      <h2>Liens externes</h2>
      <p>Ce site contient des liens vers des services externes (WhatsApp, TikTok, GitHub, Facebook Marketplace, site SF MUSIQUE). SF GROUP n'est pas responsable du contenu ni des conditions d'utilisation de ces services tiers.</p>

      <h2>Responsabilité</h2>
      <p>Les informations publiées sont fournies à titre indicatif et peuvent évoluer. Les prix, disponibilités et conditions sont confirmés avant toute commande ou tout engagement. Les produits en cours de développement sont signalés comme tels.</p>

      <h2>Droit applicable</h2>
      <p>Le présent site est soumis au droit congolais. En cas de litige, les juridictions compétentes sont celles de Pointe-Noire, République du Congo.</p>

      <h2 id="credits-photos">Crédits photos</h2>
      <p>Les photos d'illustration utilisées sur les sites de SF GROUP sont des photos libres de droits, utilisées avec leur mention de licence :</p>
      <ul>
        ${PHOTO_CREDITS.map(([usage, author, license, url]) => `<li>${usage} — ${author}, ${license}, <a ${ext(url)}>source</a>.</li>`).join("\n        ")}
      </ul>
      <p>Les captures d'écran de SF MUSIQUE, le visuel SF BIBLE, le visuel officiel SF PROTECT, l'affiche Luango et les photos réelles de parcelles fournies par SF GROUP sont des documents internes de SF GROUP. Le logo officiel SF GROUP n'est ni redessiné ni remplacé.</p>

      <p><em>Dernière mise à jour : décembre 2026.</em></p>
    </div>
  </section>`
  });
}

export function legalPrivacy(site) {
  const s = SITES[site];
  return page({
    site,
    active: "confidentialite.html",
    title: `Politique de confidentialité — ${s.label}`,
    description: `Politique de confidentialité du site ${s.label}, branche de SF GROUP.`,
    body: `${pageHead({ tag: "Vos données", title: "Politique de confidentialité", lead: `Comment le site ${s.label} traite vos données.`, crumbs: `<a href="index.html">${s.label}</a><span aria-hidden="true">›</span><span>Politique de confidentialité</span>` })}
  <section class="section">
    <div class="wrap prose">
      <h2>Principe</h2>
      <p>Ce site est un site vitrine statique. Il ne crée aucun compte, n'utilise aucun cookie publicitaire, n'installe aucun outil de mesure d'audience et ne collecte aucune donnée personnelle via un serveur.</p>

      <h2>Responsable du traitement</h2>
      <p>SF GROUP, groupe entrepreneurial basé à ${CONTACT.address}, représenté par son fondateur ${FOUNDER.name}. Contact pour toute question relative aux données : <a href="mailto:${CONTACT.email}">${CONTACT.email}</a> ou WhatsApp au <a href="${CONTACT.tel}">${CONTACT.phone}</a>.</p>

      <h2>Finalité et base légale</h2>
      <p>Les informations saisies dans les formulaires servent uniquement à préparer votre demande de devis, de commande ou de renseignement sur une annonce. Elles ne sont envoyées que si vous cliquez sur WhatsApp ou email : la base légale est votre consentement. Aucune prospection commerciale n'est réalisée et aucune décision automatisée n'est prise.</p>

      <h2>Destinataires et transferts</h2>
      <p>Si vous choisissez WhatsApp, le message est transmis par WhatsApp (Meta) ; si vous choisissez l'email, il est transmis par votre messagerie vers ${CONTACT.email}. Ces services peuvent traiter des données en dehors de la République du Congo, selon leurs propres conditions. Le profil LinkedIn du fondateur est un simple lien externe : aucune donnée n'est transmise par le site tant que vous ne cliquez pas.</p>

      <h2>Formulaires et boutons de contact</h2>
      <p>Les formulaires présents sur ce site (par exemple la demande de devis ou la commande de création) fonctionnent uniquement dans votre navigateur : ils préparent un message. Aucune de ces informations n'est envoyée à SF GROUP par le site lui-même.</p>
      <p>Lorsque vous cliquez sur un bouton WhatsApp ou email, votre application de messagerie s'ouvre avec le message préparé. Les informations que vous choisissez d'envoyer (nom, description du projet, coordonnées) sont alors transmises directement par WhatsApp ou par email, selon les conditions propres à ces services. Vous pouvez modifier ou ne pas envoyer le message.</p>

      <h2>Hébergement</h2>
      <p>Le site est hébergé par GitHub Pages (GitHub, Inc.). Comme tout serveur web, l'hébergeur peut enregistrer des journaux techniques (adresse IP, date et heure, page demandée) pour assurer la sécurité et le bon fonctionnement du service, selon sa propre politique de confidentialité.</p>

      <h2>Durée de conservation</h2>
      <p>SF GROUP ne conserve aucune donnée via ce site. Les messages reçus par WhatsApp ou par email sont conservés le temps nécessaire au traitement de la demande.</p>

      <h2>Vos droits</h2>
      <p>Pour toute question ou demande concernant vos données (accès, rectification ou suppression), écrivez à <a href="mailto:${CONTACT.email}">${CONTACT.email}</a> ou sur WhatsApp au <a href="${CONTACT.tel}">${CONTACT.phone}</a>.</p>

      <h2>Sécurité</h2>
      <p>Ce site ne demande jamais de mot de passe ni de paiement en ligne. Aucun paiement n'est encaissé directement sur ce site.</p>

      <p><em>Dernière mise à jour : décembre 2026.</em></p>
    </div>
  </section>`
  });
}
