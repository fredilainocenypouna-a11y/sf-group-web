/* ==========================================================================
   SF GROUP — générateur statique
   Usage : bun tools/build.mjs   (depuis le dossier sf-group-web)
   Écrit les fichiers HTML dans group/, digital/, events/, learning/, immobilier/.
   Les fichiers HTML produits sont autonomes et peuvent aussi être modifiés à la main.
   ========================================================================== */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import * as group from "./pages/group.mjs";
import * as digital from "./pages/digital.mjs";
import * as events from "./pages/events.mjs";
import * as learning from "./pages/learning.mjs";
import * as immobilier from "./pages/immobilier.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const ALL = [
  ["group", group],
  ["digital", digital],
  ["events", events],
  ["learning", learning],
  ["immobilier", immobilier]
];

let count = 0;
for (const [folder, mod] of ALL) {
  const dir = join(root, folder);
  mkdirSync(dir, { recursive: true });
  for (const [fileName, html] of Object.entries(mod.pages)) {
    writeFileSync(join(dir, fileName), html, "utf8");
    count += 1;
    console.log(`  ${folder}/${fileName}`);
  }
}
console.log(`\n${count} pages générées.`);
