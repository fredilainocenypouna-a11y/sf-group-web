/* SF GROUP — site institutionnel (group/) */
import {
  page, hero, pageHead, branchCards, ctaBand, icon, ext, siteLink, wa, CONTACT,
  legalMentions, legalPrivacy, BRANCHES, founderBlock, founderSection, illustrationFigure
} from "../lib/layout.mjs";

const home = page({
  site: "group",
  active: "index.html",
  title: "SF GROUP — Groupe entrepreneurial à Pointe-Noire",
  description: "SF GROUP réunit quatre branches à Pointe-Noire : SF Digital Solutions (logiciel), SF Learning (formation), SF Immobilier (parcelles et terrains) et SF Events (événementiel et créations musicales).",
  body: `${hero({
    tag: "Groupe entrepreneurial · Pointe-Noire, Congo",
    title: "SF GROUP, <em>quatre branches</em> à Pointe-Noire",
    lead: "SF GROUP réunit quatre branches à Pointe-Noire, en République du Congo : SF Digital Solutions (logiciels), SF Learning (formation), SF Immobilier (parcelles et terrains) et SF Events (événementiel et créations musicales).",
    actions: `<a class="btn btn-primary btn-lg" href="#branches">${icon("i-layers")}Découvrir les branches</a><a class="btn btn-ghost btn-lg" href="contact.html">${icon("i-mail")}Nous contacter</a>`,
    facts: `<li>${icon("i-pin")}Pointe-Noire, Congo</li><li>${icon("i-layers")}4 branches</li><li>${icon("i-code")}5 produits numériques</li>`
  })}

  <section class="section" id="branches">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Nos branches</span>
        <h2 class="section-title">Quatre métiers, une même maison mère</h2>
        <p class="section-lead">Chaque branche a son site dédié. Les produits numériques SF MUSIQUE, SF BIBLE, SF SENTINEL, SF CONNECT et SF PROTECT sont des produits de SF Digital Solutions, pas des entreprises indépendantes.</p>
      </div>
      ${branchCards()}
    </div>
  </section>

  <section class="section section-alt" id="produits">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Produits numériques</span>
        <h2 class="section-title">Les produits signés SF Digital Solutions</h2>
        <p class="section-lead">Cinq produits numériques portent la signature de la branche logiciel de SF GROUP. Chaque fiche indique le statut réel du produit.</p>
      </div>
      <div class="grid cols-3">
        <article class="card reveal">
          <span class="card-icon">${icon("i-music")}</span>
          <div class="badge-row"><span class="badge badge-soon">Bientôt disponible</span><span class="badge">Multimédia</span></div>
          <h3>SF MUSIQUE</h3>
          <p>Centre multimédia : musique, radios en direct, TV IPTV, podcasts et vidéos dans une seule app.</p>
          <a class="card-link" ${siteLink("digital", "produits.html#sf-musique")}>Voir la fiche SF MUSIQUE ${icon("i-arrow")}</a>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-book")}</span>
          <div class="badge-row"><span class="badge badge-neutral">En développement</span><span class="badge">Bible</span></div>
          <h3>SF BIBLE</h3>
          <p>Application de lecture de la Bible : 66 livres, recherche, lecture vocale, plans de lecture, notes et favoris.</p>
          <a class="card-link" ${siteLink("digital", "produits.html#sf-bible")}>Voir la fiche SF BIBLE ${icon("i-arrow")}</a>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-target")}</span>
          <div class="badge-row"><span class="badge badge-neutral">Fiche en préparation</span></div>
          <h3>SF SENTINEL</h3>
          <p>Produit numérique de SF Digital Solutions. Les informations publiques seront ajoutées dès qu'elles seront confirmées.</p>
          <a class="card-link" ${siteLink("digital", "produits.html#sf-sentinel")}>Voir la fiche ${icon("i-arrow")}</a>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-plug")}</span>
          <div class="badge-row"><span class="badge badge-neutral">Fiche en préparation</span></div>
          <h3>SF CONNECT</h3>
          <p>Produit numérique de SF Digital Solutions. Les informations publiques seront ajoutées dès qu'elles seront confirmées.</p>
          <a class="card-link" ${siteLink("digital", "produits.html#sf-connect")}>Voir la fiche ${icon("i-arrow")}</a>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-shield")}</span>
          <div class="badge-row"><span class="badge badge-neutral">Fiche en préparation</span></div>
          <h3>SF PROTECT</h3>
          <p>Produit numérique de SF Digital Solutions. Un visuel de marque existe ; les fonctionnalités ne sont pas encore communiquées.</p>
          <a class="card-link" ${siteLink("digital", "produits.html#sf-protect")}>Voir la fiche ${icon("i-arrow")}</a>
        </article>
      </div>
      <div class="hero-actions">
        <a class="btn btn-primary" ${siteLink("digital", "produits.html")}>${icon("i-layers")}Tous les produits</a>
        <a class="btn btn-ghost" ${siteLink("digital", "portfolio.html")}>${icon("i-image")}Voir le portfolio</a>
      </div>
    </div>
  </section>

  <section class="section" id="actualites">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Actualités</span>
        <h2 class="section-title">Ce qui est publié aujourd'hui</h2>
        <p class="section-lead">Les annonces officielles du groupe et de ses branches.</p>
      </div>
      <div class="news">
        <article class="news-item reveal">
          <span class="card-icon">${icon("i-music")}</span>
          <div>
            <h3>SF MUSIQUE 5.0 : la sortie sera annoncée sur TikTok @sfmusique</h3>
            <p>SF MUSIQUE 5.0 n'est pas encore publiée publiquement. La date de sortie et les informations de téléchargement seront annoncées sur le compte TikTok @sfmusique et par WhatsApp.</p>
            <a class="card-link" ${ext(CONTACT.siteMusique)}>Voir la page vitrine ${icon("i-external")}</a>
          </div>
        </article>
        <article class="news-item reveal">
          <span class="card-icon">${icon("i-calendar")}</span>
          <div>
            <h3>SF Events publie sa grille de packs et d'options</h3>
            <p>Packs Starter (5 000 FCFA), Personal (10 000 FCFA) et Voice (20 000 FCFA), options de création, acompte de 50 % à la commande et délai de 24 à 72 h.</p>
            <a class="card-link" ${siteLink("events")}>Voir SF Events ${icon("i-arrow")}</a>
          </div>
        </article>
        <article class="news-item reveal">
          <span class="card-icon">${icon("i-pin")}</span>
          <div>
            <h3>SF Immobilier : six annonces de parcelles et terrains à Pointe-Noire</h3>
            <p>Ngoyo, Ngoyo marché central, Luango, Ngoyo centrale, Quartier 11 Morts et une parcelle de 500 m² avec construction existante.</p>
            <a class="card-link" ${siteLink("immobilier")}>Voir SF Immobilier ${icon("i-arrow")}</a>
          </div>
        </article>
      </div>
      <div class="hero-actions">
        <a class="btn btn-ghost" href="actualites.html">${icon("i-list")}Toutes les actualités</a>
      </div>
    </div>
  </section>

${founderSection({ alt: true })}

${ctaBand()}`
});

const about = page({
  site: "group",
  active: "a-propos.html",
  title: "À propos — SF GROUP",
  description: "SF GROUP est un groupe entrepreneurial basé à Pointe-Noire, en République du Congo. Il réunit quatre branches : digital, events, learning et immobilier.",
  body: `${pageHead({
    tag: "À propos",
    title: "SF GROUP, groupe entrepreneurial",
    lead: "SF GROUP est un groupe entrepreneurial basé à Pointe-Noire, en République du Congo, dirigé par Fredilain Oceny Pouna.",
    crumbs: `<a href="index.html">SF GROUP</a><span aria-hidden="true">›</span><span>À propos</span>`
  })}

  <section class="section">
    <div class="wrap split">
      <div>
        <span class="eyebrow">Qui sommes-nous</span>
        <h2 class="section-title">Une maison mère, quatre branches</h2>
        <div class="prose">
          <p>SF GROUP fédère quatre branches complémentaires : <strong>SF Digital Solutions</strong> (logiciel), <strong>SF Learning</strong> (formation), <strong>SF Immobilier</strong> (parcelles et terrains) et <strong>SF Events</strong> (événementiel et créations musicales).</p>
          <p>Les produits numériques <strong>SF MUSIQUE</strong>, <strong>SF BIBLE</strong>, <strong>SF SENTINEL</strong>, <strong>SF CONNECT</strong> et <strong>SF PROTECT</strong> sont des produits de SF Digital Solutions. Ce ne sont pas des entreprises indépendantes.</p>
          <p>Chaque branche dispose de son propre site, relié aux autres par le menu « Nos sites » et par le pied de page.</p>
        </div>
      </div>
      <div class="panel">
        <img class="panel-logo" src="../design-system/brand/sf-group-logo.webp" width="840" height="472" alt="Logo officiel SF GROUP">
        <h3 class="panel-title">SF GROUP — Pointe-Noire</h3>
        <p>${CONTACT.address}</p>
        <div class="hero-actions" style="margin-top:18px">
          <a class="btn btn-primary" href="contact.html">${icon("i-mail")}Nous contacter</a>
        </div>
      </div>
    </div>
    <div class="wrap">
      <div class="stat-row">
        <div class="stat"><strong>4</strong><span>branches : digital, events, learning, immobilier</span></div>
        <div class="stat"><strong>5</strong><span>produits numériques signés SF Digital Solutions</span></div>
        <div class="stat"><strong>Pointe-Noire</strong><span>siège du groupe, en République du Congo</span></div>
      </div>
    </div>
  </section>

  <section class="section section-alt" id="fondateur">
    <div class="wrap">
      ${founderBlock()}
    </div>
  </section>

  <section class="section">
    <div class="wrap photo-band">
      ${illustrationFigure({ src: "../design-system/photos/pointe-noire.webp", alt: "Vue d'une rue de Pointe-Noire, République du Congo", caption: "Pointe-Noire, République du Congo — photo d'illustration (ArnoBOUJIKA, CC BY 4.0, Wikimedia Commons).", width: 960, height: 720 })}
      <div>
        <span class="eyebrow">Pointe-Noire, Congo</span>
        <h2 class="section-title">Basé à Pointe-Noire</h2>
        <div class="prose">
          <p>SF GROUP est un groupe entrepreneurial basé à Pointe-Noire, en République du Congo. Son siège se trouve à ${CONTACT.address}.</p>
          <p>Le groupe y réunit quatre branches : SF Digital Solutions (logiciel), SF Events (événementiel et créations musicales), SF Learning (formation en ligne) et SF Immobilier (parcelles et terrains).</p>
        </div>
        <div class="hero-actions">
          <a class="btn btn-primary" href="contact.html">${icon("i-mail")}Nous contacter</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Nos branches</span>
        <h2 class="section-title">Les activités du groupe</h2>
      </div>
      ${branchCards()}
    </div>
  </section>

${ctaBand()}`
});

const branches = page({
  site: "group",
  active: "branches.html",
  title: "Les branches — SF GROUP",
  description: "Les quatre branches de SF GROUP : SF Digital Solutions (logiciel), SF Events (événementiel et créations musicales), SF Learning (formation) et SF Immobilier (parcelles et terrains).",
  body: `${pageHead({
    tag: "Branches",
    title: "Les branches de SF GROUP",
    lead: "Quatre branches, un même groupe. Chaque site présente les offres réelles de sa branche.",
    crumbs: `<a href="index.html">SF GROUP</a><span aria-hidden="true">›</span><span>Branches</span>`
  })}

  <section class="section">
    <div class="wrap">
      <div class="grid cols-2">
        ${BRANCHES.map((b) => `<article class="card branch-card reveal" data-branch-card="${b.key}">
          <span class="card-icon">${icon(b.icon)}</span>
          <h2 style="font-size:1.25rem;letter-spacing:-.01em">${b.name}</h2>
          <p>${b.long}</p>
          <a class="card-link" ${siteLink(b.key)}>Ouvrir le site ${b.name} ${icon("i-arrow")}</a>
        </article>`).join("\n        ")}
      </div>
      <div class="note note-neutral" style="margin-top:28px">
        ${icon("i-info")}
        <div><strong>Navigation entre les sites.</strong> Depuis chaque site de branche, le menu « Nos sites » et le pied de page permettent de revenir à SF GROUP et de passer aux autres branches.</div>
      </div>
    </div>
  </section>

${ctaBand()}`
});

const produits = page({
  site: "group",
  active: "produits.html",
  title: "Produits — SF GROUP",
  description: "Les produits numériques de SF GROUP, développés par SF Digital Solutions : SF MUSIQUE, SF BIBLE, SF SENTINEL, SF CONNECT et SF PROTECT.",
  body: `${pageHead({
    tag: "Produits",
    title: "Les produits de SF GROUP",
    lead: "Les produits numériques de SF GROUP sont développés par SF Digital Solutions, branche logiciel du groupe.",
    crumbs: `<a href="index.html">SF GROUP</a><span aria-hidden="true">›</span><span>Produits</span>`
  })}

  <section class="section">
    <div class="wrap">
      <div class="note note-neutral" style="margin-bottom:28px">
        ${icon("i-info")}
        <div><strong>Statut des produits.</strong> Seul SF MUSIQUE dispose aujourd'hui d'une page vitrine publique et de captures d'écran. Les autres produits sont présentés avec le niveau d'information confirmé à ce jour.</div>
      </div>
      <div class="grid cols-2">
        <article class="card reveal">
          <span class="card-icon">${icon("i-music")}</span>
          <div class="badge-row"><span class="badge badge-soon">Bientôt disponible</span><span class="badge">Produit SF Digital Solutions</span></div>
          <h2 style="font-size:1.3rem">SF MUSIQUE</h2>
          <p>Centre multimédia pour ordinateur : musique locale, radios en direct, TV IPTV, podcasts et vidéos dans une seule application. SF MUSIQUE 5.0 n'est pas encore publiée publiquement.</p>
          <div class="hero-actions" style="margin-top:8px">
            <a class="btn btn-primary btn-sm" ${siteLink("digital", "produits.html#sf-musique")}>Fiche détaillée</a>
            <a class="btn btn-ghost btn-sm" ${ext(CONTACT.siteMusique)}>${icon("i-external")}Site vitrine</a>
            <a class="btn btn-ghost btn-sm" ${ext(CONTACT.tiktok)}>${icon("i-external")}TikTok @sfmusique</a>
          </div>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-book")}</span>
          <div class="badge-row"><span class="badge badge-neutral">En développement</span><span class="badge">Produit SF Digital Solutions</span></div>
          <h2 style="font-size:1.3rem">SF BIBLE</h2>
          <p>Application de lecture de la Bible pour ordinateur : 66 livres, recherche par référence ou mot-clé, lecture vocale, plans de lecture, surlignage, notes et favoris. L'application n'est pas encore publiée publiquement.</p>
          <div class="hero-actions" style="margin-top:8px">
            <a class="btn btn-primary btn-sm" ${siteLink("digital", "produits.html#sf-bible")}>Fiche détaillée</a>
          </div>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-target")}</span>
          <div class="badge-row"><span class="badge badge-neutral">Fiche en préparation</span><span class="badge">Produit SF Digital Solutions</span></div>
          <h2 style="font-size:1.3rem">SF SENTINEL</h2>
          <p>Produit numérique de SF Digital Solutions. Aucune information publique (fonctionnalités, date de sortie, tarif) n'est disponible à ce jour.</p>
          <div class="hero-actions" style="margin-top:8px">
            <a class="btn btn-primary btn-sm" ${siteLink("digital", "produits.html#sf-sentinel")}>Voir la fiche</a>
          </div>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-plug")}</span>
          <div class="badge-row"><span class="badge badge-neutral">Fiche en préparation</span><span class="badge">Produit SF Digital Solutions</span></div>
          <h2 style="font-size:1.3rem">SF CONNECT</h2>
          <p>Produit numérique de SF Digital Solutions. Aucune information publique (fonctionnalités, date de sortie, tarif) n'est disponible à ce jour.</p>
          <div class="hero-actions" style="margin-top:8px">
            <a class="btn btn-primary btn-sm" ${siteLink("digital", "produits.html#sf-connect")}>Voir la fiche</a>
          </div>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-shield")}</span>
          <div class="badge-row"><span class="badge badge-neutral">Fiche en préparation</span><span class="badge">Produit SF Digital Solutions</span></div>
          <h2 style="font-size:1.3rem">SF PROTECT</h2>
          <p>Produit numérique de SF Digital Solutions. Un visuel de marque SF PROTECT existe ; les fonctionnalités et la date de sortie ne sont pas encore communiquées.</p>
          <div class="hero-actions" style="margin-top:8px">
            <a class="btn btn-primary btn-sm" ${siteLink("digital", "produits.html#sf-protect")}>Voir la fiche</a>
          </div>
        </article>
      </div>
    </div>
  </section>

${ctaBand()}`
});

const actualites = page({
  site: "group",
  active: "actualites.html",
  title: "Actualités — SF GROUP",
  description: "Les actualités publiées par SF GROUP et ses branches : SF MUSIQUE, SF Events, SF Immobilier, SF Learning.",
  body: `${pageHead({
    tag: "Actualités",
    title: "Actualités du groupe",
    lead: "Les informations publiées par SF GROUP et ses branches.",
    crumbs: `<a href="index.html">SF GROUP</a><span aria-hidden="true">›</span><span>Actualités</span>`
  })}

  <section class="section">
    <div class="wrap">
      <div class="news">
        <article class="news-item reveal">
          <span class="card-icon">${icon("i-music")}</span>
          <div>
            <div class="badge-row"><span class="badge badge-soon">SF MUSIQUE</span></div>
            <h2>SF MUSIQUE 5.0 : la sortie sera annoncée sur TikTok @sfmusique</h2>
            <p>SF MUSIQUE 5.0 n'est pas encore publiée publiquement. La date de sortie et les informations de téléchargement seront annoncées sur le compte TikTok @sfmusique et par WhatsApp.</p>
            <a class="card-link" ${ext(CONTACT.tiktok)}>Ouvrir TikTok @sfmusique ${icon("i-external")}</a>
          </div>
        </article>
        <article class="news-item reveal">
          <span class="card-icon">${icon("i-globe")}</span>
          <div>
            <div class="badge-row"><span class="badge badge-live">En ligne</span></div>
            <h2>La page vitrine de SF MUSIQUE est en ligne</h2>
            <p>Les écrans de l'application, ses fonctionnalités et les nouveautés sont présentés sur la page vitrine officielle de SF MUSIQUE.</p>
            <a class="card-link" ${ext(CONTACT.siteMusique)}>Voir la page vitrine ${icon("i-external")}</a>
          </div>
        </article>
        <article class="news-item reveal">
          <span class="card-icon">${icon("i-calendar")}</span>
          <div>
            <div class="badge-row"><span class="badge">SF Events</span></div>
            <h2>SF Events publie sa grille de packs et d'options</h2>
            <p>Packs Starter (5 000 FCFA), Personal (10 000 FCFA) et Voice (20 000 FCFA), options de création, acompte de 50 % à la commande et délai de 24 à 72 h.</p>
            <a class="card-link" ${siteLink("events")}>Voir SF Events ${icon("i-arrow")}</a>
          </div>
        </article>
        <article class="news-item reveal">
          <span class="card-icon">${icon("i-pin")}</span>
          <div>
            <div class="badge-row"><span class="badge">SF Immobilier</span></div>
            <h2>SF Immobilier : six annonces de parcelles et terrains à Pointe-Noire</h2>
            <p>Ngoyo, Ngoyo marché central, Luango, Ngoyo centrale, Quartier 11 Morts et une parcelle de 500 m² avec construction existante.</p>
            <a class="card-link" ${siteLink("immobilier")}>Voir SF Immobilier ${icon("i-arrow")}</a>
          </div>
        </article>
        <article class="news-item reveal">
          <span class="card-icon">${icon("i-grad")}</span>
          <div>
            <div class="badge-row"><span class="badge badge-neutral">SF Learning</span></div>
            <h2>SF Learning : le catalogue détaillé est en cours de publication</h2>
            <p>Les catégories, les formations et les tarifs de SF Learning seront publiés sur le site de la branche dès qu'ils auront été communiqués.</p>
            <a class="card-link" ${siteLink("learning")}>Voir SF Learning ${icon("i-arrow")}</a>
          </div>
        </article>
      </div>
    </div>
  </section>`
});

const contact = page({
  site: "group",
  active: "contact.html",
  title: "Contact — SF GROUP",
  description: "Contacter SF GROUP à Pointe-Noire : Avenue des Esclaves, Arrondissement N°6 Ngoyo. Email fredipouna@gmail.com, WhatsApp +242 06 109 04 52.",
  body: `${pageHead({
    tag: "Contact",
    title: "Contacter SF GROUP",
    lead: "Écrivez à SF GROUP pour toute question sur le groupe, ses branches ou ses produits.",
    crumbs: `<a href="index.html">SF GROUP</a><span aria-hidden="true">›</span><span>Contact</span>`
  })}

  <section class="section">
    <div class="wrap">
      <div class="contact-grid">
        <div class="contact-card">
          <span class="card-icon">${icon("i-pin")}</span>
          <div><strong>Adresse</strong><span>${CONTACT.address}</span></div>
        </div>
        <a class="contact-card" href="mailto:${CONTACT.email}">
          <span class="card-icon">${icon("i-mail")}</span>
          <div><strong>Email</strong><span>${CONTACT.email}</span></div>
        </a>
        <a class="contact-card" ${ext(wa("Bonjour SF GROUP, j'ai une question."))}>
          <span class="card-icon">${icon("i-chat")}</span>
          <div><strong>WhatsApp</strong><span>${CONTACT.phone}</span></div>
        </a>
        <a class="contact-card" href="${CONTACT.tel}">
          <span class="card-icon">${icon("i-phone")}</span>
          <div><strong>Téléphone</strong><span>${CONTACT.phone}</span></div>
        </a>
        <a class="contact-card" ${ext(CONTACT.tiktok)}>
          <span class="card-icon">${icon("i-video")}</span>
          <div><strong>TikTok</strong><span>@sfmusique — nouveautés SF MUSIQUE en vidéo</span></div>
        </a>
        <a class="contact-card" ${ext(CONTACT.siteMusique)}>
          <span class="card-icon">${icon("i-globe")}</span>
          <div><strong>Site SF MUSIQUE</strong><span>Page vitrine officielle de SF MUSIQUE</span></div>
        </a>
      </div>

      <div class="split" style="margin-top:40px">
        <div class="panel">
          <h2 style="font-size:1.3rem">Écrire à SF GROUP</h2>
          <p style="margin-top:8px">Choisissez le canal qui vous convient. Le message WhatsApp s'ouvre pré-rempli ; vous pouvez le modifier avant l'envoi.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" ${ext(wa("Bonjour SF GROUP, j'ai une question."))}>${icon("i-chat")}Écrire sur WhatsApp</a>
            <a class="btn btn-ghost" href="mailto:${CONTACT.email}">${icon("i-mail")}Envoyer un email</a>
          </div>
        </div>
        <div>
          <span class="eyebrow">Par branche</span>
          <h2 class="section-title">Contacter une branche</h2>
          <div class="grid cols-2">
            <a class="contact-card" ${siteLink("digital", "devis.html")}>
              <span class="card-icon">${icon("i-code")}</span>
              <div><strong>SF Digital Solutions</strong><span>Demander un devis</span></div>
            </a>
            <a class="contact-card" ${siteLink("events", "commander.html")}>
              <span class="card-icon">${icon("i-music")}</span>
              <div><strong>SF Events</strong><span>Commander une création</span></div>
            </a>
            <a class="contact-card" ${siteLink("immobilier")}>
              <span class="card-icon">${icon("i-pin")}</span>
              <div><strong>SF Immobilier</strong><span>Voir les annonces</span></div>
            </a>
            <a class="contact-card" ${siteLink("learning")}>
              <span class="card-icon">${icon("i-grad")}</span>
              <div><strong>SF Learning</strong><span>Informations sur les formations</span></div>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>`
});

export const pages = {
  "index.html": home,
  "a-propos.html": about,
  "branches.html": branches,
  "produits.html": produits,
  "actualites.html": actualites,
  "contact.html": contact,
  "mentions-legales.html": legalMentions("group"),
  "confidentialite.html": legalPrivacy("group")
};
