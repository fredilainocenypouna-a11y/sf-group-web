/* Vérification statique du dépôt SF GROUP : liens internes, scripts, balises clés.
   Usage : bun tools/check.mjs */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const folders = ["group", "digital", "events", "learning", "immobilier"];
const sprite = readFileSync(join(root, "design-system/icons.svg"), "utf8");
const symbolIds = new Set([...sprite.matchAll(/<symbol id="([^"]+)"/g)].map((m) => m[1]));

const errors = [];
let pages = 0;
let links = 0;

for (const folder of folders) {
  for (const f of readdirSync(join(root, folder)).filter((name) => name.endsWith(".html"))) {
    pages += 1;
    const full = join(root, folder, f);
    const html = readFileSync(full, "utf8");

    if (html.includes("${")) errors.push(`${folder}/${f}: marqueur de gabarit restant`);

    for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = m[1];
      if (/^(https?:|mailto:|tel:|#|data:)/.test(url)) continue;
      links += 1;
      const pathPart = url.split("#")[0].split("?")[0];
      if (!pathPart) continue;
      const target = resolve(dirname(full), pathPart);
      if (pathPart.endsWith("/")) {
        if (!existsSync(join(target, "index.html"))) errors.push(`${folder}/${f}: lien cassé ${url}`);
      } else if (!existsSync(target)) {
        errors.push(`${folder}/${f}: lien cassé ${url}`);
      }
    }

    for (const m of html.matchAll(/icons\.svg#([\w-]+)/g)) {
      if (!symbolIds.has(m[1])) errors.push(`${folder}/${f}: icône inconnue ${m[1]}`);
    }

    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      try {
        new Function(m[1]);
      } catch (e) {
        errors.push(`${folder}/${f}: erreur JS ${e.message}`);
      }
    }

    const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/);
    if (!csp) errors.push(`${folder}/${f}: manque la politique de sécurité (CSP)`);
    else {
      for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
        const h = "'sha256-" + createHash("sha256").update(m[1], "utf8").digest("base64") + "'";
        if (!csp[1].includes(h)) errors.push(`${folder}/${f}: script inline absent de la CSP`);
      }
    }
    if (!html.includes('name="referrer"')) errors.push(`${folder}/${f}: manque la politique de référent`);
    if (/<form[^>]*\saction=/.test(html)) errors.push(`${folder}/${f}: formulaire avec action`);
    if (/type="hidden"/.test(html)) errors.push(`${folder}/${f}: champ caché dans un formulaire`);
    for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
      if (!/rel="[^"]*noopener[^"]*noreferrer|rel="[^"]*noreferrer[^"]*noopener/.test(m[0])) {
        errors.push(`${folder}/${f}: lien externe sans rel noopener noreferrer`);
      }
    }
    if (f === "mentions-legales.html") {
      if (!html.includes("linkedin.com/in/fredilain-oceny-pouna")) errors.push(`${folder}/${f}: LinkedIn du fondateur absent`);
      if (!html.includes("Fredilain Oceny POUNA")) errors.push(`${folder}/${f}: nom du fondateur absent`);
    }

    const required = [
      "<title>", 'name="description"', 'rel="canonical"', '<main id="contenu">',
      'class="site-header"', 'class="site-footer"', "../config/sites.js",
      "../design-system/js/sf.js", `data-branch="${folder}"`, 'lang="fr"'
    ];
    for (const req of required) {
      if (!html.includes(req)) errors.push(`${folder}/${f}: manque ${req}`);
    }

    const h1Count = (html.match(/<h1[\s>]/g) || []).length;
    if (h1Count !== 1) errors.push(`${folder}/${f}: ${h1Count} balise(s) h1`);
  }
}

/* Contrôle : aucun secret ni clé dans les fichiers texte du dépôt */
const secretPatterns = [
  /gh[pous]_[A-Za-z0-9]{20,}/,
  /github_pat_[A-Za-z0-9_]{20,}/,
  /sk_live_[A-Za-z0-9]{10,}/,
  /AIza[0-9A-Za-z_-]{30,}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /(?:api[_-]?key|secret|mot de passe|password)\s*[:=]\s*["'][^"']{8,}["']/i
];
function scanDir(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) scanDir(full);
    else if (/\.(html|css|js|mjs|md|svg|json)$/i.test(entry.name)) {
      const text = readFileSync(full, "utf8");
      for (const re of secretPatterns) {
        if (re.test(text)) errors.push(`${full.slice(root.length + 1)}: motif de secret détecté (${re.source.slice(0, 24)}…)`);
      }
    }
  }
}
scanDir(root);

console.log(`Pages vérifiées : ${pages} · liens internes : ${links} · icônes du sprite : ${symbolIds.size}`);
if (errors.length) {
  console.log(`\n${errors.length} erreur(s) :`);
  errors.forEach((e) => console.log("  - " + e));
  process.exit(1);
}
console.log("Aucune erreur détectée.");
