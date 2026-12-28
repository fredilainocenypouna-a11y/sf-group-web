/* SF Events — événementiel et créations musicales (events/) */
import {
  page, hero, pageHead, ctaBand, icon, ext, wa, CONTACT,
  legalMentions, legalPrivacy, founderSection, illustrationFigure
} from "../lib/layout.mjs";

function fmt(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

const PACKS = [
  { id: "starter", name: "Starter", price: 5000 },
  { id: "personal", name: "Personal", price: 10000 },
  { id: "voice", name: "Voice", price: 20000 }
];

const OPTIONS = [
  { id: "personnage", label: "Personnage", price: 10000 },
  { id: "affiche", label: "Affiche", price: 5000 },
  { id: "visualizer", label: "Visualizer", price: 10000 },
  { id: "remix", label: "Remix", price: 5000 },
  { id: "instrumental", label: "Instrumental", price: 3000 },
  { id: "reecriture", label: "Réécriture", price: 5000 },
  { id: "revision", label: "Révision", price: 3000 }
];

const home = page({
  site: "events",
  active: "index.html",
  title: "SF Events — Packs et options de créations musicales",
  description: "SF Events, branche événementiel et créations musicales de SF GROUP : packs Starter 5 000, Personal 10 000, Voice 20 000 FCFA, options de création, 50 % à la commande, délai 24 à 72 h.",
  body: `${hero({
    tag: "Branche événementiel et créations musicales de SF GROUP",
    title: "SF Events, <em>vos créations musicales et visuelles</em>",
    lead: "Packs de création sur commande : Starter, Personal et Voice, avec des options de personnalisation (personnage, affiche, visualizer, remix, instrumental, réécriture, révision et clip IA).",
    actions: `<a class="btn btn-primary btn-lg" href="#packs">${icon("i-layers")}Voir les packs</a><a class="btn btn-ghost btn-lg" href="commander.html">${icon("i-send")}Commander</a>`,
    facts: `<li>${icon("i-clock")}Délai : 24 à 72 h</li><li>${icon("i-percent")}50 % à la commande</li><li>${icon("i-check")}Autorisation écrite pour la voix d'un tiers</li>`
  })}

  <section class="section" id="packs">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Les packs</span>
        <h2 class="section-title">Trois packs de création</h2>
        <p class="section-lead">Les montants sont indiqués en FCFA. La composition détaillée de chaque pack est précisée avant la commande.</p>
      </div>
      <div class="pricing-grid">
        ${PACKS.map((p) => `<article class="pack reveal">
          <span class="pack-name">Pack ${p.name}</span>
          <div class="pack-price">${fmt(p.price)}<small>FCFA</small></div>
          <p class="pack-desc">Création personnalisée sur commande.</p>
          <ul class="pack-list">
            <li>${icon("i-check")}Commande sur WhatsApp ou par email</li>
            <li>${icon("i-check")}50 % d'acompte à la commande</li>
            <li>${icon("i-check")}Délai de 24 à 72 h</li>
          </ul>
          <a class="btn btn-primary" href="commander.html?pack=${p.id}">${icon("i-send")}Commander le pack ${p.name}</a>
        </article>`).join("\n        ")}
      </div>
      <div class="note" style="margin-top:24px">
        ${icon("i-info")}
        <div><strong>Bon à savoir.</strong> Le détail des prestations incluses dans chaque pack est communiqué avant la commande. Les options ci-dessous sont proposées en complément.</div>
      </div>
    </div>
  </section>

  <section class="section section-alt" id="options">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Options</span>
        <h2 class="section-title">Options de création</h2>
        <p class="section-lead">Chaque option s'ajoute à votre demande de commande. Les montants sont indiqués en FCFA.</p>
      </div>
      <div class="table-wrap">
        <table class="price-table">
          <caption class="sr-only">Tarifs des options SF Events en FCFA</caption>
          <thead>
            <tr><th scope="col">Option</th><th scope="col">Tarif</th></tr>
          </thead>
          <tbody>
            ${OPTIONS.map((o) => `<tr><td>${o.label}</td><td>${fmt(o.price)} FCFA</td></tr>`).join("\n            ")}
            <tr><td>Clip IA</td><td>20 000 à 40 000 FCFA — sur devis</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section" id="conditions">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Conditions</span>
        <h2 class="section-title">Commande et livraison</h2>
      </div>
      <div class="steps">
        <div class="step reveal">
          <span class="step-num">${icon("i-percent")}</span>
          <div><h3>Acompte de 50 %</h3><p>50 % du montant est réglé à la commande.</p></div>
        </div>
        <div class="step reveal">
          <span class="step-num">${icon("i-clock")}</span>
          <div><h3>Délai de 24 à 72 h</h3><p>La création est livrée sous 24 à 72 h.</p></div>
        </div>
        <div class="step reveal">
          <span class="step-num">${icon("i-mic")}</span>
          <div><h3>Voix d'un tiers</h3><p>Pour toute création utilisant la voix d'une autre personne, une autorisation écrite de cette personne est obligatoire.</p></div>
        </div>
      </div>
      <div class="note note-neutral" style="margin-top:24px">
        ${icon("i-info")}
        <div><strong>Comment commander ?</strong> Préparez votre demande sur la page Commander : le récapitulatif (pack, options, total estimé et acompte de 50 %) est calculé automatiquement, puis envoyé sur WhatsApp ou par email.</div>
      </div>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="commander.html">${icon("i-send")}Commander une création</a>
        <a class="btn btn-ghost btn-lg" ${ext(wa("Bonjour SF Events, je souhaite des informations sur vos packs et options."))}>${icon("i-chat")}Écrire sur WhatsApp</a>
      </div>
    </div>
  </section>

  <section class="section section-alt" id="en-images">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">En images</span>
        <h2 class="section-title">Créations musicales et scène</h2>
        <p class="section-lead">Photos d'illustration uniquement : elles ne représentent pas des réalisations de SF Events.</p>
      </div>
      <div class="photo-duo">
        ${illustrationFigure({ src: "assets/studio.webp", alt: "Microphone de scène sous les lumières", caption: "Microphone sur scène — photo d'illustration (Freestocks.org, CC0, StockSnap).", width: 960, height: 640 })}
        ${illustrationFigure({ src: "assets/band.webp", alt: "Groupe de musiciens en concert", caption: "Groupe sur scène — photo d'illustration (Michael Mongin, CC0, StockSnap).", width: 960, height: 636 })}
      </div>
    </div>
  </section>

${founderSection()}

${ctaBand({ title: "Une question sur un pack ?", text: "Écrivez à SF Events sur WhatsApp ou par email : le détail du pack et le délai sont confirmés avant la commande." })}`
});

const COMMANDER_SCRIPT = `<script>
(function () {
  var PACKS = {
    starter: { name: "Starter", price: 5000 },
    personal: { name: "Personal", price: 10000 },
    voice: { name: "Voice", price: 20000 }
  };
  var packEl = document.getElementById("c-pack");
  var nomEl = document.getElementById("c-nom");
  var projetEl = document.getElementById("c-projet");
  var autoEl = document.getElementById("c-autorisation");
  var optEls = Array.prototype.slice.call(document.querySelectorAll(".opt"));
  var elPack = document.getElementById("est-pack");
  var elOpts = document.getElementById("est-options");
  var elTotal = document.getElementById("est-total");
  var elDepot = document.getElementById("est-depot");
  var elQuote = document.getElementById("est-quote");
  var waBtn = document.getElementById("cmd-wa");
  var mailBtn = document.getElementById("cmd-mail");
  var form = document.getElementById("commande-form");
  if (!packEl || !waBtn || !mailBtn) return;

  function fmt(n) {
    return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, " ");
  }
  function update() {
    var pack = PACKS[packEl.value] || PACKS.starter;
    var optTotal = 0;
    var optNames = [];
    var quote = false;
    optEls.forEach(function (el) {
      if (!el.checked) return;
      if (el.getAttribute("data-quote") === "1") {
        quote = true;
        optNames.push(el.getAttribute("data-label") + " (sur devis)");
      } else {
        var price = parseInt(el.getAttribute("data-price"), 10) || 0;
        optTotal += price;
        optNames.push(el.getAttribute("data-label") + " (+" + fmt(price) + " FCFA)");
      }
    });
    var total = pack.price + optTotal;
    var depot = Math.round(total / 2);
    elPack.textContent = pack.name + " - " + fmt(pack.price) + " FCFA";
    elOpts.textContent = optNames.length ? fmt(optTotal) + " FCFA" : "Aucune";
    elTotal.textContent = fmt(total) + " FCFA" + (quote ? " + clip IA sur devis" : "");
    elDepot.textContent = fmt(depot) + " FCFA";
    elQuote.hidden = !quote;

    var msg = "Bonjour SF Events,\\n\\nJe souhaite passer commande.\\n" +
      "Pack : " + pack.name + " (" + fmt(pack.price) + " FCFA)\\n" +
      "Options : " + (optNames.length ? optNames.join(", ") : "aucune") + "\\n" +
      "Total estimé : " + fmt(total) + " FCFA" + (quote ? " (+ clip IA sur devis)" : "") + "\\n" +
      "Acompte à la commande (50 %) : " + fmt(depot) + " FCFA\\n" +
      "Nom / nom d'artiste : " + ((nomEl.value || "").trim() || "-") + "\\n" +
      "Projet : " + ((projetEl.value || "").trim() || "-") + "\\n" +
      "Autorisation écrite pour la voix d'un tiers : " + (autoEl.checked ? "oui" : "non / non concerné") + "\\n\\n" +
      "Merci de me confirmer les détails.";
    waBtn.href = "https://wa.me/242061090452?text=" + encodeURIComponent(msg);
    mailBtn.href = "mailto:fredipouna@gmail.com?subject=" + encodeURIComponent("Commande SF Events - " + pack.name) + "&body=" + encodeURIComponent(msg);
  }

  var params = new URLSearchParams(window.location.search);
  var wanted = params.get("pack");
  if (wanted && PACKS[wanted]) packEl.value = wanted;

  if (form) form.addEventListener("submit", function (e) { e.preventDefault(); update(); });

  [packEl, nomEl, projetEl, autoEl].forEach(function (el) {
    el.addEventListener("input", update);
    el.addEventListener("change", update);
  });
  optEls.forEach(function (el) { el.addEventListener("change", update); });
  update();
})();
</script>`;

const commander = page({
  site: "events",
  active: "commander.html",
  title: "Commander — SF Events",
  description: "Composer une commande SF Events : pack, options, total estimé et acompte de 50 %. Envoi de la demande par WhatsApp ou par email.",
  script: COMMANDER_SCRIPT,
  body: `${pageHead({
    tag: "Commande",
    title: "Commander une création",
    lead: "Choisissez votre pack et vos options : le récapitulatif et l'acompte (50 %) s'affichent automatiquement. Envoyez ensuite votre demande sur WhatsApp ou par email.",
    crumbs: `<a href="index.html">SF Events</a><span aria-hidden="true">›</span><span>Commander</span>`
  })}

  <section class="section">
    <div class="wrap split" style="align-items:start">
      <form class="form panel" id="commande-form" aria-label="Préparer une commande SF Events">
        <div class="field">
          <label for="c-pack">Pack choisi</label>
          <select id="c-pack" name="pack">
            ${PACKS.map((p) => `<option value="${p.id}">Pack ${p.name} — ${fmt(p.price)} FCFA</option>`).join("\n            ")}
          </select>
        </div>
        <fieldset style="border:0;padding:0;margin:0;display:grid;gap:10px">
          <legend style="font-size:.88rem;font-weight:700;color:var(--ink-soft);margin-bottom:8px">Options (facultatif)</legend>
          <div class="option-checks">
            ${OPTIONS.map((o) => `<label class="check"><input class="opt" type="checkbox" data-label="${o.label}" data-price="${o.price}"><span>${o.label}</span><b>+${fmt(o.price)} FCFA</b></label>`).join("\n            ")}
            <label class="check"><input class="opt" type="checkbox" data-label="Clip IA" data-price="0" data-quote="1"><span>Clip IA <small style="display:block;color:var(--muted);font-weight:500">20 000 à 40 000 FCFA</small></span><b>Sur devis</b></label>
          </div>
        </fieldset>
        <div class="form-row">
          <div class="field">
            <label for="c-nom">Nom ou nom d'artiste</label>
            <input id="c-nom" type="text" name="nom" autocomplete="name" placeholder="Votre nom">
          </div>
          <div class="field">
            <label for="c-projet">Titre ou type de projet (facultatif)</label>
            <input id="c-projet" type="text" name="projet" placeholder="Ex. : chanson anniversaire">
          </div>
        </div>
        <label class="check">
          <input id="c-autorisation" type="checkbox" name="autorisation">
          <span>J'ai l'autorisation écrite de la personne dont la voix est utilisée (obligatoire si le projet utilise la voix d'un tiers).</span>
        </label>
        <p class="field-hint">Le site n'envoie et ne stocke aucune donnée. Les boutons ci-dessous préparent un message et ouvrent WhatsApp ou votre messagerie. <a href="confidentialite.html">Politique de confidentialité</a>.</p>
        <div class="hero-actions" style="margin-top:0">
          <a class="btn btn-primary btn-lg" id="cmd-wa" ${ext(wa("Bonjour SF Events, je souhaite passer commande."))}>${icon("i-chat")}Envoyer sur WhatsApp</a>
          <a class="btn btn-ghost btn-lg" id="cmd-mail" href="mailto:${CONTACT.email}?subject=Commande%20SF%20Events">${icon("i-mail")}Envoyer par email</a>
        </div>
      </form>

      <div>
        <div class="panel">
          <span class="eyebrow">Récapitulatif</span>
          <h2 class="section-title" style="font-size:1.4rem">Votre estimation</h2>
          <div class="estimate" aria-live="polite">
            <div class="estimate-row"><span>Pack</span><strong id="est-pack">Starter - 5 000 FCFA</strong></div>
            <div class="estimate-row"><span>Options</span><strong id="est-options">Aucune</strong></div>
            <div class="estimate-row" id="est-quote" hidden><span>Clip IA</span><strong>Sur devis (20 000 à 40 000 FCFA)</strong></div>
            <div class="estimate-row total"><span>Total estimé</span><strong id="est-total">5 000 FCFA</strong></div>
            <div class="estimate-row"><span>Acompte à la commande (50 %)</span><strong id="est-depot">2 500 FCFA</strong></div>
          </div>
          <p class="field-hint" style="margin-top:12px">Le montant affiché est une estimation calculée à partir des tarifs publiés. Le montant final est confirmé avant le début de la création. Le clip IA est facturé sur devis (20 000 à 40 000 FCFA).</p>
        </div>
        <div class="note" style="margin-top:20px">
          ${icon("i-mic")}
          <div><strong>Voix d'un tiers.</strong> Une autorisation écrite de la personne dont la voix est utilisée est obligatoire avant le début de la création.</div>
        </div>
        <div class="note note-neutral" style="margin-top:16px">
          ${icon("i-clock")}
          <div><strong>Délai et acompte.</strong> 50 % à la commande. Livraison en 24 à 72 h.</div>
        </div>
      </div>
    </div>
  </section>`
});

export const pages = {
  "index.html": home,
  "commander.html": commander,
  "mentions-legales.html": legalMentions("events"),
  "confidentialite.html": legalPrivacy("events")
};
