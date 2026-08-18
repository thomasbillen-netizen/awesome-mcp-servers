/* Kwaliteitscheck voor de receptendata — draait in Node vóór elke deploy. */
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const require = createRequire(import.meta.url);
const root = dirname(fileURLToPath(import.meta.url));
const { CATEGORIES, CATALOG, RECIPES, GIDS } = require(join(root, '../site/data.js'));

const errors = [];
const warns = [];
const validMaal = new Set(['ontbijt', 'lunch', 'diner', 'snack']);
const validType = new Set(['vega', 'vis', 'kip', 'rund', 'varken', 'rest']);
const validUnits = new Set(['g', 'ml', 'st', 'el', 'tl', 'blik', 'sneden', 'teentjes', 'cm', 'bosje', 'stengel', 'snuf']);

/* Catalogus */
for (const [name, c] of Object.entries(CATALOG)) {
  if (!CATEGORIES[c.c]) errors.push(`CATALOG "${name}": onbekende categorie "${c.c}"`);
  if (!validUnits.has(c.u)) errors.push(`CATALOG "${name}": onbekende eenheid "${c.u}"`);
  if (c.pack && (!(c.pack.per > 0) || !c.pack.naam || !c.pack.mv)) errors.push(`CATALOG "${name}": ongeldige pack`);
  if (!Array.isArray(c.n) || c.n.length !== 4 || c.n.some(x => typeof x !== 'number' || !Number.isFinite(x) || x < 0)) {
    errors.push(`CATALOG "${name}": geen geldige voedingswaarden n:[kcal,e,v,k]`);
  }
}

/* Recepten */
const ids = new Set();
const usedIng = new Set();
const counts = { ontbijt: 0, lunch: 0, diner: 0, snack: 0 };
const dinerTypes = {};
let quickDiners = 0;

for (const r of RECIPES) {
  const tag = `recept "${r.id}"`;
  if (!r.id) errors.push('recept zonder id');
  if (ids.has(r.id)) errors.push(`${tag}: dubbel id`);
  ids.add(r.id);
  if (!r.naam) errors.push(`${tag}: geen naam`);
  if (!r.em) errors.push(`${tag}: geen emoji`);
  if (!Array.isArray(r.maal) || !r.maal.length || r.maal.some(m => !validMaal.has(m))) errors.push(`${tag}: ongeldige maal`);
  else r.maal.forEach(m => counts[m]++);
  if (!(r.tijd > 0 && r.tijd <= 240)) errors.push(`${tag}: tijd buiten bereik (${r.tijd})`);
  if (r.kcal !== null && !(r.kcal >= 40 && r.kcal <= 1100)) errors.push(`${tag}: kcal buiten bereik (${r.kcal})`);
  if ((r.ing || []).length && (!r.m || ![r.m.e, r.m.v, r.m.k].every(Number.isFinite))) errors.push(`${tag}: geen berekende macro's`);
  if (!Array.isArray(r.tags) || !validType.has(r.tags[0])) errors.push(`${tag}: ongeldig type "${r.tags && r.tags[0]}"`);
  if (!Array.isArray(r.stappen) || !r.stappen.length) errors.push(`${tag}: geen bereidingsstappen`);
  if (r.id !== 'restjes' && (!Array.isArray(r.ing) || !r.ing.length)) errors.push(`${tag}: geen ingrediënten`);
  for (const entry of r.ing || []) {
    if (!Array.isArray(entry) || entry.length < 2) { errors.push(`${tag}: ongeldige ingrediëntregel`); continue; }
    const [name, qty] = entry;
    usedIng.add(name);
    if (!CATALOG[name]) errors.push(`${tag}: ingrediënt "${name}" niet in catalogus`);
    if (typeof qty !== 'number' || !(qty > 0)) errors.push(`${tag}: ongeldige hoeveelheid voor "${name}" (${qty})`);
  }
  if (r.maal.includes('diner') && r.id !== 'restjes') {
    dinerTypes[r.tags[0]] = (dinerTypes[r.tags[0]] || 0) + 1;
    if (r.tijd <= 40) quickDiners++;
    const hasVeg = (r.ing || []).some(([n]) => CATALOG[n] && CATALOG[n].c === 'groenten');
    if (!hasVeg) warns.push(`${tag}: avondmaal zonder verse groenten?`);
  }
}

/* Ongebruikte catalogus-items */
for (const name of Object.keys(CATALOG)) {
  if (!usedIng.has(name)) warns.push(`CATALOG "${name}": in geen enkel recept gebruikt`);
}

/* Pool-groottes voor het vulalgoritme */
if (counts.ontbijt < 7) errors.push(`slechts ${counts.ontbijt} ontbijten (min 7)`);
if (counts.lunch < 8) errors.push(`slechts ${counts.lunch} lunches (min 8)`);
if (counts.diner < 10) errors.push(`slechts ${counts.diner} diners (min 10)`);
if (counts.snack < 4) errors.push(`slechts ${counts.snack} snacks (min 4)`);
if ((dinerTypes.vis || 0) < 3) warns.push(`maar ${dinerTypes.vis || 0} visdiners — weinig keuze voor de vischeck`);
if ((dinerTypes.vega || 0) < 4) warns.push(`maar ${dinerTypes.vega || 0} vegadiners — weinig keuze voor de veggiecheck`);
if (quickDiners < 7) errors.push(`maar ${quickDiners} diners ≤ 40 min — te weinig voor doordeweeks`);

/* Aggregatietest: plan alle recepten 1× en tel op */
const agg = new Map();
for (const r of RECIPES) for (const [name, qty] of r.ing || []) {
  agg.set(name, (agg.get(name) || 0) + qty);
}
for (const [name, q] of agg) {
  if (!Number.isFinite(q)) errors.push(`aggregatie "${name}": geen geldig getal (${q})`);
}

/* Gids compleet? */
for (const key of ['regels', 'labelcheck', 'wel', 'niet', 'portie', 'collectgo', 'overapp']) {
  if (!Array.isArray(GIDS[key]) || !GIDS[key].length) errors.push(`GIDS.${key} ontbreekt of is leeg`);
}
for (const p of GIDS.niet || []) if (!p.ruil) errors.push(`GIDS.niet "${p.n}": geen ruil-alternatief`);

/* Rapport */
console.log('— Kwaliteitscheck Onze Clean Maand —');
console.log(`Recepten: ${RECIPES.length} (ontbijt ${counts.ontbijt}, lunch ${counts.lunch}, diner ${counts.diner}, snack ${counts.snack})`);
console.log(`Dinertypes: ${Object.entries(dinerTypes).map(([k, v]) => `${k} ${v}`).join(', ')}; ≤40 min: ${quickDiners}`);
console.log(`Ingrediënten in catalogus: ${Object.keys(CATALOG).length}, gebruikt: ${usedIng.size}`);
console.log(`Gids: ${GIDS.wel.length}× "mag", ${GIDS.niet.length}× "niet"`);
const met = RECIPES.filter(r => r.m);
const gem = (f, sel) => Math.round(sel.reduce((s, r) => s + r.m[f], 0) / sel.length);
console.log(`Macro's (gem. p.p.): diner ${gem('e', met.filter(r => r.maal.includes('diner')))} g eiwit; ` +
  `alle recepten ${gem('e', met)} E / ${gem('v', met)} V / ${gem('k', met)} K`);
if (warns.length) { console.log(`\n⚠️  ${warns.length} waarschuwingen:`); warns.forEach(w => console.log('  - ' + w)); }
if (errors.length) {
  console.error(`\n❌ ${errors.length} fouten:`);
  errors.forEach(e => console.error('  - ' + e));
  process.exit(1);
}
console.log('\n✅ Geen fouten.');
