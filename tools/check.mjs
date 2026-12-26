/* Vérification statique du dépôt SF GROUP : liens internes, scripts, balises clés.
   Usage : bun tools/check.mjs */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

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

console.log(`Pages vérifiées : ${pages} · liens internes : ${links} · icônes du sprite : ${symbolIds.size}`);
if (errors.length) {
  console.log(`\n${errors.length} erreur(s) :`);
  errors.forEach((e) => console.log("  - " + e));
  process.exit(1);
}
console.log("Aucune erreur détectée.");
