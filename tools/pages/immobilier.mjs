/* SF Immobilier — annonces de parcelles et terrains (immobilier/) */
import {
  page, hero, pageHead, icon, ext, wa, CONTACT,
  legalMentions, legalPrivacy
} from "../lib/layout.mjs";

function fmt(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

const LISTINGS = [
  {
    id: "ngoyo",
    order: 1,
    quartier: "ngoyo",
    loc: "Ngoyo",
    title: "Parcelle à Ngoyo",
    price: 9000000,
    source: "Annonce publiée sur Facebook Marketplace par SF GROUP (SF Groupp)."
  },
  {
    id: "ngoyo-marche",
    order: 2,
    quartier: "ngoyo",
    loc: "Ngoyo, marché central",
    title: "Parcelle — Ngoyo, marché central",
    price: 12000000,
    source: "Annonce publiée sur Facebook Marketplace par SF GROUP (SF Groupp)."
  },
  {
    id: "luango",
    order: 3,
    quartier: "luango",
    loc: "Luango",
    title: "Terrain à Luango — lot de 500 m²",
    price: 3000000,
    image: "assets/luango-affiche.webp",
    alt: "Affiche officielle SF IMMOBILIER : terrain à vendre à Luango, secteur Pointe-Indienne, 1 000 m² divisible en 2 lots de 500 m².",
    badge: "Affiche officielle",
    badgeClass: "badge-soon",
    meta: "Terrain de 1 000 m² divisible en 2 lots de 500 m². Lot de 500 m² : 3 000 000 FCFA ; terrain de 1 000 m² : 6 000 000 FCFA. Prix légèrement négociable.",
    source: "Source : affiche officielle SF IMMOBILIER (secteur Pointe-Indienne). Contact affiché sur l'affiche : +242 06 109 04 52 / +242 05 303 07 30."
  },
  {
    id: "parcelle-500-construction",
    order: 4,
    quartier: "autre",
    loc: "Pointe-Noire",
    title: "Parcelle de 500 m² avec construction existante",
    price: 10500000,
    meta: "Parcelle de 500 m² avec construction existante.",
    source: "Annonce publiée sur Facebook Marketplace par SF GROUP (SF Groupp)."
  },
  {
    id: "ngoyo-centrale",
    order: 5,
    quartier: "ngoyo",
    loc: "Ngoyo centrale",
    title: "Parcelle — Ngoyo centrale",
    price: 40000000,
    source: "Annonce publiée sur Facebook Marketplace par SF GROUP (SF Groupp)."
  },
  {
    id: "quartier-11-morts",
    order: 6,
    quartier: "11-morts",
    loc: "Quartier 11 Morts",
    title: "Parcelle — Quartier 11 Morts",
    price: 5000000,
    source: "Annonce publiée sur Facebook Marketplace par SF GROUP (SF Groupp)."
  }
];

function plotArt(i) {
  return `<svg class="art" viewBox="0 0 480 300" role="img" aria-label="Illustration : parcelle délimitée">
          <defs>
            <linearGradient id="pg${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0F3272"/><stop offset="1" stop-color="#040D20"/></linearGradient>
            <linearGradient id="pl${i}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#E7A21A" stop-opacity="0"/><stop offset="1" stop-color="#E7A21A" stop-opacity=".32"/></linearGradient>
          </defs>
          <rect width="480" height="300" fill="url(#pg${i})"/>
          <path d="M0 215 L480 160 L480 300 L0 300Z" fill="url(#pl${i})"/>
          <g stroke="#E7A21A" stroke-width="3" fill="none" stroke-linejoin="round">
            <path d="M118 188 L250 116 L382 148 L392 196 L262 232 L126 216 Z"/>
            <path d="M184 152 L197 224" stroke-dasharray="6 7" stroke-width="2" opacity=".8"/>
            <path d="M316 132 L327 214" stroke-dasharray="6 7" stroke-width="2" opacity=".8"/>
          </g>
          <g fill="#fff">
            <circle cx="118" cy="188" r="6"/><circle cx="250" cy="116" r="6"/><circle cx="382" cy="148" r="6"/><circle cx="392" cy="196" r="6"/><circle cx="262" cy="232" r="6"/><circle cx="126" cy="216" r="6"/>
          </g>
          <g fill="#E7A21A" opacity=".9">
            <rect x="392" y="30" width="9" height="52"/><path d="M401 30 l26 9 -26 9z"/>
          </g>
          <g fill="#fff" opacity=".82" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700">
            <text x="30" y="42">VISUEL D'ILLUSTRATION</text>
            <text x="30" y="60" opacity=".75" font-weight="500">Photo de l'annonce non disponible</text>
          </g>
        </svg>`;
}

function listingCard(l, i) {
  const media = l.image
    ? `<img src="${l.image}" loading="lazy" alt="${l.alt}">`
    : plotArt(i);
  const badgeClass = l.badgeClass || "badge-dark";
  const badgeLabel = l.badge || "Visuel d'illustration";
  const msg = "Bonjour SF Immobilier, je suis interesse(e) par l'annonce : " + l.title + " (" + l.loc + ") - " + fmt(l.price) + " FCFA. Merci de me donner plus d'informations.";
  return `<article class="listing" data-quartier="${l.quartier}" data-price="${l.price}" data-order="${l.order}" id="annonce-${l.id}">
        <div class="listing-media">
          ${media}
          <span class="listing-badge badge ${badgeClass}">${badgeLabel}</span>
        </div>
        <div class="listing-body">
          <span class="listing-loc">${icon("i-pin")}${l.loc}</span>
          <h3>${l.title}</h3>
          <div class="listing-price">${fmt(l.price)}<small>FCFA</small></div>
          ${l.meta ? `<p class="listing-meta">${l.meta}</p>` : ""}
          <p class="listing-ref">${l.source}</p>
          <a class="btn btn-primary btn-sm" ${ext(wa(msg))}>${icon("i-chat")}Se renseigner</a>
        </div>
      </article>`;
}

const FILTER_SCRIPT = `<script>
(function () {
  var q = document.getElementById("f-quartier");
  var s = document.getElementById("f-tri");
  var grid = document.getElementById("listing-grid");
  var count = document.getElementById("listing-count");
  if (!q || !s || !grid) return;
  var items = Array.prototype.slice.call(grid.querySelectorAll(".listing"));
  function apply() {
    var val = q.value;
    var visible = items.filter(function (el) {
      var ok = val === "all" || el.getAttribute("data-quartier") === val;
      el.hidden = !ok;
      return ok;
    });
    visible.sort(function (a, b) {
      if (s.value === "asc") return (+a.getAttribute("data-price")) - (+b.getAttribute("data-price"));
      if (s.value === "desc") return (+b.getAttribute("data-price")) - (+a.getAttribute("data-price"));
      return (+a.getAttribute("data-order")) - (+b.getAttribute("data-order"));
    });
    visible.forEach(function (el) { grid.appendChild(el); });
    count.textContent = visible.length + (visible.length > 1 ? " annonces affichees" : " annonce affichee");
  }
  q.addEventListener("change", apply);
  s.addEventListener("change", apply);
  apply();
})();
</script>`;

const home = page({
  site: "immobilier",
  active: "index.html",
  title: "SF Immobilier — Parcelles et terrains à Pointe-Noire",
  description: "Annonces de parcelles et terrains à Pointe-Noire publiées par SF GROUP : Ngoyo, Ngoyo marché central, Luango, Ngoyo centrale, Quartier 11 Morts, parcelle 500 m² avec construction.",
  script: FILTER_SCRIPT,
  body: `${hero({
    tag: "Branche immobilier de SF GROUP · Pointe-Noire",
    title: "SF Immobilier — <em>parcelles et terrains</em> à Pointe-Noire",
    lead: "Annonces de parcelles et terrains publiées par SF GROUP à Pointe-Noire, en République du Congo. Les descriptions et les prix reprennent les annonces publiées, sans modification.",
    actions: `<a class="btn btn-primary btn-lg" href="#annonces">${icon("i-home")}Voir les annonces</a><a class="btn btn-ghost btn-lg" ${ext(wa("Bonjour SF Immobilier, je souhaite des informations sur vos parcelles et terrains."))}>${icon("i-chat")}Se renseigner</a>`,
    facts: `<li>${icon("i-pin")}Pointe-Noire, Congo</li><li>${icon("i-home")}6 annonces publiées</li><li>${icon("i-phone")}${CONTACT.phone}</li>`
  })}

  <section class="section" id="annonces">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Annonces</span>
        <h2 class="section-title">Parcelles et terrains disponibles</h2>
        <p class="section-lead">Six annonces publiées par SF GROUP. Cliquez sur « Se renseigner » pour demander des informations sur une parcelle sur WhatsApp.</p>
      </div>
      <div class="note note-neutral" style="margin-bottom:24px">
        ${icon("i-info")}
        <div><strong>Source des annonces.</strong> Les prix et descriptions reprennent les annonces publiées sur Facebook Marketplace (SF Groupp) et l'affiche officielle Luango. Aucun prix ni aucune description n'a été modifié.</div>
      </div>
      <div class="filter-bar">
        <label for="f-quartier">Quartier</label>
        <select class="select" id="f-quartier">
          <option value="all">Tous les quartiers</option>
          <option value="ngoyo">Ngoyo</option>
          <option value="luango">Luango</option>
          <option value="11-morts">Quartier 11 Morts</option>
          <option value="autre">Autre / non précisé</option>
        </select>
        <label for="f-tri">Trier par</label>
        <select class="select" id="f-tri">
          <option value="order">Ordre de publication</option>
          <option value="asc">Prix croissant</option>
          <option value="desc">Prix décroissant</option>
        </select>
        <span class="filter-count" id="listing-count" aria-live="polite">6 annonces affichées</span>
      </div>
      <div class="listing-grid" id="listing-grid">
      ${LISTINGS.map((l, i) => listingCard(l, i + 1)).join("\n      ")}
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Informations importantes</span>
        <h2 class="section-title">Avant de vous renseigner</h2>
      </div>
      <div class="grid cols-3">
        <article class="card reveal">
          <span class="card-icon">${icon("i-list")}</span>
          <h3>Annonces publiées</h3>
          <p>Les six annonces reprennent les informations publiées par SF GROUP. Aucun prix, aucune surface et aucune description n'ont été ajoutés.</p>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-image")}</span>
          <h3>Photos</h3>
          <p>Les photos des annonces Marketplace ne sont pas encore disponibles sur ce site. Cinq annonces affichent un visuel d'illustration créé pour SF GROUP ; l'annonce Luango utilise l'affiche officielle.</p>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-shield")}</span>
          <h3>Avant tout engagement</h3>
          <p>La disponibilité et le prix de chaque parcelle doivent être confirmés avec SF Immobilier avant tout versement. Aucun paiement n'est demandé sur ce site.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section" id="contact">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Contact</span>
        <h2 class="section-title">Contacter SF Immobilier</h2>
        <p class="section-lead">Pour visiter une parcelle ou poser une question, écrivez sur WhatsApp ou appelez SF GROUP.</p>
      </div>
      <div class="contact-grid">
        <a class="contact-card" ${ext(wa("Bonjour SF Immobilier, je souhaite des informations sur vos parcelles et terrains."))}>
          <span class="card-icon">${icon("i-chat")}</span>
          <div><strong>WhatsApp</strong><span>${CONTACT.phone}</span></div>
        </a>
        <a class="contact-card" href="${CONTACT.tel}">
          <span class="card-icon">${icon("i-phone")}</span>
          <div><strong>Téléphone</strong><span>${CONTACT.phone}</span></div>
        </a>
        <div class="contact-card">
          <span class="card-icon">${icon("i-pin")}</span>
          <div><strong>Adresse</strong><span>${CONTACT.address}</span></div>
        </div>
      </div>
      <div class="note note-neutral" style="margin-top:22px">
        ${icon("i-info")}
        <div>Le second numéro affiché sur l'affiche Luango est le +242 05 303 07 30.</div>
      </div>
    </div>
  </section>`
});

export const pages = {
  "index.html": home,
  "mentions-legales.html": legalMentions("immobilier"),
  "confidentialite.html": legalPrivacy("immobilier")
};
