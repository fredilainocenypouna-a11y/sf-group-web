/* SF Immobilier — annonces de parcelles et terrains (immobilier/) */
import {
  page, hero, pageHead, icon, ext, wa, CONTACT,
  legalMentions, legalPrivacy, founderSection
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
    image: "assets/terrain-1.webp",
    alt: "Illustration : prairie clôturée, photo libre de droits (ne correspond pas au bien annoncé)",
    facts: [
      ["Quartier", "Ngoyo"],
      ["Surface", "Non précisée"],
      ["Disponibilité", "À confirmer avec SF Immobilier"]
    ],
    source: "Annonce publiée sur Facebook Marketplace par SF GROUP (SF Groupp)."
  },
  {
    id: "ngoyo-marche",
    order: 2,
    quartier: "ngoyo",
    loc: "Ngoyo, marché central",
    title: "Parcelle — Ngoyo, marché central",
    price: 12000000,
    image: "assets/terrain-2.webp",
    alt: "Illustration : champ vert traversé par un chemin, photo libre de droits (ne correspond pas au bien annoncé)",
    facts: [
      ["Quartier", "Ngoyo (marché central)"],
      ["Surface", "Non précisée"],
      ["Disponibilité", "À confirmer avec SF Immobilier"]
    ],
    source: "Annonce publiée sur Facebook Marketplace par SF GROUP (SF Groupp)."
  },
  {
    id: "luango",
    order: 3,
    quartier: "luango",
    loc: "Luango",
    title: "Terrain à Luango — lot de 500 m²",
    price: 3000000,
    image: "assets/luango-bornage.webp",
    alt: "Photo réelle : parcelle en cours de bornage dans une prairie côtière, poteau de borne planté dans l'herbe, mer à l'horizon (secteur Pointe-Indienne, photo fournie par SF GROUP).",
    badge: "Photo réelle",
    badgeClass: "badge-live",
    w: 960,
    h: 600,
    meta: "Terrain de 1 000 m² divisible en 2 lots de 500 m². Lot de 500 m² : 3 000 000 FCFA ; terrain de 1 000 m² : 6 000 000 FCFA. Prix légèrement négociable.",
    facts: [
      ["Quartier", "Luango (secteur Pointe-Indienne)"],
      ["Surface", "Lot de 500 m² (terrain de 1 000 m² divisible)"],
      ["Disponibilité", "À confirmer avec SF Immobilier"]
    ],
    poster: "assets/luango-affiche.webp",
    source: "Source : affiche officielle SF IMMOBILIER (secteur Pointe-Indienne) et photo réelle du bornage fournie par SF GROUP. Contact affiché sur l'affiche : +242 06 109 04 52 / +242 05 303 07 30."
  },
  {
    id: "parcelle-500-construction",
    order: 4,
    quartier: "autre",
    loc: "Pointe-Noire",
    title: "Parcelle de 500 m² avec construction existante",
    price: 10500000,
    image: "assets/terrain-3.webp",
    alt: "Illustration : clairière au bord d'une rivière, photo libre de droits (ne correspond pas au bien annoncé)",
    facts: [
      ["Quartier", "Non précisé (Pointe-Noire)"],
      ["Surface", "500 m²"],
      ["Construction", "Existante"],
      ["Disponibilité", "À confirmer avec SF Immobilier"]
    ],
    source: "Annonce publiée sur Facebook Marketplace par SF GROUP (SF Groupp)."
  },
  {
    id: "ngoyo-centrale",
    order: 5,
    quartier: "ngoyo",
    loc: "Ngoyo centrale",
    title: "Parcelle — Ngoyo centrale",
    price: 40000000,
    image: "assets/terrain-4.webp",
    alt: "Illustration : champ fauché bordé d'arbres, photo libre de droits (ne correspond pas au bien annoncé)",
    facts: [
      ["Quartier", "Ngoyo centrale"],
      ["Surface", "Non précisée"],
      ["Disponibilité", "À confirmer avec SF Immobilier"]
    ],
    source: "Annonce publiée sur Facebook Marketplace par SF GROUP (SF Groupp)."
  },
  {
    id: "quartier-11-morts",
    order: 6,
    quartier: "11-morts",
    loc: "Quartier 11 Morts",
    title: "Parcelle — Quartier 11 Morts",
    price: 5000000,
    image: "assets/terrain-5.webp",
    alt: "Illustration : vallée verdoyante, photo libre de droits (ne correspond pas au bien annoncé)",
    facts: [
      ["Quartier", "Quartier 11 Morts"],
      ["Surface", "Non précisée"],
      ["Disponibilité", "À confirmer avec SF Immobilier"]
    ],
    source: "Annonce publiée sur Facebook Marketplace par SF GROUP (SF Groupp)."
  }
];

function listingCard(l) {
  const media = `<img src="${l.image}" width="${l.w || 960}" height="${l.h || 540}" loading="lazy" alt="${l.alt}">`;
  const badgeClass = l.badgeClass || "badge-dark";
  const badgeLabel = l.badge || "Visuel d'illustration";
  const msg = "Bonjour SF Immobilier, je suis intéressé(e) par l'annonce : " + l.title + " (" + l.loc + ") - " + fmt(l.price) + " FCFA. Merci de me donner plus d'informations.";
  return `<article class="listing" data-quartier="${l.quartier}" data-price="${l.price}" data-order="${l.order}" id="annonce-${l.id}">
        <div class="listing-media">
          ${media}
          <span class="listing-badge badge ${badgeClass}">${badgeLabel}</span>
        </div>
        <div class="listing-body">
          <span class="listing-loc">${icon("i-pin")}${l.loc}</span>
          <h3>${l.title}</h3>
          <div class="listing-price">${fmt(l.price)}<small>FCFA</small></div>
          ${l.facts ? `<dl class="listing-facts">${l.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}
          ${l.meta ? `<p class="listing-meta">${l.meta}</p>` : ""}
          <p class="listing-ref">${l.source}</p>
          ${l.poster ? `<p class="listing-ref"><a ${ext(l.poster)}>Voir l'affiche officielle Luango</a></p>` : ""}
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
        <p class="section-lead">Six annonces publiées par SF GROUP. Cliquez sur « Se renseigner » pour demander des informations sur une parcelle sur WhatsApp. Chaque fiche indique ce qui est connu et ce qui reste à confirmer.</p>
      </div>
      <div class="note note-neutral" style="margin-bottom:24px">
        ${icon("i-info")}
        <div><strong>Source des annonces.</strong> Les prix et descriptions reprennent les annonces publiées sur Facebook Marketplace (SF Groupp) et l'affiche officielle Luango. Aucun prix ni aucune description n'a été modifié. Les mentions « non précisée » et « à confirmer » signalent une information absente des annonces. Les annonces sans photo réelle affichent une photo d'illustration libre de droits, signalée par le badge « Visuel d'illustration ».</div>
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
      ${LISTINGS.map((l) => listingCard(l)).join("\n      ")}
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
          <p>Les six annonces reprennent les informations publiées par SF GROUP. Aucun prix, aucune surface et aucune description n'ont été ajoutés : les surfaces indiquées viennent de l'annonce ou de l'affiche officielle, et les mentions « non précisée » ou « à confirmer » signalent une information manquante.</p>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-image")}</span>
          <h3>Photos</h3>
          <p>L'annonce Luango affiche une photo réelle du terrain en cours de bornage (secteur Pointe-Indienne) ; l'affiche officielle reste consultable. Pour les cinq autres annonces, aucune photo réelle n'a pu être rattachée avec certitude : elles affichent une photo d'illustration libre de droits, signalée par le badge « Visuel d'illustration », qui ne correspond pas au bien annoncé. Les photos réelles de chaque parcelle restent à fournir par SF GROUP.</p>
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
  </section>

${founderSection({ alt: true })}`
});

export const pages = {
  "index.html": home,
  "mentions-legales.html": legalMentions("immobilier"),
  "confidentialite.html": legalPrivacy("immobilier")
};
