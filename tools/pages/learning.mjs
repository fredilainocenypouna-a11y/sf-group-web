/* SF Learning — branche formation (learning/) */
import {
  page, hero, pageHead, ctaBand, icon, ext, wa, CONTACT,
  legalMentions, legalPrivacy, founderSection, illustrationFigure
} from "../lib/layout.mjs";

const WA_LEARNING = wa("Bonjour SF Learning, je souhaite des informations sur les formations disponibles et les tarifs.");

const home = page({
  site: "learning",
  active: "index.html",
  title: "SF Learning — Formation en ligne | SF GROUP",
  description: "SF Learning, branche formation de SF GROUP : formations en ligne. Contactez SF Learning sur WhatsApp ou par email pour connaître les formations disponibles.",
  body: `${hero({
    tag: "Branche formation de SF GROUP",
    title: "SF Learning, <em>la formation en ligne</em> de SF GROUP",
    lead: "SF Learning est la branche formation de SF GROUP. Ce site publie le catalogue des formations en ligne dès que les informations officielles sont disponibles.",
    actions: `<a class="btn btn-primary btn-lg" href="#catalogue">${icon("i-grad")}Voir le catalogue</a><a class="btn btn-ghost btn-lg" ${ext(WA_LEARNING)}>${icon("i-chat")}Contacter SF Learning</a>`,
    facts: `<li>${icon("i-grad")}Formation en ligne</li><li>${icon("i-info")}Catalogue en cours de publication</li><li>${icon("i-chat")}Contact : ${CONTACT.phone}</li>`
  })}

  <section class="section" id="catalogue">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Catalogue</span>
        <h2 class="section-title">Catalogue de formations</h2>
        <p class="section-lead">Le catalogue détaillé (catégories, formations et tarifs) n'est pas encore publié sur ce site.</p>
      </div>
      <div class="note" style="margin-bottom:28px">
        ${icon("i-info")}
        <div><strong>Catalogue en cours de publication.</strong> Pour connaître les formations disponibles, les modalités et les tarifs, contactez SF Learning sur WhatsApp ou par email. Les informations publiées ici le seront uniquement après confirmation officielle.</div>
      </div>
      <div class="steps">
        <div class="step reveal">
          <span class="step-num">1</span>
          <div><h3>Écrivez à SF Learning</h3><p>Sur WhatsApp au ${CONTACT.phone} ou par email à ${CONTACT.email}.</p></div>
        </div>
        <div class="step reveal">
          <span class="step-num">2</span>
          <div><h3>Indiquez votre domaine</h3><p>Précisez la compétence ou le domaine qui vous intéresse pour recevoir une réponse ciblée.</p></div>
        </div>
        <div class="step reveal">
          <span class="step-num">3</span>
          <div><h3>Recevez les informations</h3><p>SF Learning vous communique les formations disponibles, les modalités et les tarifs.</p></div>
        </div>
      </div>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" ${ext(WA_LEARNING)}>${icon("i-chat")}Écrire sur WhatsApp</a>
        <a class="btn btn-ghost btn-lg" href="mailto:${CONTACT.email}?subject=Informations%20formations%20SF%20Learning">${icon("i-mail")}Envoyer un email</a>
      </div>
    </div>
  </section>

  <section class="section section-alt" id="en-images">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">En images</span>
        <h2 class="section-title">Apprendre en ligne</h2>
        <p class="section-lead">Photos d'illustration : elles ne représentent pas des formations proposées par SF Learning.</p>
      </div>
      <div class="photo-duo">
        ${illustrationFigure({ src: "assets/apprentissage.webp", alt: "Personne travaillant sur un ordinateur portable", caption: "Apprentissage sur ordinateur — photo d'illustration (Kristin Hardwick, CC0, StockSnap).", width: 960, height: 640 })}
        ${illustrationFigure({ src: "assets/classe.webp", alt: "Élèves dans une salle de classe", caption: "Salle de classe — photo d'illustration (Harrison Keely, CC BY 4.0, Wikimedia Commons).", width: 960, height: 720 })}
      </div>
    </div>
  </section>

  <section class="section" id="contact">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Contact</span>
        <h2 class="section-title">Contacter SF Learning</h2>
        <p class="section-lead">SF Learning fait partie de SF GROUP, à Pointe-Noire (Congo).</p>
      </div>
      <div class="contact-grid">
        <a class="contact-card" ${ext(WA_LEARNING)}>
          <span class="card-icon">${icon("i-chat")}</span>
          <div><strong>WhatsApp</strong><span>${CONTACT.phone}</span></div>
        </a>
        <a class="contact-card" href="mailto:${CONTACT.email}?subject=Informations%20formations%20SF%20Learning">
          <span class="card-icon">${icon("i-mail")}</span>
          <div><strong>Email</strong><span>${CONTACT.email}</span></div>
        </a>
        <div class="contact-card">
          <span class="card-icon">${icon("i-pin")}</span>
          <div><strong>Adresse</strong><span>${CONTACT.address}</span></div>
        </div>
      </div>
    </div>
  </section>

${founderSection({ alt: true })}

${ctaBand({ title: "Découvrir SF GROUP", text: "SF GROUP réunit SF Learning et trois autres branches : SF Digital Solutions, SF Events et SF Immobilier." })}`
});

export const pages = {
  "index.html": home,
  "mentions-legales.html": legalMentions("learning"),
  "confidentialite.html": legalPrivacy("learning")
};
