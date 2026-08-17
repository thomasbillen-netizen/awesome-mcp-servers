# Onze Clean Maand 🥗

Weekplanner-webapp voor een maand clean eten met twee personen. Gebouwd als statische site
(vanilla HTML/CSS/JS, geen dependencies) en gedeployed op VibeDeploy.

**Live:** https://clean-maand.vibedeploy.be

## Wat zit erin

- **66 recepten** (12 ontbijt, 18 lunch, 27 diner, 10 snacks) met ingrediënten voor 2 personen,
  bereidingsstappen, tijd en indicatieve kcal.
- **Weekplanner**: kies per dag ontbijt/lunch/diner (+ optionele snack), of laat de week
  automatisch samenstellen. Het vulalgoritme genereert 140 kandidaat-weken en kiest de beste
  op variatie, eiwitspreiding (vis/veggie/rood vlees), doordeweekse kooktijd, herhaling
  t.o.v. vorige weken en gedeelde verse ingrediënten (minder verspilling).
- **Weekcheck**: 8 zichtbare kwaliteitschecks op het gekozen menu.
- **Boodschappenlijst** voor Collect & Go: automatisch geaggregeerd en geschaald naar
  personen/portiegrootte, gegroepeerd per winkelafdeling, met afvinken, eigen extra's,
  voorraadkast-check en een kopieerknop.
- **Print**: weekmenu, boodschappenlijst en compacte recepten als PDF/print.
- **Gids**: de regels van de maand, label-check, 21 toegestane samengestelde producten
  (met waarom) en 12 vermijd-producten (met clean alternatief).
- **iPhone-first**: safe-area's, tabbar, sheets, dark mode, en installeerbaar via
  "Zet op beginscherm". Alles wordt lokaal opgeslagen (localStorage), geen account.

## Structuur

```
site/            de deploybare statische site
  index.html     app-schil
  styles.css     styling incl. dark mode en print-CSS
  data.js        ingrediëntencatalogus + 66 recepten + gids-inhoud
  app.js         planner, vulalgoritme, lijst-aggregatie, checks, print
scripts/
  check.mjs      datakwaliteitscheck (node scripts/check.mjs) — draaien vóór elke deploy
```

## Data aanpassen

Nieuwe recepten toevoegen in `site/data.js`. Elke ingrediëntnaam moet bestaan in `CATALOG`
(zelfde eenheid) zodat de boodschappenlijst correct optelt. Draai daarna:

```
node scripts/check.mjs
```

De check faalt bij onbekende ingrediënten, foute eenheden, ontbrekende stappen en te kleine
receptenpools voor het vulalgoritme.
