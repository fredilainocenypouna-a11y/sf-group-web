/* SF Digital Solutions — branche logiciel (digital/) */
import {
  page, hero, pageHead, ctaBand, icon, ext, siteLink, wa, CONTACT,
  legalMentions, legalPrivacy, founderSection, illustrationFigure
} from "../lib/layout.mjs";

const SHOTS = [
  ["home", "Accueil", "i-home"],
  ["explore", "Recherche", "i-globe"],
  ["my-music", "Ma musique", "i-music"],
  ["playlists", "Playlists", "i-list"],
  ["videos", "Vidéos", "i-video"],
  ["live-tv", "TV en direct", "i-tv"],
  ["radio", "Radios", "i-radio"],
  ["podcasts", "Podcasts", "i-mic"],
  ["lyrics", "Paroles", "i-file"],
  ["stats", "Statistiques", "i-stats"],
  ["downloads", "Téléchargements", "i-download"],
  ["settings", "Réglages", "i-sliders"]
];

function shots(list) {
  return `<div class="shots">
      ${list.map(([slug, label, ic]) => `<figure class="shot reveal">
        <img src="assets/shots/${slug}.webp" width="500" height="572" loading="lazy" alt="Écran « ${label} » de l'application SF MUSIQUE 5.0">
        <figcaption>${icon(ic)}${label}</figcaption>
      </figure>`).join("\n      ")}
    </div>`;
}

const WA_SF_MUSIQUE = wa("Bonjour SF Digital Solutions, je souhaite des informations sur SF MUSIQUE.");

const home = page({
  site: "digital",
  active: "index.html",
  title: "SF Digital Solutions — Branche logiciel de SF GROUP",
  description: "SF Digital Solutions, branche logiciel de SF GROUP : SF MUSIQUE (centre multimédia), SF BIBLE, SF SENTINEL, SF CONNECT et SF PROTECT. Devis sur demande.",
  body: `${hero({
    tag: "Branche logiciel de SF GROUP",
    title: "SF Digital Solutions, <em>la branche logiciel</em> du groupe",
    lead: "SF Digital Solutions conçoit et édite les applications de SF GROUP : SF MUSIQUE (centre multimédia), SF BIBLE (lecture de la Bible), SF SENTINEL, SF CONNECT et SF PROTECT.",
    actions: `<a class="btn btn-primary btn-lg" href="produits.html">${icon("i-layers")}Découvrir les produits</a><a class="btn btn-ghost btn-lg" href="devis.html">${icon("i-send")}Demander un devis</a>`,
    facts: `<li>${icon("i-code")}Applications de bureau et mobiles</li><li>${icon("i-music")}SF MUSIQUE : sortie annoncée sur TikTok</li><li>${icon("i-send")}Devis sur demande</li>`
  })}

  <section class="section">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Nos produits</span>
        <h2 class="section-title">Cinq produits numériques</h2>
        <p class="section-lead">Chaque fiche indique le statut réel du produit. Les produits en développement ne sont pas présentés comme terminés.</p>
      </div>
      <div class="grid cols-3">
        <article class="card reveal">
          <span class="card-icon">${icon("i-music")}</span>
          <div class="badge-row"><span class="badge badge-soon">Bientôt disponible</span></div>
          <h3>SF MUSIQUE</h3>
          <p>Centre multimédia : musique, radios, TV IPTV, podcasts et vidéos dans une seule app.</p>
          <a class="card-link" href="produits.html#sf-musique">Voir la fiche ${icon("i-arrow")}</a>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-book")}</span>
          <div class="badge-row"><span class="badge badge-neutral">En développement</span></div>
          <h3>SF BIBLE</h3>
          <p>Application de lecture de la Bible : rechercher, lire, écouter et annoter.</p>
          <a class="card-link" href="produits.html#sf-bible">Voir la fiche ${icon("i-arrow")}</a>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-target")}</span>
          <div class="badge-row"><span class="badge badge-neutral">Fiche en préparation</span></div>
          <h3>SF SENTINEL</h3>
          <p>Fiche produit en préparation. Aucune information publique n'est disponible à ce jour.</p>
          <a class="card-link" href="produits.html#sf-sentinel">Voir la fiche ${icon("i-arrow")}</a>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-plug")}</span>
          <div class="badge-row"><span class="badge badge-neutral">Fiche en préparation</span></div>
          <h3>SF CONNECT</h3>
          <p>Fiche produit en préparation. Aucune information publique n'est disponible à ce jour.</p>
          <a class="card-link" href="produits.html#sf-connect">Voir la fiche ${icon("i-arrow")}</a>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-shield")}</span>
          <div class="badge-row"><span class="badge badge-neutral">Fiche en préparation</span></div>
          <h3>SF PROTECT</h3>
          <p>Un visuel de marque existe. Les fonctionnalités ne sont pas encore communiquées.</p>
          <a class="card-link" href="produits.html#sf-protect">Voir la fiche ${icon("i-arrow")}</a>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="wrap">
      <div class="product reveal">
        <div class="product-media">
          <img src="assets/shots/home.webp" width="500" height="572" loading="lazy" alt="Écran d'accueil de SF MUSIQUE 5.0" style="max-width:400px;margin-inline:auto">
        </div>
        <div>
          <div class="badge-row"><span class="badge badge-soon">Bientôt disponible</span><span class="badge">Application multimédia</span></div>
          <h2>SF MUSIQUE 5.0</h2>
          <p class="lead">Ton nouveau centre multimédia : musique, radio, TV, podcasts et vidéos dans une seule app.</p>
          <ul class="feature-list">
            <li>${icon("i-check")}Musique locale, radios en direct, TV IPTV, podcasts et vidéos</li>
            <li>${icon("i-check")}Recherche YouTube et musique libre Creative Commons</li>
            <li>${icon("i-check")}Statistiques d'écoute gardées sur l'appareil</li>
            <li>${icon("i-check")}Thème sombre soigné</li>
          </ul>
          <div class="product-actions">
            <a class="btn btn-primary" href="produits.html#sf-musique">${icon("i-image")}Fiche et captures</a>
            <a class="btn btn-ghost" ${ext(CONTACT.siteMusique)}>${icon("i-external")}Page vitrine</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap photo-band">
      ${illustrationFigure({ src: "assets/atelier.webp", alt: "Écran d'ordinateur affichant du code informatique", caption: "Atelier de développement — photo d'illustration (One Idea LLC, CC0, StockSnap).", width: 960, height: 640 })}
      <div>
        <span class="eyebrow">Développement</span>
        <h2 class="section-title">Concevoir et éditer des applications</h2>
        <div class="prose">
          <p>SF Digital Solutions conçoit et édite les applications de SF GROUP : SF MUSIQUE (centre multimédia), SF BIBLE (lecture de la Bible), SF SENTINEL, SF CONNECT et SF PROTECT.</p>
          <p>Les applications de bureau et multimédia documentées sont présentées avec leur statut réel ; les fiches en préparation sont signalées comme telles.</p>
        </div>
        <div class="hero-actions">
          <a class="btn btn-primary" href="produits.html">${icon("i-layers")}Voir les produits</a>
          <a class="btn btn-ghost" href="devis.html">${icon("i-send")}Demander un devis</a>
        </div>
      </div>
    </div>
  </section>

${founderSection({ alt: true })}

  <section class="section">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Domaines d'activité</span>
        <h2 class="section-title">Ce que fait SF Digital Solutions</h2>
        <p class="section-lead">Le développement et l'édition d'applications, sur la base des projets réels de la branche.</p>
      </div>
      <div class="grid cols-3">
        <article class="card reveal">
          <span class="card-icon">${icon("i-code")}</span>
          <h3>Applications de bureau</h3>
          <p>SF MUSIQUE (Windows, Linux) et SF BIBLE (Windows) sont des applications de bureau.</p>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-music")}</span>
          <h3>Applications multimédia</h3>
          <p>Musique locale, radios en direct, TV IPTV, podcasts, vidéos et paroles dans SF MUSIQUE.</p>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-layers")}</span>
          <h3>Applications mobiles</h3>
          <p>Des versions mobiles de SF MUSIQUE (Android, iOS) sont en préparation.</p>
        </article>
      </div>
      <div class="note note-neutral" style="margin-top:24px">
        ${icon("i-info")}
        <div><strong>Tarifs et prestations.</strong> SF Digital Solutions ne publie pas de grille tarifaire. Chaque demande est étudiée au cas par cas sur la page Devis.</div>
      </div>
    </div>
  </section>

${ctaBand({ title: "Un projet logiciel ?", text: "Décrivez votre besoin sur la page Devis : le message est préparé puis envoyé par WhatsApp ou par email." })}`
});

const services = page({
  site: "digital",
  active: "services.html",
  title: "Services — SF Digital Solutions",
  description: "Les domaines d'activité de SF Digital Solutions : applications de bureau, applications multimédia, applications mobiles. Devis sur demande.",
  body: `${pageHead({
    tag: "Services",
    title: "Ce que fait SF Digital Solutions",
    lead: "SF Digital Solutions développe et édite des applications. Voici les domaines documentés à ce jour.",
    crumbs: `<a href="index.html">SF Digital Solutions</a><span aria-hidden="true">›</span><span>Services</span>`
  })}

  <section class="section">
    <div class="wrap">
      <div class="grid cols-3">
        <article class="card reveal">
          <span class="card-icon">${icon("i-code")}</span>
          <h2 style="font-size:1.15rem">Applications de bureau</h2>
          <p>Applications pour ordinateur : SF MUSIQUE (Windows, Linux) et SF BIBLE (Windows).</p>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-music")}</span>
          <h2 style="font-size:1.15rem">Applications multimédia</h2>
          <p>Lecture de musique locale, radios en direct, TV IPTV, podcasts, vidéos et paroles dans SF MUSIQUE.</p>
        </article>
        <article class="card reveal">
          <span class="card-icon">${icon("i-layers")}</span>
          <h2 style="font-size:1.15rem">Applications mobiles</h2>
          <p>Des versions mobiles de SF MUSIQUE (Android, iOS) sont en préparation.</p>
        </article>
      </div>

      <div class="section-head" style="margin-top:48px">
        <span class="eyebrow">Méthode</span>
        <h2 class="section-title">Comment demander un devis</h2>
      </div>
      <div class="steps">
        <div class="step reveal">
          <span class="step-num">1</span>
          <div><h3>Décrivez votre besoin</h3><p>Renseignez le formulaire de la page Devis : type de projet, description et délai souhaité.</p></div>
        </div>
        <div class="step reveal">
          <span class="step-num">2</span>
          <div><h3>Étude et devis</h3><p>Chaque demande est étudiée au cas par cas. Le devis précise le périmètre, le délai et le montant avant tout engagement.</p></div>
        </div>
        <div class="step reveal">
          <span class="step-num">3</span>
          <div><h3>Réalisation et livraison</h3><p>Le périmètre validé est réalisé puis livré selon les modalités fixées dans le devis.</p></div>
        </div>
      </div>

      <div class="note note-neutral" style="margin-top:28px">
        ${icon("i-info")}
        <div><strong>Informations vérifiées uniquement.</strong> Aucune grille tarifaire, certification ni référence client n'est publiée par SF Digital Solutions à ce jour.</div>
      </div>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="devis.html">${icon("i-send")}Demander un devis</a>
        <a class="btn btn-ghost btn-lg" href="produits.html">${icon("i-layers")}Voir les produits</a>
      </div>
    </div>
  </section>`
});

const produits = page({
  site: "digital",
  active: "produits.html",
  title: "Produits — SF Digital Solutions",
  description: "SF MUSIQUE, SF BIBLE, SF SENTINEL, SF CONNECT et SF PROTECT : les produits de SF Digital Solutions, branche logiciel de SF GROUP.",
  body: `${pageHead({
    tag: "Produits",
    title: "Les produits SF Digital Solutions",
    lead: "Cinq produits numériques portent la signature de la branche logiciel de SF GROUP. Le statut de chaque produit est indiqué.",
    crumbs: `<a href="index.html">SF Digital Solutions</a><span aria-hidden="true">›</span><span>Produits</span>`
  })}

  <section class="section">
    <div class="wrap">
      <article class="product reveal" id="sf-musique">
        <div class="product-media">
          <img src="assets/shots/home.webp" width="500" height="572" loading="lazy" alt="Écran d'accueil de SF MUSIQUE 5.0" style="max-width:420px;margin-inline:auto">
        </div>
        <div>
          <div class="badge-row"><span class="badge badge-soon">Bientôt disponible</span><span class="badge">Application multimédia</span></div>
          <h2>SF MUSIQUE</h2>
          <p class="lead">Ton nouveau centre multimédia : musique, radio, TV, podcasts et vidéos dans une seule app.</p>
          <ul class="feature-list">
            <li>${icon("i-check")}Musique et morceaux locaux, lisibles même sans Internet</li>
            <li>${icon("i-check")}Recherche avancée YouTube et musique libre Creative Commons</li>
            <li>${icon("i-check")}Milliers de radios en direct (annuaire ouvert Radio Browser)</li>
            <li>${icon("i-check")}TV IPTV en direct</li>
            <li>${icon("i-check")}Podcasts : actualités, éducation, divertissement, culture et religion</li>
            <li>${icon("i-check")}Playlists, paroles, téléchargements et statistiques d'écoute gardées sur l'appareil</li>
          </ul>
          <div class="product-actions">
            <a class="btn btn-primary" ${ext(CONTACT.siteMusique)}>${icon("i-external")}Voir la page vitrine</a>
            <a class="btn btn-ghost" ${ext(CONTACT.tiktok)}>${icon("i-video")}TikTok @sfmusique</a>
            <a class="btn btn-ghost" ${ext(WA_SF_MUSIQUE)}>${icon("i-chat")}WhatsApp</a>
          </div>
          <div class="note note-neutral" style="margin-top:18px">
            ${icon("i-info")}
            <div><strong>Statut :</strong> SF MUSIQUE 5.0 n'est pas encore publiée publiquement. La date de sortie et les informations de téléchargement seront annoncées sur TikTok @sfmusique et par WhatsApp.</div>
          </div>
        </div>
      </article>

      <article class="product reverse reveal" id="sf-bible">
        <div class="product-media">
          <img src="assets/sf-bible.webp" width="720" height="405" loading="lazy" alt="Fenêtre de l'application SF BIBLE (versions modernes, français)">
        </div>
        <div>
          <div class="badge-row"><span class="badge badge-neutral">En développement</span><span class="badge">Application de bureau</span></div>
          <h2>SF BIBLE</h2>
          <p class="lead">Une application de lecture de la Bible pour ordinateur : lire, chercher, écouter et annoter.</p>
          <ul class="feature-list">
            <li>${icon("i-check")}Navigation dans les 66 livres, chapitres et versets</li>
            <li>${icon("i-check")}Recherche par référence ou par mot-clé</li>
            <li>${icon("i-check")}Lecture vocale par chapitre (voix française, vitesse réglable)</li>
            <li>${icon("i-check")}Plans de lecture, verset du jour et suivi de série</li>
            <li>${icon("i-check")}Surlignage en 4 couleurs, notes et favoris</li>
            <li>${icon("i-check")}Thèmes clair, sépia et sombre, taille de police et interligne réglables</li>
            <li>${icon("i-check")}Sauvegarde et export des notes</li>
          </ul>
          <div class="note note-neutral">
            ${icon("i-info")}
            <div><strong>Statut :</strong> SF BIBLE est en développement. L'application n'est pas encore publiée publiquement.</div>
          </div>
        </div>
      </article>

      <article class="product reveal" id="sf-protect">
        <div class="product-media">
          <img src="assets/sf-protect.svg" width="512" height="512" loading="lazy" alt="Visuel de marque officiel SF PROTECT" style="max-width:300px;margin-inline:auto">
        </div>
        <div>
          <div class="badge-row"><span class="badge badge-neutral">Fiche en préparation</span></div>
          <h2>SF PROTECT</h2>
          <p class="lead">Produit numérique de SF Digital Solutions. Un visuel de marque SF PROTECT existe ; les informations publiques sur ce produit ne sont pas encore disponibles.</p>
          <div class="note note-neutral" style="margin-top:16px">
            ${icon("i-info")}
            <div>Aucune fonctionnalité, date de sortie ni tarif n'est communiqué à ce jour.</div>
          </div>
        </div>
      </article>

      <article class="product reverse reveal" id="sf-sentinel">
        <div class="product-media">
          <figure class="photo-figure photo-cover" style="margin:0">
            <img src="assets/sf-sentinel.webp" width="960" height="540" loading="lazy" alt="Illustration : salle de serveurs éclairée en bleu (ne représente pas le produit SF SENTINEL)">
            <span class="listing-badge badge badge-dark">Visuel d'illustration</span>
          </figure>
          <p class="photo-caption">Photo d'illustration libre de droits (Rawpixel, CC0) : elle ne représente pas le produit SF SENTINEL.</p>
        </div>
        <div>
          <div class="badge-row"><span class="badge badge-neutral">Fiche en préparation</span></div>
          <h2>SF SENTINEL</h2>
          <p class="lead">Produit numérique de SF Digital Solutions. Les informations publiques sur ce produit ne sont pas encore disponibles.</p>
          <div class="note note-neutral" style="margin-top:16px">
            ${icon("i-info")}
            <div>Aucune fonctionnalité, date de sortie ni tarif n'est communiqué à ce jour. Cette fiche sera complétée avec les informations officielles.</div>
          </div>
        </div>
      </article>

      <article class="product reveal" id="sf-connect">
        <div class="product-media">
          <figure class="photo-figure photo-cover" style="margin:0">
            <img src="assets/sf-connect.webp" width="960" height="642" loading="lazy" alt="Illustration : câbles réseau (ne représente pas le produit SF CONNECT)">
            <span class="listing-badge badge badge-dark">Visuel d'illustration</span>
          </figure>
          <p class="photo-caption">Photo d'illustration libre de droits (Lenharth Systems, CC0) : elle ne représente pas le produit SF CONNECT.</p>
        </div>
        <div>
          <div class="badge-row"><span class="badge badge-neutral">Fiche en préparation</span></div>
          <h2>SF CONNECT</h2>
          <p class="lead">Produit numérique de SF Digital Solutions. Les informations publiques sur ce produit ne sont pas encore disponibles.</p>
          <div class="note note-neutral" style="margin-top:16px">
            ${icon("i-info")}
            <div>Aucune fonctionnalité, date de sortie ni tarif n'est communiqué à ce jour. Cette fiche sera complétée avec les informations officielles.</div>
          </div>
        </div>
      </article>
    </div>
  </section>

  <section class="section section-alt" id="ecrans">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">SF MUSIQUE 5.0</span>
        <h2 class="section-title">Écrans de l'application</h2>
        <p class="section-lead">Douze captures réelles de l'application SF MUSIQUE 5.0.</p>
      </div>
      ${shots(SHOTS)}
    </div>
  </section>`
});

const portfolio = page({
  site: "digital",
  active: "portfolio.html",
  title: "Portfolio — SF Digital Solutions",
  description: "Portfolio de SF Digital Solutions : captures de SF MUSIQUE 5.0, capture de SF BIBLE et identité visuelle SF PROTECT.",
  body: `${pageHead({
    tag: "Portfolio",
    title: "Réalisations et travaux",
    lead: "Seuls les projets disposant d'écrans ou de visuels réels sont présentés ici.",
    crumbs: `<a href="index.html">SF Digital Solutions</a><span aria-hidden="true">›</span><span>Portfolio</span>`
  })}

  <section class="section">
    <div class="wrap">
      <div class="product reveal">
        <div class="product-media">
          <img src="assets/shots/home.webp" width="500" height="572" loading="lazy" alt="Écran d'accueil de SF MUSIQUE 5.0" style="max-width:400px;margin-inline:auto">
        </div>
        <div>
          <div class="badge-row"><span class="badge badge-soon">Bientôt disponible</span><span class="badge">Application multimédia</span></div>
          <h2>SF MUSIQUE 5.0</h2>
          <p class="lead">Centre multimédia pour ordinateur : musique locale, radios en direct, TV IPTV, podcasts, vidéos, paroles, playlists et statistiques d'écoute gardées sur l'appareil.</p>
          <div class="product-actions">
            <a class="btn btn-primary" ${ext(CONTACT.siteMusique)}>${icon("i-external")}Page vitrine</a>
            <a class="btn btn-ghost" href="produits.html#sf-musique">${icon("i-image")}Fiche complète</a>
          </div>
        </div>
      </div>

      <div class="section-head" style="margin-top:40px">
        <h2 class="section-title">SF MUSIQUE 5.0 en images</h2>
      </div>
      ${shots(SHOTS.slice(0, 6))}

      <article class="product reverse reveal" style="margin-top:32px">
        <div class="product-media">
          <img src="assets/sf-bible.webp" width="720" height="405" loading="lazy" alt="Fenêtre de l'application SF BIBLE (versions modernes, français)">
        </div>
        <div>
          <div class="badge-row"><span class="badge badge-neutral">En développement</span><span class="badge">Application de bureau</span></div>
          <h2>SF BIBLE</h2>
          <p class="lead">Application de lecture de la Bible pour ordinateur : 66 livres, recherche, lecture vocale, plans de lecture, notes, favoris et thèmes clair, sépia et sombre.</p>
          <div class="product-actions">
            <a class="btn btn-primary" href="produits.html#sf-bible">${icon("i-image")}Fiche SF BIBLE</a>
          </div>
        </div>
      </article>

      <article class="product reveal" style="margin-top:32px">
        <div class="product-media">
          <img src="assets/sf-protect.svg" width="512" height="512" loading="lazy" alt="Visuel de marque officiel SF PROTECT" style="max-width:300px;margin-inline:auto">
        </div>
        <div>
          <div class="badge-row"><span class="badge badge-neutral">Fiche en préparation</span></div>
          <h2>SF PROTECT — identité visuelle</h2>
          <p class="lead">Visuel de marque du produit SF PROTECT. Les écrans et fonctionnalités seront ajoutés au portfolio lorsqu'ils seront disponibles.</p>
          <div class="product-actions">
            <a class="btn btn-primary" href="produits.html#sf-protect">${icon("i-image")}Fiche SF PROTECT</a>
          </div>
        </div>
      </article>

      <div class="note note-neutral" style="margin-top:28px">
        ${icon("i-info")}
        <div><strong>SF SENTINEL et SF CONNECT.</strong> Aucun écran ni visuel de ces deux produits n'est disponible à ce jour. Leurs fiches seront ajoutées dès que des éléments officiels seront fournis.</div>
      </div>
    </div>
  </section>

${ctaBand({ title: "Un projet à réaliser ?", text: "Envoyez une description de votre besoin sur la page Devis." })}`
});

const DEVIS_SCRIPT = `<script>
(function () {
  var nom = document.getElementById("d-nom");
  var type = document.getElementById("d-type");
  var desc = document.getElementById("d-desc");
  var delai = document.getElementById("d-delai");
  var waBtn = document.getElementById("devis-wa");
  var mailBtn = document.getElementById("devis-mail");
  var form = document.getElementById("devis-form");
  if (!nom || !waBtn || !mailBtn) return;
  function val(el) { return (el.value || "").trim(); }
  function update() {
    var msg = "Bonjour SF Digital Solutions,\\n\\nJe souhaite demander un devis.\\nNom / structure : " + (val(nom) || "-") + "\\nType de besoin : " + type.value + "\\nDescription : " + (val(desc) || "-") + (val(delai) ? "\\nDélai souhaité : " + val(delai) : "") + "\\n\\nMerci.";
    waBtn.href = "https://wa.me/242061090452?text=" + encodeURIComponent(msg);
    mailBtn.href = "mailto:fredipouna@gmail.com?subject=" + encodeURIComponent("Demande de devis - SF Digital Solutions") + "&body=" + encodeURIComponent(msg);
  }
  [nom, type, desc, delai].forEach(function (el) {
    el.addEventListener("input", update);
    el.addEventListener("change", update);
  });
  if (form) form.addEventListener("submit", function (e) { e.preventDefault(); update(); });
  update();
})();
</script>`;

const devis = page({
  site: "digital",
  active: "devis.html",
  title: "Devis — SF Digital Solutions",
  description: "Demander un devis auprès de SF Digital Solutions : décrivez votre besoin, le message est préparé puis envoyé par WhatsApp ou par email.",
  script: DEVIS_SCRIPT,
  body: `${pageHead({
    tag: "Devis",
    title: "Demander un devis",
    lead: "Décrivez votre besoin : le message est préparé sur cette page puis envoyé par WhatsApp ou par email. Aucun tarif n'est publié à l'avance.",
    crumbs: `<a href="index.html">SF Digital Solutions</a><span aria-hidden="true">›</span><span>Devis</span>`
  })}

  <section class="section">
    <div class="wrap split" style="align-items:start">
      <form class="form panel" id="devis-form" aria-label="Préparer une demande de devis">
        <div class="form-row">
          <div class="field">
            <label for="d-nom">Nom ou structure</label>
            <input id="d-nom" type="text" name="nom" autocomplete="name" placeholder="Votre nom ou celui de votre structure">
          </div>
          <div class="field">
            <label for="d-type">Type de besoin</label>
            <select id="d-type" name="type">
              <option>Application de bureau</option>
              <option>Application mobile</option>
              <option>Application multimédia</option>
              <option>Autre besoin numérique</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label for="d-desc">Description du projet</label>
          <textarea id="d-desc" name="description" placeholder="Décrivez votre besoin, le public visé et les fonctionnalités souhaitées."></textarea>
        </div>
        <div class="field">
          <label for="d-delai">Délai souhaité (facultatif)</label>
          <input id="d-delai" type="text" name="delai" placeholder="Ex. : dans deux mois">
        </div>
        <p class="field-hint">Les boutons ci-dessous préparent un message et ouvrent WhatsApp ou votre messagerie. Le site n'envoie aucune donnée et ne stocke rien. <a href="confidentialite.html">Politique de confidentialité</a>.</p>
        <div class="hero-actions" style="margin-top:0">
          <a class="btn btn-primary btn-lg" id="devis-wa" ${ext(wa("Bonjour SF Digital Solutions, je souhaite demander un devis."))}>${icon("i-chat")}Envoyer sur WhatsApp</a>
          <a class="btn btn-ghost btn-lg" id="devis-mail" href="mailto:${CONTACT.email}?subject=Demande%20de%20devis%20-%20SF%20Digital%20Solutions">${icon("i-mail")}Envoyer par email</a>
        </div>
      </form>

      <div>
        <div class="panel">
          <span class="eyebrow">Étapes</span>
          <h2 class="section-title" style="font-size:1.4rem">Comment ça marche</h2>
          <div class="steps" style="grid-template-columns:1fr">
            <div class="step" style="box-shadow:none">
              <span class="step-num">1</span>
              <div><h3>Préparez le message</h3><p>Renseignez le formulaire : le texte se met à jour automatiquement avec votre demande.</p></div>
            </div>
            <div class="step" style="box-shadow:none">
              <span class="step-num">2</span>
              <div><h3>Envoyez-le</h3><p>Choisissez WhatsApp ou email. Vous pouvez relire et modifier le message avant l'envoi.</p></div>
            </div>
            <div class="step" style="box-shadow:none">
              <span class="step-num">3</span>
              <div><h3>Recevez le devis</h3><p>Chaque demande est étudiée au cas par cas. Le devis précise le périmètre, le délai et le montant.</p></div>
            </div>
          </div>
        </div>
        <div class="note note-neutral" style="margin-top:20px">
          ${icon("i-info")}
          <div><strong>Aucun tarif publié.</strong> SF Digital Solutions ne diffuse pas de grille tarifaire. Le montant est fixé dans le devis, avant tout engagement.</div>
        </div>
        <div class="note" style="margin-top:16px">
          ${icon("i-phone")}
          <div><strong>Besoin d'en parler ?</strong> WhatsApp / téléphone : <a href="${CONTACT.tel}">${CONTACT.phone}</a><br>Email : <a href="mailto:${CONTACT.email}">${CONTACT.email}</a></div>
        </div>
      </div>
    </div>
  </section>`
});

export const pages = {
  "index.html": home,
  "services.html": services,
  "produits.html": produits,
  "portfolio.html": portfolio,
  "devis.html": devis,
  "mentions-legales.html": legalMentions("digital"),
  "confidentialite.html": legalPrivacy("digital")
};
