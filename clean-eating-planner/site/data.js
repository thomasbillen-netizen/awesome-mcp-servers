/* ============================================================
   Onze Clean Maand — receptendata
   Alle recepten zijn berekend voor 2 personen.
   Elke ingrediëntnaam MOET bestaan in CATALOG (zelfde eenheid).
   ============================================================ */

const CATEGORIES = {
  groenten:  { label: 'Groenten & fruit',        order: 1 },
  vlees:     { label: 'Vlees, vis & vega',       order: 2 },
  zuivel:    { label: 'Zuivel & eieren',         order: 3 },
  brood:     { label: 'Brood & bakkerij',        order: 4 },
  droog:     { label: 'Droge voeding',           order: 5 },
  noten:     { label: 'Noten & zaden',           order: 6 },
  conserven: { label: 'Conserven & potten',      order: 7 },
  diepvries: { label: 'Diepvries',               order: 8 },
  overig:    { label: 'Verse afdeling & overig', order: 9 },
  voorraad:  { label: 'Voorraadkast',            order: 99 }
};

/* u = eenheid, c = categorie, p = voorraadkast (waarschijnlijk in huis),
   pack = koopadvies-omrekening { per, naam, mv } */
const CATALOG = {
  /* — Groenten & fruit — */
  'ui':                     { u: 'st', c: 'groenten', n: [40, 1, 0, 8] },
  'rode ui':                { u: 'st', c: 'groenten', n: [40, 1, 0, 8] },
  'look':                   { u: 'teentjes', c: 'groenten', pack: { per: 10, naam: 'bol', mv: 'bollen' }, n: [5, 0.2, 0, 1] },
  'gember':                 { u: 'cm', c: 'groenten', n: [4, 0.1, 0, 0.8] },
  'wortelen':               { u: 'st', c: 'groenten', n: [30, 0.7, 0, 6] },
  'prei':                   { u: 'st', c: 'groenten', n: [45, 2, 0.5, 7] },
  'courgette':              { u: 'st', c: 'groenten', n: [50, 4, 1, 6] },
  'aubergine':              { u: 'st', c: 'groenten', n: [75, 3, 0.5, 13] },
  'paprika':                { u: 'st', c: 'groenten', n: [40, 1.5, 0.5, 7] },
  'tomaten':                { u: 'st', c: 'groenten', n: [25, 1, 0, 4] },
  'kerstomaatjes':          { u: 'g', c: 'groenten', n: [20, 1, 0, 3.5] },
  'komkommer':              { u: 'st', c: 'groenten', n: [50, 2.5, 0.5, 7] },
  'gemengde sla':           { u: 'g', c: 'groenten', n: [15, 1.5, 0, 1.5] },
  'veldsla':                { u: 'g', c: 'groenten', n: [20, 2, 0.5, 1] },
  'rucola':                 { u: 'g', c: 'groenten', n: [25, 2.5, 0.5, 2] },
  'verse spinazie':         { u: 'g', c: 'groenten', n: [25, 2.5, 0.5, 1.5] },
  'broccoli':               { u: 'st', c: 'groenten', n: [140, 12, 2, 12] },
  'bloemkool':              { u: 'st', c: 'groenten', n: [125, 10, 1.5, 15] },
  'champignons':            { u: 'g', c: 'groenten', n: [25, 3, 0.5, 1] },
  'zoete aardappel':        { u: 'g', c: 'groenten', n: [90, 1.5, 0, 20] },
  'aardappelen':            { u: 'g', c: 'groenten', n: [80, 2, 0, 17] },
  'butternutpompoen':       { u: 'g', c: 'groenten', n: [45, 1, 0, 10] },
  'avocado':                { u: 'st', c: 'groenten', n: [230, 3, 21, 3] },
  'citroen':                { u: 'st', c: 'groenten', n: [15, 0.5, 0, 4] },
  'limoen':                 { u: 'st', c: 'groenten', n: [10, 0.3, 0, 3] },
  'banaan':                 { u: 'st', c: 'groenten', n: [105, 1.3, 0.4, 23] },
  'appel':                  { u: 'st', c: 'groenten', n: [80, 0.4, 0.3, 17] },
  'peer':                   { u: 'st', c: 'groenten', n: [90, 0.5, 0.2, 19] },
  'blauwe bessen':          { u: 'g', c: 'groenten', n: [55, 0.7, 0.3, 12] },
  'bleekselderij':          { u: 'stengel', c: 'groenten', n: [8, 0.4, 0, 1] },
  'groene boontjes':        { u: 'g', c: 'groenten', n: [30, 2, 0, 4.5] },
  'bosui':                  { u: 'st', c: 'groenten', n: [10, 0.5, 0, 1.5] },
  'paksoi':                 { u: 'st', c: 'groenten', n: [35, 4, 0.5, 4] },
  'witloof':                { u: 'st', c: 'groenten', n: [20, 1.5, 0, 3] },
  'gekookte bietjes':       { u: 'g', c: 'groenten', n: [45, 1.5, 0, 8.5] },
  'verse koriander':        { u: 'bosje', c: 'groenten', n: [10, 1, 0.2, 1] },
  'verse peterselie':       { u: 'bosje', c: 'groenten', n: [10, 1, 0.2, 1] },
  'verse basilicum':        { u: 'bosje', c: 'groenten', n: [10, 1, 0.2, 1] },
  'verse munt':             { u: 'bosje', c: 'groenten', n: [10, 1, 0.2, 1] },

  /* — Vlees, vis & vega — */
  'kipfilet':               { u: 'g', c: 'vlees', n: [110, 23, 2, 0] },
  'rundergehakt':           { u: 'g', c: 'vlees', n: [180, 19, 12, 0] },
  'biefstuk':               { u: 'g', c: 'vlees', n: [130, 22, 4.5, 0] },
  'runderstoofvlees':       { u: 'g', c: 'vlees', n: [150, 21, 7, 0] },
  'varkenshaas':            { u: 'g', c: 'vlees', n: [115, 22, 3, 0] },
  'zalmfilet':              { u: 'g', c: 'vlees', n: [200, 20, 13, 0] },
  'kabeljauwfilet':         { u: 'g', c: 'vlees', n: [80, 18, 0.5, 0] },
  'gerookte zalm':          { u: 'g', c: 'vlees', n: [170, 22, 9, 0] },
  'tofu natuur':            { u: 'g', c: 'vlees', n: [120, 12, 7, 2] },

  /* — Zuivel & eieren — */
  'eieren':                 { u: 'st', c: 'zuivel', n: [78, 6.5, 5.5, 0.5] },
  'volle Griekse yoghurt':  { u: 'g', c: 'zuivel', n: [120, 6, 9, 4] },
  'magere kwark':           { u: 'g', c: 'zuivel', n: [60, 11, 0.5, 4] },
  'melk':                   { u: 'ml', c: 'zuivel', n: [47, 3.4, 1.5, 4.8] },
  'feta':                   { u: 'g', c: 'zuivel', n: [270, 17, 22, 1] },
  'zachte geitenkaas':      { u: 'g', c: 'zuivel', n: [290, 18, 23, 1.5] },
  'parmezaan':              { u: 'g', c: 'zuivel', n: [400, 33, 29, 0] },
  'mozzarella':             { u: 'st', c: 'zuivel', n: [280, 22, 20, 2.5] },
  'boter':                  { u: 'g', c: 'zuivel', n: [740, 0.5, 82, 0.5] },

  /* — Brood & bakkerij — */
  'volkorenbrood':          { u: 'sneden', c: 'brood', pack: { per: 16, naam: 'brood', mv: 'broden' }, n: [80, 3.5, 1, 13] },
  'volkoren wraps':         { u: 'st', c: 'brood', pack: { per: 6, naam: 'pak', mv: 'pakken' }, n: [180, 6, 4, 28] },

  /* — Droge voeding — */
  'havermout':              { u: 'g', c: 'droog', n: [370, 13, 7, 59] },
  'quinoa':                 { u: 'g', c: 'droog', n: [368, 14, 6, 64] },
  'zilvervliesrijst':       { u: 'g', c: 'droog', n: [350, 7.5, 2.5, 74] },
  'volkoren pasta':         { u: 'g', c: 'droog', n: [350, 13, 2.5, 66] },
  'volkoren couscous':      { u: 'g', c: 'droog', n: [350, 12, 2, 68] },
  'rode linzen (droog)':    { u: 'g', c: 'droog', n: [340, 24, 2, 53] },
  'chiazaad':               { u: 'g', c: 'droog', n: [480, 17, 31, 8] },
  'dadels (ontpit)':        { u: 'st', c: 'droog', n: [25, 0.2, 0, 6] },
  'rozijnen':               { u: 'g', c: 'droog', n: [300, 2.5, 0.5, 70] },
  'kokosrasp':              { u: 'g', c: 'droog', n: [660, 6, 65, 8] },
  'volkoren rijstwafels':   { u: 'st', c: 'droog', pack: { per: 12, naam: 'pak', mv: 'pakken' }, n: [30, 0.7, 0.2, 6] },

  /* — Noten & zaden — */
  'walnoten':               { u: 'g', c: 'noten', n: [690, 15, 65, 7] },
  'amandelen':              { u: 'g', c: 'noten', n: [610, 21, 50, 7] },
  'gemengde ongezouten noten': { u: 'g', c: 'noten', n: [640, 18, 55, 10] },
  'cashewnoten':            { u: 'g', c: 'noten', n: [590, 18, 44, 27] },
  'pompoenpitten':          { u: 'g', c: 'noten', n: [560, 30, 46, 9] },
  'pindakaas 100%':         { u: 'g', c: 'noten', n: [620, 26, 50, 12] },
  'tahin':                  { u: 'g', c: 'noten', n: [600, 22, 54, 10] },

  /* — Conserven & potten — */
  'tomatenblokjes':         { u: 'blik', c: 'conserven', n: [90, 4, 0.5, 14] },
  'tomatenpuree':           { u: 'el', c: 'conserven', pack: { per: 4, naam: 'blikje', mv: 'blikjes' }, n: [15, 1, 0, 2.5] },
  'kikkererwten':           { u: 'blik', c: 'conserven', n: [330, 19, 6, 44] },
  'witte bonen':            { u: 'blik', c: 'conserven', n: [300, 20, 1.5, 45] },
  'kidneybonen':            { u: 'blik', c: 'conserven', n: [300, 20, 1, 45] },
  'zwarte bonen':           { u: 'blik', c: 'conserven', n: [300, 20, 1.5, 43] },
  'bruine linzen (blik)':   { u: 'blik', c: 'conserven', n: [290, 22, 1.5, 40] },
  'maïs':                   { u: 'blik', c: 'conserven', n: [130, 4, 2, 22] },
  'tonijn op water':        { u: 'blik', c: 'conserven', n: [110, 24, 1, 0] },
  'kokosmelk':              { u: 'blik', c: 'conserven', n: [700, 6, 68, 10] },
  'olijven':                { u: 'g', c: 'conserven', n: [140, 1, 14, 1] },
  'zongedroogde tomaten':   { u: 'g', c: 'conserven', n: [210, 5, 15, 12] },

  /* — Diepvries — */
  'erwten (diepvries)':     { u: 'g', c: 'diepvries', n: [80, 5.5, 0.5, 10] },
  'rood fruit (diepvries)': { u: 'g', c: 'diepvries', n: [40, 1, 0, 7] },
  'mango (diepvries)':      { u: 'g', c: 'diepvries', n: [65, 0.5, 0, 15] },
  'edamame (diepvries)':    { u: 'g', c: 'diepvries', n: [120, 11, 5, 5] },
  "gamba's (diepvries)":    { u: 'g', c: 'diepvries', n: [90, 19, 1, 0.5] },

  /* — Sportuitbreiding — */
  'kalkoenfilet':           { u: 'g', c: 'vlees', n: [105, 24, 1, 0] },
  'tempeh':                 { u: 'g', c: 'vlees', n: [190, 19, 10, 7] },
  'gerookte makreel':       { u: 'g', c: 'vlees', n: [300, 19, 25, 0] },
  'ricotta':                { u: 'g', c: 'zuivel', n: [150, 9, 11, 3.5] },
  'hüttenkäse':             { u: 'g', c: 'zuivel', n: [100, 12, 4.5, 2.5] },
  'volkoren noedels':       { u: 'g', c: 'droog', n: [340, 13, 2, 65] },
  'linzenpasta':            { u: 'g', c: 'droog', n: [340, 26, 2, 52] },
  'gedroogde abrikozen':    { u: 'g', c: 'droog', n: [240, 3, 0.5, 55] },
  'sardines (blik)':        { u: 'blik', c: 'conserven', n: [200, 22, 12, 0] },
  'kiwi':                   { u: 'st', c: 'groenten', n: [45, 0.8, 0.4, 9] },

  /* — Verse afdeling & overig — */
  'hummus':                 { u: 'g', c: 'overig', n: [250, 7, 18, 12] },

  /* — Voorraadkast (waarschijnlijk in huis) — */
  'olijfolie':              { u: 'el', c: 'voorraad', p: true, n: [90, 0, 10, 0] },
  'peper & zout':           { u: 'snuf', c: 'voorraad', p: true, n: [0, 0, 0, 0] },
  'paprikapoeder':          { u: 'tl', c: 'voorraad', p: true, n: [6, 0.3, 0.2, 0.8] },
  'komijnpoeder':           { u: 'tl', c: 'voorraad', p: true, n: [8, 0.4, 0.5, 0.7] },
  'currypoeder':            { u: 'tl', c: 'voorraad', p: true, n: [7, 0.3, 0.3, 0.8] },
  'kurkuma':                { u: 'tl', c: 'voorraad', p: true, n: [8, 0.2, 0.2, 1.3] },
  'kaneel':                 { u: 'tl', c: 'voorraad', p: true, n: [6, 0.1, 0, 1.5] },
  'gedroogde oregano':      { u: 'tl', c: 'voorraad', p: true, n: [3, 0.1, 0.1, 0.4] },
  'gedroogde tijm':         { u: 'tl', c: 'voorraad', p: true, n: [3, 0.1, 0.1, 0.4] },
  'italiaanse kruiden':     { u: 'tl', c: 'voorraad', p: true, n: [3, 0.1, 0.1, 0.4] },
  'chilivlokken':           { u: 'tl', c: 'voorraad', p: true, n: [6, 0.3, 0.3, 0.7] },
  'laurierblaadjes':        { u: 'st', c: 'voorraad', p: true, n: [0, 0, 0, 0] },
  'nootmuskaat':            { u: 'snuf', c: 'voorraad', p: true, n: [0, 0, 0, 0] },
  'mosterd':                { u: 'el', c: 'voorraad', p: true, n: [10, 0.7, 0.6, 0.5] },
  'wijnazijn':              { u: 'el', c: 'voorraad', p: true, n: [3, 0, 0, 0] },
  'balsamico':              { u: 'el', c: 'voorraad', p: true, n: [14, 0, 0, 3] },
  'sojasaus (natriumarm)':  { u: 'el', c: 'voorraad', p: true, n: [10, 1, 0, 1] },
  'groentebouillonblokjes': { u: 'st', c: 'voorraad', p: true, n: [10, 0.5, 0.5, 1] },
  'vanille-extract':        { u: 'tl', c: 'voorraad', p: true, n: [10, 0, 0, 0.5] },
  'bakpoeder':              { u: 'tl', c: 'voorraad', p: true, n: [0, 0, 0, 0] },
  'pure cacaopoeder':       { u: 'el', c: 'voorraad', p: true, n: [20, 1, 1, 1] }
};

/* tags[0] = type: vega | vis | kip | rund | varken | rest */
const RECIPES = [

  /* ================= ONTBIJT ================= */
  {
    id: 'o-havermout-appel', naam: 'Havermout met appel & kaneel', em: '🍎',
    maal: ['ontbijt'], tijd: 10, kcal: 380, tags: ['vega'],
    ing: [['havermout', 80], ['melk', 400], ['appel', 1], ['kaneel', 1], ['walnoten', 20]],
    stappen: [
      'Breng de melk met de havermout aan de kook en laat 5 min zachtjes pruttelen, af en toe roeren.',
      'Rasp of snijd intussen de appel in blokjes.',
      'Roer de kaneel door de pap en verdeel over 2 kommen.',
      'Werk af met appel en grof gehakte walnoten.'
    ],
    tip: 'Ook lekker met peer. Zoeter nodig? Max 1 tl honing p.p. — maar probeer eerst zonder.'
  },
  {
    id: 'o-overnight-oats', naam: 'Overnight oats met rood fruit', em: '🫐',
    maal: ['ontbijt'], tijd: 5, kcal: 390, tags: ['vega'],
    ing: [['havermout', 80], ['melk', 200], ['volle Griekse yoghurt', 150], ['chiazaad', 15], ['rood fruit (diepvries)', 150]],
    stappen: [
      'Meng de avond ervoor havermout, melk, yoghurt en chiazaad in 2 potjes.',
      'Schep het (nog bevroren) rood fruit erop en zet afgedekt in de koelkast.',
      "'s Ochtends even doorroeren — klaar."
    ],
    tip: 'Maak meteen porties voor 2 dagen: blijft 48 u goed in de koelkast.'
  },
  {
    id: 'o-yoghurt-bessen', naam: 'Griekse yoghurt met blauwe bessen & noten', em: '🥣',
    maal: ['ontbijt'], tijd: 5, kcal: 350, tags: ['vega'],
    ing: [['volle Griekse yoghurt', 300], ['blauwe bessen', 125], ['gemengde ongezouten noten', 30], ['kaneel', 0.5]],
    stappen: [
      'Verdeel de yoghurt over 2 kommen.',
      'Top met blauwe bessen en grof gehakte noten.',
      'Werk af met een beetje kaneel.'
    ]
  },
  {
    id: 'o-omelet-spinazie', naam: 'Omelet met spinazie, tomaat & feta', em: '🍳',
    maal: ['ontbijt'], tijd: 15, kcal: 380, tags: ['vega'],
    ing: [['eieren', 4], ['verse spinazie', 100], ['kerstomaatjes', 100], ['feta', 40], ['olijfolie', 1], ['peper & zout', 1]],
    stappen: [
      'Klop de eieren los met peper en zout.',
      'Verhit de olie, laat de spinazie slinken en voeg de gehalveerde tomaatjes toe.',
      'Giet de eieren erbij en laat op laag vuur stollen.',
      'Verkruimel de feta erover en vouw dubbel.'
    ]
  },
  {
    id: 'o-roerei-avocado', naam: 'Roerei met avocado op volkorentoast', em: '🥑',
    maal: ['ontbijt'], tijd: 15, kcal: 450, tags: ['vega'],
    ing: [['eieren', 4], ['volkorenbrood', 4], ['avocado', 1], ['citroen', 0.25, 'sap'], ['boter', 10], ['chilivlokken', 0.25], ['peper & zout', 1]],
    stappen: [
      'Rooster het brood. Prak de avocado met citroensap, peper en zout.',
      'Roerbak de eieren zachtjes in de boter tot ze net gestold zijn.',
      'Besmeer de toast met avocado, schep het roerei erop.',
      'Werk af met chilivlokken.'
    ]
  },
  {
    id: 'o-bananenpannenkoekjes', naam: 'Bananenpannenkoekjes met blauwe bessen', em: '🥞',
    maal: ['ontbijt'], tijd: 20, kcal: 400, tags: ['vega'],
    ing: [['banaan', 2], ['eieren', 3], ['havermout', 60], ['bakpoeder', 0.5], ['kaneel', 0.5], ['boter', 10], ['blauwe bessen', 100]],
    stappen: [
      'Mix banaan, eieren, havermout, bakpoeder en kaneel tot een dik beslag (blender of vork).',
      'Bak kleine pannenkoekjes in wat boter, ± 2 min per kant op middelhoog vuur.',
      'Serveer met blauwe bessen.'
    ],
    tip: '3 ingrediënten, 0 suiker. Restjes zijn een prima snack voor onderweg.'
  },
  {
    id: 'o-chiapudding', naam: 'Chiapudding kokos-mango', em: '🥭',
    maal: ['ontbijt'], tijd: 5, kcal: 380, tags: ['vega'],
    ing: [['chiazaad', 50], ['kokosmelk', 0.5], ['melk', 100], ['mango (diepvries)', 150], ['kokosrasp', 10], ['vanille-extract', 0.5]],
    stappen: [
      'Meng de avond ervoor chiazaad, kokosmelk, melk en vanille in 2 potjes.',
      'Roer na 10 min nog eens door (tegen klonters) en zet in de koelkast.',
      "'s Ochtends toppen met mango en kokosrasp."
    ]
  },
  {
    id: 'o-kwark-peer', naam: 'Kwark met peer, walnoot & kaneel', em: '🍐',
    maal: ['ontbijt'], tijd: 5, kcal: 320, tags: ['vega'],
    ing: [['magere kwark', 300], ['peer', 1], ['walnoten', 25], ['kaneel', 0.5]],
    stappen: [
      'Verdeel de kwark over 2 kommen.',
      'Snijd de peer in plakjes en verdeel erover.',
      'Werk af met walnoten en kaneel.'
    ]
  },
  {
    id: 'o-wrap-ei', naam: 'Ontbijtwrap met ei & rucola', em: '🌯',
    maal: ['ontbijt'], tijd: 15, kcal: 400, tags: ['vega'],
    ing: [['volkoren wraps', 2], ['eieren', 3], ['paprika', 0.5], ['bosui', 2], ['rucola', 30], ['olijfolie', 0.5], ['peper & zout', 1]],
    stappen: [
      'Snijd paprika en bosui fijn en bak 2 min in de olie.',
      'Klop de eieren los en roerbak mee tot gestold.',
      'Verwarm de wraps kort in een droge pan.',
      'Vul met rucola en het roerei, rol op.'
    ]
  },
  {
    id: 'o-shakshuka', naam: 'Shakshuka met volkorenbrood', em: '🍅',
    maal: ['ontbijt'], tijd: 30, kcal: 420, tags: ['vega'],
    ing: [['eieren', 4], ['tomatenblokjes', 1], ['paprika', 1], ['ui', 1], ['look', 2], ['komijnpoeder', 1], ['paprikapoeder', 1], ['verse peterselie', 0.25], ['volkorenbrood', 2], ['olijfolie', 1]],
    stappen: [
      'Fruit ui, look en paprikareepjes 5 min in de olie.',
      'Voeg komijn, paprikapoeder en tomatenblokjes toe; laat 10 min inkoken.',
      'Maak 4 kuiltjes, breek er de eieren in en laat afgedekt 6–8 min pocheren.',
      'Bestrooi met peterselie en serveer met geroosterd brood.'
    ],
    tip: 'Weekendontbijt — of plan hem als snelle vega-avondmaaltijd.'
  },
  {
    id: 'o-hash', naam: 'Zoete-aardappelhash met spiegelei', em: '🍠',
    maal: ['ontbijt'], tijd: 30, kcal: 430, tags: ['vega'],
    ing: [['zoete aardappel', 300], ['ui', 0.5], ['paprika', 0.5], ['champignons', 100], ['eieren', 4], ['paprikapoeder', 1], ['olijfolie', 1.5], ['peper & zout', 1]],
    stappen: [
      'Snijd de zoete aardappel in kleine blokjes en bak 10 min in 1 el olie.',
      'Voeg ui, paprika en champignons toe en bak 8 min mee met paprikapoeder.',
      'Bak in een tweede pan de spiegeleieren.',
      'Serveer de hash met de eieren erop.'
    ]
  },
  {
    id: 'o-smoothiebowl', naam: 'Groene smoothiebowl', em: '🥬',
    maal: ['ontbijt'], tijd: 10, kcal: 350, tags: ['vega'],
    ing: [['banaan', 1], ['mango (diepvries)', 100], ['verse spinazie', 50], ['volle Griekse yoghurt', 150], ['havermout', 30], ['pompoenpitten', 15]],
    stappen: [
      'Mix banaan, mango, spinazie, yoghurt en havermout tot een dikke smoothie.',
      'Verdeel over 2 kommen.',
      'Top met pompoenpitten.'
    ]
  },

  /* ================= LUNCH ================= */
  {
    id: 'l-salade-geitenkaas', naam: 'Salade met geitenkaas, bietjes & walnoot', em: '🧀',
    maal: ['lunch'], tijd: 15, kcal: 420, tags: ['vega'],
    ing: [['gekookte bietjes', 250], ['zachte geitenkaas', 80], ['walnoten', 30], ['veldsla', 75], ['appel', 0.5], ['balsamico', 1], ['olijfolie', 1]],
    stappen: [
      'Snijd de bietjes in partjes en de appel in dunne plakjes.',
      'Verdeel veldsla, biet en appel over 2 borden.',
      'Verkruimel de geitenkaas erover en bestrooi met walnoten.',
      'Besprenkel met balsamico en olijfolie.'
    ]
  },
  {
    id: 'l-salade-kip-avocado', naam: 'Salade met kip & avocado', em: '🥗',
    maal: ['lunch'], tijd: 20, kcal: 450, tags: ['kip'],
    ing: [['kipfilet', 200], ['gemengde sla', 75], ['avocado', 1], ['kerstomaatjes', 125], ['komkommer', 0.5], ['citroen', 0.5, 'sap'], ['olijfolie', 1], ['peper & zout', 1]],
    stappen: [
      'Kruid de kip met peper en zout en bak in wat olie gaar; laat rusten en snijd in plakjes.',
      'Meng sla, halve tomaatjes, komkommer en avocado in blokjes.',
      'Maak een dressing van citroensap en olijfolie.',
      'Schik de kip erop en besprenkel met de dressing.'
    ],
    tip: 'Meal prep: bak de avond ervoor gewoon 200 g kip extra mee.'
  },
  {
    id: 'l-tonijn-bonen', naam: 'Tonijnsalade met witte bonen', em: '🐟',
    maal: ['lunch'], tijd: 10, kcal: 430, tags: ['vis'],
    ing: [['tonijn op water', 1], ['witte bonen', 1], ['rode ui', 0.5], ['kerstomaatjes', 125], ['verse peterselie', 0.25], ['citroen', 0.5, 'sap'], ['olijfolie', 1]],
    stappen: [
      'Spoel de bonen en laat uitlekken; snipper de rode ui fijn.',
      'Meng bonen, uitgelekte tonijn, halve tomaatjes en ui.',
      'Breng op smaak met citroensap, olijfolie en peterselie.'
    ]
  },
  {
    id: 'l-quinoa-feta', naam: 'Quinoasalade met feta & munt', em: '🥗',
    maal: ['lunch'], tijd: 20, kcal: 480, tags: ['vega'],
    ing: [['quinoa', 120], ['feta', 80], ['komkommer', 0.5], ['kerstomaatjes', 125], ['verse munt', 0.25], ['citroen', 0.5, 'sap'], ['olijfolie', 1]],
    stappen: [
      'Kook de quinoa volgens de verpakking en laat afkoelen.',
      'Meng met komkommerblokjes, halve tomaatjes en gescheurde munt.',
      'Verkruimel de feta erover en breng op smaak met citroen en olie.'
    ],
    tip: 'Kook de quinoa gerust een dag op voorhand.'
  },
  {
    id: 'l-linzensalade', naam: 'Linzensalade met wortel & selder', em: '🫘',
    maal: ['lunch'], tijd: 15, kcal: 400, tags: ['vega'],
    ing: [['bruine linzen (blik)', 1], ['wortelen', 1], ['bleekselderij', 1], ['rode ui', 0.5], ['verse peterselie', 0.25], ['mosterd', 1], ['wijnazijn', 1], ['olijfolie', 1.5]],
    stappen: [
      'Spoel de linzen en laat goed uitlekken.',
      'Snijd wortel, selder en rode ui heel fijn.',
      'Klop een dressing van mosterd, azijn en olijfolie.',
      'Meng alles met de peterselie.'
    ]
  },
  {
    id: 'l-griekse-salade', naam: 'Griekse salade met volkorenbrood', em: '🫒',
    maal: ['lunch'], tijd: 10, kcal: 420, tags: ['vega'],
    ing: [['tomaten', 2], ['komkommer', 0.5], ['rode ui', 0.5], ['feta', 100], ['olijven', 50], ['gedroogde oregano', 1], ['olijfolie', 1], ['volkorenbrood', 2]],
    stappen: [
      'Snijd tomaat, komkommer en rode ui grof.',
      'Meng met olijven, brokken feta, oregano en olijfolie.',
      'Serveer met (geroosterd) volkorenbrood.'
    ]
  },
  {
    id: 'l-tomaten-linzensoep', naam: 'Tomaten-linzensoep', em: '🍲',
    maal: ['lunch'], tijd: 25, kcal: 350, tags: ['vega'],
    ing: [['rode linzen (droog)', 100], ['tomatenblokjes', 1], ['ui', 1], ['look', 2], ['wortelen', 1], ['komijnpoeder', 1], ['groentebouillonblokjes', 1], ['olijfolie', 1]],
    stappen: [
      'Fruit ui, look en wortelblokjes 5 min in de olie.',
      'Voeg komijn, linzen, tomatenblokjes en 600 ml water met het bouillonblokje toe.',
      'Laat 15 min zachtjes koken tot de linzen gaar zijn.',
      'Mix glad of laat grof — allebei lekker.'
    ],
    tip: 'Maak dubbel: vriest perfect in voor een drukke dag.'
  },
  {
    id: 'l-pompoensoep', naam: 'Pompoensoep met kokos & curry', em: '🎃',
    maal: ['lunch'], tijd: 30, kcal: 300, tags: ['vega'],
    ing: [['butternutpompoen', 500], ['ui', 1], ['look', 1], ['gember', 2], ['kokosmelk', 0.5], ['currypoeder', 1], ['groentebouillonblokjes', 1], ['pompoenpitten', 15], ['olijfolie', 1]],
    stappen: [
      'Fruit ui, look en geraspte gember in de olie; roer de curry kort mee.',
      'Voeg pompoenblokjes en 500 ml water met bouillonblokje toe; kook 15 min.',
      'Mix glad met de kokosmelk.',
      'Serveer met geroosterde pompoenpitten.'
    ]
  },
  {
    id: 'l-broccolisoep', naam: 'Broccolisoep met yoghurtswirl', em: '🥦',
    maal: ['lunch'], tijd: 25, kcal: 280, tags: ['vega'],
    ing: [['broccoli', 1], ['ui', 1], ['aardappelen', 150], ['groentebouillonblokjes', 1], ['volle Griekse yoghurt', 50], ['nootmuskaat', 1], ['olijfolie', 1]],
    stappen: [
      'Fruit de ui in de olie; voeg aardappelblokjes en broccoliroosjes toe.',
      'Voeg 700 ml water met bouillonblokje toe en kook 15 min.',
      'Mix glad en breng op smaak met nootmuskaat.',
      'Serveer met een lepel yoghurt.'
    ]
  },
  {
    id: 'l-courgettesoep', naam: 'Courgettesoep met parmezaan', em: '🥣',
    maal: ['lunch'], tijd: 25, kcal: 250, tags: ['vega'],
    ing: [['courgette', 2], ['ui', 1], ['look', 1], ['groentebouillonblokjes', 1], ['parmezaan', 20], ['olijfolie', 1]],
    stappen: [
      'Fruit ui en look in de olie.',
      'Voeg courgette in stukken en 600 ml water met bouillonblokje toe; kook 12 min.',
      'Mix glad en serveer met geraspte parmezaan.'
    ]
  },
  {
    id: 'l-minestrone', naam: 'Minestrone met witte bonen', em: '🍜',
    maal: ['lunch'], tijd: 35, kcal: 400, tags: ['vega'],
    ing: [['ui', 1], ['wortelen', 1], ['bleekselderij', 1], ['courgette', 0.5], ['tomatenblokjes', 1], ['witte bonen', 1], ['volkoren pasta', 60], ['groentebouillonblokjes', 2], ['italiaanse kruiden', 1], ['parmezaan', 20], ['olijfolie', 1]],
    stappen: [
      'Fruit ui, wortel en selder 5 min in de olie.',
      'Voeg courgette, tomatenblokjes, kruiden en 800 ml water met bouillon toe.',
      'Laat 10 min koken, voeg dan pasta en gespoelde bonen toe en kook 10 min verder.',
      'Serveer met parmezaan.'
    ],
    tip: 'Maak dubbel — morgen nog lekkerder.'
  },
  {
    id: 'l-wrap-hummus', naam: 'Wrap met hummus & rauwkost', em: '🌯',
    maal: ['lunch'], tijd: 10, kcal: 420, tags: ['vega'],
    ing: [['volkoren wraps', 2], ['hummus', 100], ['wortelen', 1], ['komkommer', 0.5], ['paprika', 0.5], ['rucola', 30]],
    stappen: [
      'Besmeer de wraps royaal met hummus.',
      'Snijd wortel, komkommer en paprika in dunne reepjes.',
      'Beleg met rauwkost en rucola, rol strak op en snijd doormidden.'
    ]
  },
  {
    id: 'l-wrap-kip', naam: 'Wrap met gegrilde kip & yoghurtsaus', em: '🌮',
    maal: ['lunch'], tijd: 20, kcal: 480, tags: ['kip'],
    ing: [['volkoren wraps', 2], ['kipfilet', 200], ['paprikapoeder', 1], ['gemengde sla', 50], ['volle Griekse yoghurt', 50], ['citroen', 0.25, 'sap'], ['olijfolie', 0.5]],
    stappen: [
      'Kruid de kipreepjes met paprikapoeder en gril ze in wat olie gaar.',
      'Roer een sausje van yoghurt, citroensap, peper en zout.',
      'Verwarm de wraps, beleg met sla, kip en saus, en rol op.'
    ]
  },
  {
    id: 'l-gevulde-zoete-aardappel', naam: 'Gevulde zoete aardappel met kikkererwten', em: '🍠',
    maal: ['lunch'], tijd: 45, kcal: 480, tags: ['vega'],
    ing: [['zoete aardappel', 500], ['kikkererwten', 1], ['verse spinazie', 100], ['feta', 60], ['volle Griekse yoghurt', 50], ['paprikapoeder', 1], ['olijfolie', 1]],
    stappen: [
      'Oven op 200 °C. Rooster 2 hele zoete aardappelen 35–40 min tot ze zacht zijn.',
      'Bak de gespoelde kikkererwten krokant met paprikapoeder in de olie; laat de spinazie kort meeslinken.',
      'Snijd de aardappelen open, vul met het mengsel.',
      'Werk af met feta en een lepel yoghurt.'
    ],
    tip: 'Weekendlunch — of zet de aardappelen in de oven terwijl je thuiswerkt.'
  },
  {
    id: 'l-couscous-salade', naam: 'Couscoussalade met rozijnen & amandel', em: '🥗',
    maal: ['lunch'], tijd: 15, kcal: 480, tags: ['vega'],
    ing: [['volkoren couscous', 120], ['kikkererwten', 0.5], ['komkommer', 0.5], ['verse munt', 0.25], ['rozijnen', 30], ['amandelen', 20], ['citroen', 0.5, 'sap'], ['komijnpoeder', 0.5], ['olijfolie', 1]],
    stappen: [
      'Giet kokend water op de couscous en laat 5 min afgedekt wellen.',
      'Roer los met olijfolie, citroensap en komijn.',
      'Meng met komkommerblokjes, gespoelde kikkererwten, rozijnen en munt.',
      'Top met geroosterde amandelen.'
    ]
  },
  {
    id: 'l-eiersalade-toast', naam: 'Toast met eiersalade (yoghurt i.p.v. mayo)', em: '🥪',
    maal: ['lunch'], tijd: 15, kcal: 380, tags: ['vega'],
    ing: [['eieren', 4], ['volle Griekse yoghurt', 50], ['mosterd', 1], ['bosui', 1], ['volkorenbrood', 4], ['peper & zout', 1]],
    stappen: [
      'Kook de eieren in 8 min hard; laat schrikken en pel.',
      'Prak met yoghurt, mosterd, fijngesneden bosui, peper en zout.',
      'Serveer op geroosterd volkorenbrood.'
    ]
  },
  {
    id: 'l-witloof', naam: 'Witloofsalade met appel, ei & walnoot', em: '🥬',
    maal: ['lunch'], tijd: 15, kcal: 380, tags: ['vega'],
    ing: [['witloof', 2], ['appel', 1], ['eieren', 2], ['walnoten', 25], ['volle Griekse yoghurt', 50], ['mosterd', 1], ['citroen', 0.25, 'sap'], ['peper & zout', 1]],
    stappen: [
      'Kook de eieren in 8 min hard.',
      'Snijd witloof in reepjes en appel in dunne partjes.',
      'Roer een dressing van yoghurt, mosterd en citroensap.',
      'Meng alles en top met walnoten en partjes ei.'
    ]
  },
  {
    id: 'l-toast-zalm', naam: 'Toast met gerookte zalm & avocado', em: '🥯',
    maal: ['lunch'], tijd: 10, kcal: 420, tags: ['vis'],
    ing: [['volkorenbrood', 4], ['gerookte zalm', 100], ['avocado', 1], ['citroen', 0.25, 'sap'], ['rucola', 30], ['peper & zout', 1]],
    stappen: [
      'Rooster het brood.',
      'Prak de avocado met citroensap, peper en zout en besmeer de toast.',
      'Beleg met rucola en gerookte zalm; werk af met peper.'
    ],
    tip: 'Gerookte zalm is bewerkt — hou het op max 1× per week (zie de gids).'
  },
  {
    id: 'l-erwtensoep', naam: 'Groene erwtensoep met munt', em: '🫛',
    maal: ['lunch'], tijd: 20, kcal: 300, tags: ['vega'],
    ing: [['erwten (diepvries)', 450], ['ui', 1], ['look', 1], ['groentebouillonblokjes', 1], ['verse munt', 0.25], ['volle Griekse yoghurt', 50], ['olijfolie', 1]],
    stappen: [
      'Fruit ui en look in de olie.',
      'Voeg de erwten en 600 ml water met het bouillonblokje toe; kook 8 min.',
      'Mix glad met de blaadjes munt.',
      'Serveer met een lepel yoghurt.'
    ]
  },
  {
    id: 'l-pastasalade', naam: 'Pastasalade met zongedroogde tomaat & mozzarella', em: '🍅',
    maal: ['lunch'], tijd: 20, kcal: 470, tags: ['vega'],
    ing: [['volkoren pasta', 140], ['zongedroogde tomaten', 60], ['mozzarella', 1], ['rucola', 40], ['pompoenpitten', 15], ['balsamico', 1], ['olijfolie', 1]],
    stappen: [
      'Kook de pasta beetgaar, spoel koud en laat uitlekken.',
      'Snijd de zongedroogde tomaten in reepjes en scheur de mozzarella.',
      'Meng alles met rucola, balsamico en olijfolie.',
      'Top met pompoenpitten.'
    ],
    tip: 'Ideaal om mee te nemen naar het werk.'
  },
  {
    id: 'restjes', naam: 'Restjes van gisteren', em: '♻️',
    maal: ['lunch', 'diner'], tijd: 5, kcal: null, tags: ['rest'],
    ing: [],
    stappen: [
      'Warm de restjes van gisteren op — klaar in 5 minuten.',
      'Slimme gewoonte: kook bij het avondeten bewust 1–2 porties extra, dan is je cleane lunch al gemaakt.'
    ]
  },

  /* ================= DINER ================= */
  {
    id: 'd-zalm-oven', naam: 'Zalm uit de oven met broccoli & zoete aardappel', em: '🐟',
    maal: ['diner'], tijd: 35, kcal: 550, tags: ['vis'],
    ing: [['zalmfilet', 250], ['broccoli', 1], ['zoete aardappel', 400], ['citroen', 0.5], ['gedroogde tijm', 1], ['olijfolie', 1.5], ['peper & zout', 1]],
    stappen: [
      'Oven op 200 °C. Meng zoete-aardappelblokjes met 1 el olie en tijm; rooster 25 min.',
      'Voeg na 10 min de broccoliroosjes toe aan de plaat.',
      'Leg de laatste 12 min de zalm erbij met citroenschijfjes, peper en zout.',
      'Serveer alles van één plaat.'
    ],
    tip: 'Eén ovenplaat, bijna geen afwas.'
  },
  {
    id: 'd-kabeljauw-prei', naam: 'Kabeljauw met preistoemp', em: '🐟',
    maal: ['diner'], tijd: 35, kcal: 480, tags: ['vis'],
    ing: [['kabeljauwfilet', 300], ['prei', 2], ['aardappelen', 500], ['melk', 50], ['boter', 10], ['nootmuskaat', 1], ['citroen', 0.5], ['olijfolie', 1]],
    stappen: [
      'Kook de aardappelen; stoof de prei in ringen zacht in de boter.',
      'Stamp aardappelen en prei met de melk tot stoemp; kruid met nootmuskaat.',
      'Bak de kabeljauw 3–4 min per kant in de olie.',
      'Serveer met een kneep citroen.'
    ]
  },
  {
    id: 'd-vispapillot', naam: 'Vis in papillot met courgette & tomaat', em: '🐠',
    maal: ['diner'], tijd: 30, kcal: 460, tags: ['vis'],
    ing: [['kabeljauwfilet', 300], ['courgette', 1], ['tomaten', 2], ['citroen', 0.5], ['gedroogde tijm', 1], ['zilvervliesrijst', 120], ['olijfolie', 1]],
    stappen: [
      'Oven op 200 °C. Kook de rijst.',
      'Leg per persoon vis op bakpapier met courgetteplakjes, tomaat, citroen, tijm en olie.',
      'Vouw dicht en gaar 18 min in de oven.',
      'Serveer de pakketjes op de rijst — openmaken aan tafel.'
    ]
  },
  {
    id: 'd-gamba-wok', naam: 'Gambawok met paksoi', em: '🦐',
    maal: ['diner'], tijd: 25, kcal: 500, tags: ['vis'],
    ing: [["gamba's (diepvries)", 250], ['paksoi', 1], ['paprika', 1], ['look', 2], ['gember', 2], ['sojasaus (natriumarm)', 2], ['zilvervliesrijst', 140], ['limoen', 0.5], ['olijfolie', 1]],
    stappen: [
      'Kook de rijst. Ontdooi de gamba’s en dep droog.',
      'Wok look, gember en paprika 2 min op hoog vuur.',
      'Voeg gamba’s toe, na 2 min de paksoi en de sojasaus; wok tot de paksoi net geslonken is.',
      'Serveer op de rijst met limoen.'
    ]
  },
  {
    id: 'd-zalm-bowl', naam: 'Zalm-quinoabowl met edamame', em: '🍣',
    maal: ['diner'], tijd: 25, kcal: 600, tags: ['vis'],
    ing: [['zalmfilet', 250], ['quinoa', 120], ['edamame (diepvries)', 100], ['komkommer', 0.5], ['avocado', 1], ['sojasaus (natriumarm)', 1], ['pompoenpitten', 10], ['limoen', 0.5]],
    stappen: [
      'Kook de quinoa; kook de edamame de laatste 3 min mee.',
      'Bak of gril de zalm en verdeel in stukken.',
      'Bouw 2 bowls met quinoa, komkommer, avocado, edamame en zalm.',
      'Besprenkel met sojasaus en limoen; top met pompoenpitten.'
    ]
  },
  {
    id: 'd-pasta-tonijn', naam: 'Volkorenpasta met tonijn, kerstomaat & rucola', em: '🍝',
    maal: ['diner'], tijd: 20, kcal: 520, tags: ['vis'],
    ing: [['volkoren pasta', 160], ['tonijn op water', 2], ['kerstomaatjes', 250], ['rucola', 40], ['look', 2], ['chilivlokken', 0.5], ['citroen', 0.5], ['olijfolie', 1.5]],
    stappen: [
      'Kook de pasta beetgaar.',
      'Fruit look en chilivlokken kort in de olie; voeg halve tomaatjes toe en laat 5 min zacht worden.',
      'Roer de uitgelekte tonijn en de pasta erdoor met een lepel kookvocht.',
      'Van het vuur: rucola en citroensap erdoor.'
    ]
  },
  {
    id: 'd-kip-pompoen', naam: 'Kip uit de oven met pompoen & rode ui', em: '🍗',
    maal: ['diner'], tijd: 40, kcal: 520, tags: ['kip'],
    ing: [['kipfilet', 300], ['butternutpompoen', 500], ['rode ui', 1], ['gedroogde tijm', 1], ['paprikapoeder', 1], ['olijfolie', 1.5], ['peper & zout', 1]],
    stappen: [
      'Oven op 200 °C. Meng pompoenblokjes en ui in partjes met 1 el olie en tijm; rooster 20 min.',
      'Kruid de kip met paprikapoeder, peper en zout.',
      'Leg de kip op de plaat en rooster nog 18–20 min tot alles gaar is.'
    ]
  },
  {
    id: 'd-fajitabowl', naam: 'Fajitabowl met kip', em: '🌮',
    maal: ['diner'], tijd: 30, kcal: 580, tags: ['kip'],
    ing: [['kipfilet', 300], ['paprika', 2], ['ui', 1], ['komijnpoeder', 1], ['paprikapoeder', 2], ['zilvervliesrijst', 140], ['avocado', 1], ['limoen', 0.5], ['volle Griekse yoghurt', 50], ['olijfolie', 1]],
    stappen: [
      'Kook de rijst. Kruid kipreepjes met komijn en paprikapoeder.',
      'Bak de kip in de olie; voeg ui- en paprikareepjes toe en bak 6 min mee.',
      'Bouw bowls met rijst, kipmengsel, avocado en een lepel yoghurt.',
      'Kneep limoen erover.'
    ]
  },
  {
    id: 'd-kipcurry', naam: 'Milde kipcurry met boontjes', em: '🍛',
    maal: ['diner'], tijd: 30, kcal: 620, tags: ['kip'],
    ing: [['kipfilet', 300], ['currypoeder', 2], ['kurkuma', 0.5], ['kokosmelk', 1], ['ui', 1], ['look', 2], ['gember', 2], ['groene boontjes', 200], ['zilvervliesrijst', 140], ['olijfolie', 1]],
    stappen: [
      'Kook de rijst. Fruit ui, look en gember in de olie.',
      'Bak de kipblokjes mee met curry en kurkuma.',
      'Voeg kokosmelk en boontjes toe; laat 12 min zachtjes pruttelen.',
      'Serveer op de rijst.'
    ]
  },
  {
    id: 'd-gehaktballetjes', naam: 'Gehaktballetjes in tomatensaus met volkorenpasta', em: '🍅',
    maal: ['diner'], tijd: 35, kcal: 600, tags: ['rund'],
    ing: [['rundergehakt', 300], ['eieren', 1], ['havermout', 20, 'als paneermeel'], ['ui', 1], ['look', 2], ['tomatenblokjes', 1], ['tomatenpuree', 1], ['italiaanse kruiden', 1], ['volkoren pasta', 160], ['verse basilicum', 0.5], ['olijfolie', 1]],
    stappen: [
      'Kneed gehakt met ei, havermout, peper en zout; rol balletjes.',
      'Bak de balletjes rondom bruin in de olie en haal uit de pan.',
      'Fruit ui en look, voeg puree, tomatenblokjes en kruiden toe; laat de balletjes 15 min meestoven.',
      'Kook intussen de pasta en serveer met basilicum.'
    ]
  },
  {
    id: 'd-biefstuk-friet', naam: 'Biefstuk met zoete-aardappelfriet & boontjes', em: '🥩',
    maal: ['diner'], tijd: 35, kcal: 560, tags: ['rund'],
    ing: [['biefstuk', 300], ['zoete aardappel', 500], ['paprikapoeder', 1], ['groene boontjes', 300], ['boter', 10], ['olijfolie', 1], ['peper & zout', 1]],
    stappen: [
      'Oven op 210 °C. Snijd frietjes van de zoete aardappel, meng met olie en paprikapoeder; bak 25–30 min, halverwege keren.',
      'Kook de boontjes beetgaar.',
      'Bak de biefstuk in de boter naar wens; laat 3 min rusten onder folie.',
      'Serveer met peper en zout.'
    ]
  },
  {
    id: 'd-chili', naam: 'Chili con carne (clean versie)', em: '🌶️',
    maal: ['diner'], tijd: 40, kcal: 620, tags: ['rund'],
    ing: [['rundergehakt', 300], ['kidneybonen', 1], ['maïs', 1], ['tomatenblokjes', 1], ['ui', 1], ['look', 2], ['paprika', 1], ['komijnpoeder', 2], ['paprikapoeder', 1], ['chilivlokken', 0.5], ['zilvervliesrijst', 140], ['olijfolie', 1]],
    stappen: [
      'Fruit ui, look en paprika; rul het gehakt mee.',
      'Voeg komijn, paprikapoeder en chilivlokken toe, dan tomatenblokjes, gespoelde bonen en maïs.',
      'Laat 20 min zachtjes pruttelen; kook intussen de rijst.',
      'Proef en kruid bij.'
    ],
    tip: 'Maak dubbel: morgen restjeslunch, of vries een portie in.'
  },
  {
    id: 'd-varkenshaas', naam: 'Varkenshaas met appeltjes & aardappelen', em: '🍖',
    maal: ['diner'], tijd: 35, kcal: 520, tags: ['varken'],
    ing: [['varkenshaas', 300], ['appel', 1], ['aardappelen', 500], ['veldsla', 75], ['gedroogde tijm', 1], ['mosterd', 1], ['boter', 10], ['olijfolie', 1]],
    stappen: [
      'Kook de aardappelen in partjes.',
      'Bak de varkenshaas rondom bruin in olie; laat op laag vuur 10 min garen met tijm en haal uit de pan.',
      'Stoof appelpartjes 5 min in de boter; roer de mosterd door het braadvocht.',
      'Snijd het vlees en serveer met aardappelen, appel en veldsla.'
    ]
  },
  {
    id: 'd-wok-rund', naam: 'Rundswok met broccoli & cashew', em: '🥢',
    maal: ['diner'], tijd: 25, kcal: 560, tags: ['rund'],
    ing: [['biefstuk', 300, 'in reepjes'], ['broccoli', 1], ['sojasaus (natriumarm)', 2], ['look', 2], ['gember', 2], ['cashewnoten', 30], ['zilvervliesrijst', 140], ['olijfolie', 1]],
    stappen: [
      'Kook de rijst. Blancheer de broccoliroosjes 2 min.',
      'Schroei de reepjes rund op hoog vuur kort dicht en haal uit de wok.',
      'Wok look, gember en broccoli 3 min; voeg vlees en sojasaus toe.',
      'Serveer op rijst met cashewnoten.'
    ]
  },
  {
    id: 'd-dal', naam: 'Linzendal met spinazie', em: '🥘',
    maal: ['diner'], tijd: 30, kcal: 520, tags: ['vega'],
    ing: [['rode linzen (droog)', 150], ['kokosmelk', 0.5], ['tomatenblokjes', 1], ['ui', 1], ['look', 2], ['gember', 2], ['kurkuma', 1], ['currypoeder', 1], ['verse spinazie', 100], ['zilvervliesrijst', 140], ['verse koriander', 0.25], ['olijfolie', 1]],
    stappen: [
      'Fruit ui, look en gember; roer kurkuma en curry kort mee.',
      'Voeg linzen, tomatenblokjes en 300 ml water toe; kook 15 min.',
      'Roer kokosmelk en spinazie erdoor tot de spinazie geslonken is.',
      'Serveer op rijst met koriander.'
    ]
  },
  {
    id: 'd-kikkererwtencurry', naam: 'Kikkererwtencurry met spinazie', em: '🍛',
    maal: ['diner'], tijd: 30, kcal: 540, tags: ['vega'],
    ing: [['kikkererwten', 1], ['kokosmelk', 0.5], ['tomatenblokjes', 1], ['ui', 1], ['look', 2], ['currypoeder', 2], ['verse spinazie', 100], ['zilvervliesrijst', 140], ['olijfolie', 1]],
    stappen: [
      'Fruit ui en look; roer de curry kort mee.',
      'Voeg tomatenblokjes, kokosmelk en gespoelde kikkererwten toe; pruttel 15 min.',
      'Roer de spinazie erdoor tot geslonken.',
      'Serveer op de rijst.'
    ]
  },
  {
    id: 'd-gevulde-paprika', naam: 'Gevulde paprika met quinoa & zwarte bonen', em: '🫑',
    maal: ['diner'], tijd: 45, kcal: 480, tags: ['vega'],
    ing: [['paprika', 2], ['quinoa', 100], ['zwarte bonen', 1], ['champignons', 150], ['komijnpoeder', 1], ['parmezaan', 30], ['olijfolie', 1]],
    stappen: [
      'Oven op 200 °C. Kook de quinoa.',
      'Bak champignons met komijn; meng met quinoa en gespoelde bonen.',
      'Vul de gehalveerde paprika’s, bestrooi met parmezaan.',
      'Bak 25 min in de oven.'
    ]
  },
  {
    id: 'd-courgette-lasagne', naam: 'Courgettelasagne met gehakt', em: '🥒',
    maal: ['diner'], tijd: 50, kcal: 550, tags: ['rund'],
    ing: [['courgette', 2], ['rundergehakt', 300], ['tomatenblokjes', 1], ['tomatenpuree', 1], ['ui', 1], ['look', 2], ['italiaanse kruiden', 1], ['mozzarella', 1], ['parmezaan', 20], ['olijfolie', 1]],
    stappen: [
      'Oven op 200 °C. Rul het gehakt met ui en look; voeg puree, tomatenblokjes en kruiden toe en laat 10 min inkoken.',
      'Snijd de courgettes in lange linten (mandoline of dunschiller).',
      'Maak laagjes van saus en courgette in een ovenschaal; eindig met mozzarella en parmezaan.',
      'Bak 25 min tot goudbruin.'
    ]
  },
  {
    id: 'd-frittata', naam: 'Frittata met champignon & spinazie', em: '🍳',
    maal: ['diner'], tijd: 30, kcal: 420, tags: ['vega'],
    ing: [['eieren', 6], ['champignons', 250], ['verse spinazie', 100], ['parmezaan', 30], ['ui', 0.5], ['gemengde sla', 50], ['olijfolie', 1]],
    stappen: [
      'Bak champignons en ui goudbruin; laat de spinazie meeslinken.',
      'Klop de eieren met parmezaan, peper en zout en giet in de pan.',
      'Laat op laag vuur 10 min stollen (deksel erop), of zet onder de grill.',
      'Serveer met een groene salade.'
    ]
  },
  {
    id: 'd-pasta-pomodoro', naam: 'Volkorenpasta met geroosterde kerstomaat & witte bonen', em: '🍝',
    maal: ['diner'], tijd: 25, kcal: 550, tags: ['vega'],
    ing: [['volkoren pasta', 160], ['kerstomaatjes', 500], ['witte bonen', 1], ['look', 2], ['verse basilicum', 0.5], ['parmezaan', 30], ['chilivlokken', 0.25], ['olijfolie', 2]],
    stappen: [
      'Oven op 220 °C. Rooster de tomaatjes met look en olie 15 min tot ze openbarsten.',
      'Kook de pasta; verwarm de gespoelde bonen even mee.',
      'Meng pasta en bonen met de tomaten en al hun vocht.',
      'Werk af met basilicum, parmezaan en chilivlokken.'
    ]
  },
  {
    id: 'd-ratatouille', naam: 'Ratatouille met witte bonen & couscous', em: '🍆',
    maal: ['diner'], tijd: 40, kcal: 480, tags: ['vega'],
    ing: [['aubergine', 1], ['courgette', 1], ['paprika', 1], ['tomatenblokjes', 1], ['ui', 1], ['look', 2], ['gedroogde tijm', 1], ['witte bonen', 1], ['volkoren couscous', 120], ['olijfolie', 2]],
    stappen: [
      'Bak aubergine-, courgette- en paprikablokjes in porties goudbruin.',
      'Fruit ui en look, voeg tomatenblokjes en tijm toe en laat alles samen 15 min stoven.',
      'Roer de gespoelde bonen er de laatste 5 min door.',
      'Wel de couscous en serveer eronder.'
    ]
  },
  {
    id: 'd-falafelbowl', naam: 'Falafelbowl uit de oven', em: '🧆',
    maal: ['diner'], tijd: 40, kcal: 520, tags: ['vega'],
    ing: [['kikkererwten', 1], ['verse koriander', 0.25], ['look', 1], ['komijnpoeder', 1], ['havermout', 30], ['volkoren couscous', 120], ['komkommer', 0.5], ['tomaten', 2], ['volle Griekse yoghurt', 100], ['citroen', 0.5], ['olijfolie', 1.5]],
    stappen: [
      'Oven op 200 °C. Mix kikkererwten, koriander, look, komijn en havermout grof; rol balletjes.',
      'Bak de falafel 20 min in de oven met wat olie, halverwege keren.',
      'Wel de couscous; snijd komkommer en tomaat.',
      'Serveer met yoghurt-citroensaus.'
    ]
  },
  {
    id: 'd-tofu-wok', naam: 'Tofuwok met boontjes & cashew', em: '🌱',
    maal: ['diner'], tijd: 25, kcal: 500, tags: ['vega'],
    ing: [['tofu natuur', 250], ['groene boontjes', 200], ['paprika', 1], ['sojasaus (natriumarm)', 2], ['look', 2], ['gember', 2], ['cashewnoten', 30], ['zilvervliesrijst', 140], ['olijfolie', 1.5]],
    stappen: [
      'Kook de rijst. Dep de tofu droog en snijd in blokjes.',
      'Bak de tofu krokant in 1 el olie en haal uit de wok.',
      'Wok look, gember, boontjes en paprika 5 min; voeg tofu en sojasaus toe.',
      'Serveer op rijst met cashewnoten.'
    ]
  },
  {
    id: 'd-risotto', naam: 'Paddenstoelenrisotto van zilvervliesrijst', em: '🍄',
    maal: ['diner'], tijd: 45, kcal: 560, tags: ['vega'],
    ing: [['champignons', 300], ['zilvervliesrijst', 160], ['ui', 1], ['look', 2], ['groentebouillonblokjes', 2], ['parmezaan', 40], ['gedroogde tijm', 1], ['boter', 10], ['olijfolie', 1]],
    stappen: [
      'Bak de champignons goudbruin in de boter en zet apart.',
      'Fruit ui en look in de olie; voeg de rijst toe en schep om.',
      'Voeg beetje bij beetje 700 ml hete bouillon toe en roer tot de rijst gaar is (± 35 min).',
      'Roer champignons, tijm en parmezaan erdoor.'
    ],
    tip: 'Weekendgerecht: vraagt wat roertijd, maar het loont.'
  },
  {
    id: 'd-stoofpotje', naam: 'Runderstoofpotje met wortel & champignons', em: '🍲',
    maal: ['diner'], tijd: 150, kcal: 600, tags: ['rund'],
    ing: [['runderstoofvlees', 400], ['wortelen', 3], ['ui', 2], ['champignons', 250], ['tomatenpuree', 2], ['laurierblaadjes', 2], ['gedroogde tijm', 1], ['groentebouillonblokjes', 1], ['mosterd', 1], ['aardappelen', 600], ['olijfolie', 1.5]],
    stappen: [
      'Schroei het vlees rondom bruin in de olie; zet apart.',
      'Fruit ui, voeg puree toe en blus met 500 ml bouillon; roer de mosterd erdoor.',
      'Vlees, laurier en tijm erbij; laat 2 u zachtjes sudderen (deksel schuin).',
      'Voeg het laatste halfuur wortel en champignons toe; kook de aardappelen.',
    ],
    tip: 'Zondagsgerecht zonder bier of suiker — bouillon en mosterd doen het werk. Maak dubbel en vries in.'
  },
  {
    id: 'd-kipspiesjes', naam: 'Kipspiesjes met Griekse salade & couscous', em: '🍢',
    maal: ['diner'], tijd: 30, kcal: 560, tags: ['kip'],
    ing: [['kipfilet', 300], ['volle Griekse yoghurt', 50, 'marinade'], ['citroen', 0.5], ['gedroogde oregano', 1], ['paprika', 1], ['rode ui', 1], ['tomaten', 2], ['komkommer', 0.5], ['feta', 60], ['olijven', 40], ['volkoren couscous', 100], ['olijfolie', 1]],
    stappen: [
      'Marineer kipblokjes 15 min in yoghurt, citroensap en oregano.',
      'Rijg aan spiesjes met paprika en rode ui; gril of bak ± 12 min.',
      'Maak een salade van tomaat, komkommer, feta en olijven.',
      'Wel de couscous en serveer alles samen.'
    ],
    tip: 'Ook top op de BBQ.'
  },

  {
    id: 'd-bloemkool-tahin', naam: 'Geroosterde bloemkool met kikkererwten & tahin', em: '🥦',
    maal: ['diner'], tijd: 40, kcal: 520, tags: ['vega'],
    ing: [['bloemkool', 1], ['kikkererwten', 1], ['tahin', 30], ['citroen', 0.5, 'sap'], ['komijnpoeder', 1], ['paprikapoeder', 1], ['volkoren couscous', 120], ['verse peterselie', 0.25], ['olijfolie', 1.5]],
    stappen: [
      'Oven op 220 °C. Meng bloemkoolroosjes en gespoelde kikkererwten met olie, komijn en paprikapoeder.',
      'Rooster 25–30 min tot de randjes bruin zijn.',
      'Roer een dressing van tahin, citroensap en 2 el water.',
      'Wel de couscous; serveer met de dressing en peterselie.'
    ]
  },

  /* ================= SNACKS ================= */
  {
    id: 's-appel-pindakaas', naam: 'Appel met pindakaas', em: '🍎',
    maal: ['snack'], tijd: 5, kcal: 200, tags: ['vega'],
    ing: [['appel', 2], ['pindakaas 100%', 30]],
    stappen: ['Snijd de appels in partjes en dip in de pindakaas.']
  },
  {
    id: 's-noten', naam: 'Handje ongezouten noten', em: '🥜',
    maal: ['snack'], tijd: 1, kcal: 180, tags: ['vega'],
    ing: [['gemengde ongezouten noten', 60]],
    stappen: ['Portioneer ± 30 g per persoon (een klein handje) — niet uit de zak eten.']
  },
  {
    id: 's-groentesticks', naam: 'Groentesticks met hummus', em: '🥕',
    maal: ['snack'], tijd: 10, kcal: 180, tags: ['vega'],
    ing: [['wortelen', 2], ['komkommer', 0.5], ['hummus', 100]],
    stappen: ['Snijd wortel en komkommer in sticks.', 'Dip in de hummus. Maak sticks voor 2 dagen tegelijk.']
  },
  {
    id: 's-eitjes', naam: 'Gekookte eitjes met peper', em: '🥚',
    maal: ['snack'], tijd: 12, kcal: 160, tags: ['vega'],
    ing: [['eieren', 2], ['peper & zout', 1]],
    stappen: ['Kook de eieren 8 min, laat schrikken en pel.', 'Bestrooi met peper en een klein beetje zout.']
  },
  {
    id: 's-energieballetjes', naam: 'Energieballetjes met dadel & cacao', em: '🍫',
    maal: ['snack'], tijd: 15, kcal: 220, tags: ['vega'],
    ing: [['dadels (ontpit)', 8], ['havermout', 60], ['pure cacaopoeder', 1], ['pindakaas 100%', 30], ['kokosrasp', 10]],
    stappen: [
      'Mix dadels, havermout, cacao en pindakaas tot een plakkerig deeg (blender/hakmolen).',
      'Rol 8 balletjes en wentel door de kokosrasp.',
      'Bewaar in de koelkast — genoeg voor 2 dagen.'
    ]
  },
  {
    id: 's-bananenijs', naam: "Bananen-'nicecream'", em: '🍌',
    maal: ['snack'], tijd: 10, kcal: 150, tags: ['vega'],
    ing: [['banaan', 2, 'in plakjes ingevroren'], ['pindakaas 100%', 15], ['kaneel', 0.25]],
    stappen: [
      'Vries de bananen in plakjes minstens 3 u in.',
      'Mix met pindakaas en kaneel tot romig zacht ijs.',
      'Meteen serveren.'
    ]
  },
  {
    id: 's-edamame', naam: 'Edamame met zeezout', em: '🫛',
    maal: ['snack'], tijd: 8, kcal: 140, tags: ['vega'],
    ing: [['edamame (diepvries)', 200], ['peper & zout', 1]],
    stappen: ['Kook de edamame 5 min, giet af.', 'Bestrooi met wat zout en peuzel uit de peul.']
  },
  {
    id: 's-olijven-feta', naam: 'Olijven & blokjes feta', em: '🫒',
    maal: ['snack'], tijd: 2, kcal: 190, tags: ['vega'],
    ing: [['olijven', 60], ['feta', 40]],
    stappen: ['Doe olijven en fetablokjes in een schaaltje — clean apero.']
  },
  {
    id: 's-rijstwafel-avocado', naam: 'Rijstwafels met avocado', em: '🥑',
    maal: ['snack'], tijd: 5, kcal: 180, tags: ['vega'],
    ing: [['volkoren rijstwafels', 4], ['avocado', 1], ['citroen', 0.25, 'sap'], ['chilivlokken', 0.25]],
    stappen: ['Prak de avocado met citroensap.', 'Besmeer de rijstwafels en werk af met chilivlokken.']
  },
  {
    id: 's-kwark-fruit', naam: 'Kwark met rood fruit', em: '🍓',
    maal: ['snack'], tijd: 5, kcal: 150, tags: ['vega'],
    ing: [['magere kwark', 200], ['rood fruit (diepvries)', 100]],
    stappen: ['Laat het fruit kort ontdooien (30 sec magnetron).', 'Roer door de kwark.']
  },

  /* ================= SPORTUITBREIDING — ONTBIJT ================= */
  {
    id: 'o-sport-havermout', naam: 'Sporthavermout met banaan & pindakaas', em: '💪',
    maal: ['ontbijt'], tijd: 10, kcal: 650, tags: ['vega', 'sport'],
    ing: [['havermout', 100], ['melk', 500], ['banaan', 2], ['pindakaas 100%', 40], ['kaneel', 1], ['walnoten', 20]],
    stappen: [
      'Kook de havermout 5 min in de melk, af en toe roeren.',
      'Roer de pindakaas erdoor tot hij smelt.',
      'Top met plakjes banaan, walnoten en kaneel.'
    ],
    tip: 'Voor zware trainingsdagen — koolhydraten én eiwit in één kom.'
  },
  {
    id: 'o-powerbowl-kwark', naam: 'Powerbowl kwark met geroosterde haver', em: '🏋️',
    maal: ['ontbijt'], tijd: 10, kcal: 600, tags: ['vega', 'sport'],
    ing: [['magere kwark', 400], ['havermout', 60], ['gemengde ongezouten noten', 40], ['banaan', 1], ['blauwe bessen', 100], ['kaneel', 0.5]],
    stappen: [
      'Rooster de havermout 3–4 min goudbruin in een droge koekenpan.',
      'Verdeel de kwark over 2 kommen.',
      'Top met haver, noten, banaan, bessen en kaneel.'
    ]
  },
  {
    id: 'o-boerenomelet', naam: 'Boerenomelet met aardappel', em: '🍳',
    maal: ['ontbijt'], tijd: 25, kcal: 550, tags: ['vega', 'sport'],
    ing: [['eieren', 5], ['aardappelen', 250], ['ui', 0.5], ['paprika', 0.5], ['parmezaan', 30], ['olijfolie', 1.5], ['peper & zout', 1]],
    stappen: [
      'Bak aardappelblokjes 10 min in de olie tot ze gaar zijn.',
      'Voeg ui en paprika toe en bak 4 min mee.',
      'Giet de losgeklopte eieren erover en laat op laag vuur stollen.',
      'Bestrooi met parmezaan.'
    ]
  },
  {
    id: 'o-wentelteefjes', naam: 'Clean wentelteefjes met banaan', em: '🍞',
    maal: ['ontbijt'], tijd: 15, kcal: 520, tags: ['vega', 'sport'],
    ing: [['volkorenbrood', 4], ['eieren', 3], ['melk', 100], ['kaneel', 1], ['banaan', 1], ['boter', 10]],
    stappen: [
      'Klop eieren, melk en kaneel los in een diep bord.',
      'Wentel de sneden brood erdoor tot ze doorweekt zijn.',
      'Bak ze goudbruin in de boter, ± 2 min per kant.',
      'Serveer met plakjes banaan.'
    ]
  },
  {
    id: 'o-yoghurt-muesli', naam: 'Yoghurt met zelfgemaakte muesli', em: '🥣',
    maal: ['ontbijt'], tijd: 10, kcal: 500, tags: ['vega', 'sport'],
    ing: [['volle Griekse yoghurt', 300], ['havermout', 50], ['rozijnen', 30], ['amandelen', 25], ['appel', 1], ['kaneel', 0.5]],
    stappen: [
      'Rooster havermout en grof gehakte amandelen kort in een droge pan.',
      'Meng met rozijnen en kaneel — klaar is je muesli zonder suiker.',
      'Serveer op de yoghurt met geraspte appel.'
    ]
  },
  {
    id: 'o-toast-huttenkase', naam: 'Toast met hüttenkäse & tomaat', em: '🍅',
    maal: ['ontbijt'], tijd: 8, kcal: 380, tags: ['vega'],
    ing: [['volkorenbrood', 4], ['hüttenkäse', 200], ['tomaten', 1], ['bosui', 1], ['peper & zout', 1]],
    stappen: [
      'Rooster het brood.',
      'Besmeer met hüttenkäse.',
      'Beleg met plakjes tomaat en bosui; flink wat peper erover.'
    ]
  },
  {
    id: 'o-herstelsmoothie', naam: 'Herstelsmoothie banaan-kwark', em: '🥤',
    maal: ['ontbijt'], tijd: 5, kcal: 550, tags: ['vega', 'sport'],
    ing: [['banaan', 2], ['magere kwark', 250], ['melk', 200], ['havermout', 40], ['pindakaas 100%', 20], ['kaneel', 0.25]],
    stappen: [
      'Mix alles glad in de blender.',
      'Te dik? Scheutje melk erbij.'
    ],
    tip: 'Na een lange rit of training: koolhydraten + eiwit in één glas.'
  },
  {
    id: 'o-roerei-zalm', naam: 'Roerei met gerookte zalm', em: '🐟',
    maal: ['ontbijt'], tijd: 12, kcal: 480, tags: ['vis', 'sport'],
    ing: [['eieren', 4], ['gerookte zalm', 75], ['volkorenbrood', 4], ['bosui', 1], ['boter', 10], ['peper & zout', 1]],
    stappen: [
      'Roerbak de eieren zachtjes in de boter tot ze net gestold zijn.',
      'Schep op geroosterd brood.',
      'Beleg met reepjes gerookte zalm en bosui.'
    ]
  },

  /* ================= SPORTUITBREIDING — LUNCH ================= */
  {
    id: 'l-sportbowl-kip', naam: 'Meal-prep bowl kip, rijst & broccoli', em: '🍱',
    maal: ['lunch'], tijd: 30, kcal: 600, tags: ['kip', 'sport'],
    ing: [['kipfilet', 250], ['zilvervliesrijst', 140], ['broccoli', 1], ['sojasaus (natriumarm)', 1], ['paprikapoeder', 1], ['olijfolie', 1]],
    stappen: [
      'Kook de rijst; stoom of kook de broccoliroosjes beetgaar.',
      'Kruid de kip met paprikapoeder en bak gaar in de olie.',
      'Verdeel over 2 bakjes en besprenkel met sojasaus.'
    ],
    tip: 'De klassieker onder sporters — maak meteen porties voor 2 dagen.'
  },
  {
    id: 'l-toast-makreel', naam: 'Toast met gerookte makreel', em: '🐟',
    maal: ['lunch'], tijd: 8, kcal: 520, tags: ['vis', 'sport'],
    ing: [['gerookte makreel', 150], ['volkorenbrood', 4], ['citroen', 0.25, 'sap'], ['rucola', 30], ['volle Griekse yoghurt', 50], ['peper & zout', 1]],
    stappen: [
      'Rooster het brood en besmeer dun met yoghurt.',
      'Verdeel de uit elkaar getrokken makreel erover.',
      'Werk af met rucola, citroensap en peper.'
    ]
  },
  {
    id: 'l-tempeh-wrap', naam: 'Wrap met krokante tempeh', em: '🌯',
    maal: ['lunch'], tijd: 15, kcal: 520, tags: ['vega', 'sport'],
    ing: [['tempeh', 150], ['volkoren wraps', 2], ['hummus', 50], ['wortelen', 1], ['komkommer', 0.5], ['sojasaus (natriumarm)', 1], ['olijfolie', 1]],
    stappen: [
      'Bak plakjes tempeh krokant in de olie; blus met de sojasaus.',
      'Besmeer de wraps met hummus.',
      'Vul met tempeh en reepjes wortel en komkommer; rol op.'
    ]
  },
  {
    id: 'l-pastasalade-kip', naam: 'Pastasalade met kip & basilicum', em: '🍝',
    maal: ['lunch'], tijd: 20, kcal: 620, tags: ['kip', 'sport'],
    ing: [['volkoren pasta', 140], ['kipfilet', 200], ['kerstomaatjes', 150], ['verse basilicum', 0.5], ['pompoenpitten', 20], ['parmezaan', 20], ['olijfolie', 1.5]],
    stappen: [
      'Kook de pasta, spoel koud.',
      'Bak de kipreepjes gaar.',
      'Meng alles met halve tomaatjes, gescheurde basilicum en olijfolie.',
      'Top met pompoenpitten en parmezaan.'
    ]
  },
  {
    id: 'l-dubbele-eiwrap', naam: 'Dubbele eiwrap met avocado', em: '🥑',
    maal: ['lunch'], tijd: 15, kcal: 600, tags: ['vega', 'sport'],
    ing: [['volkoren wraps', 2], ['eieren', 4], ['avocado', 1], ['verse spinazie', 50], ['hüttenkäse', 100], ['chilivlokken', 0.25]],
    stappen: [
      'Roerbak de eieren.',
      'Besmeer de wraps met geprakte avocado.',
      'Beleg met spinazie, roerei en hüttenkäse; chilivlokken erover en oprollen.'
    ]
  },
  {
    id: 'l-linzenpasta-salade', naam: 'Linzenpasta-salade met feta', em: '🫘',
    maal: ['lunch'], tijd: 20, kcal: 560, tags: ['vega', 'sport'],
    ing: [['linzenpasta', 140], ['feta', 80], ['komkommer', 0.5], ['kerstomaatjes', 150], ['olijven', 40], ['gedroogde oregano', 1], ['olijfolie', 1.5]],
    stappen: [
      'Kook de linzenpasta volgens de verpakking en spoel koud.',
      'Meng met komkommer, halve tomaatjes en olijven.',
      'Verkruimel de feta erover; oregano en olijfolie als dressing.'
    ],
    tip: 'Linzenpasta = 1 ingrediënt en dubbel zoveel eiwit als gewone pasta.'
  },
  {
    id: 'l-quinoa-gerookte-zalm', naam: 'Quinoa met gerookte zalm & avocado', em: '🥗',
    maal: ['lunch'], tijd: 20, kcal: 560, tags: ['vis', 'sport'],
    ing: [['quinoa', 120], ['gerookte zalm', 100], ['avocado', 1], ['komkommer', 0.5], ['citroen', 0.5, 'sap'], ['bosui', 1]],
    stappen: [
      'Kook de quinoa en laat afkoelen.',
      'Meng met komkommerblokjes, bosui en citroensap.',
      'Schik avocado en gerookte zalm erop.'
    ]
  },
  {
    id: 'l-kippensoep-noedels', naam: 'Stevige kippensoep met noedels', em: '🍜',
    maal: ['lunch'], tijd: 30, kcal: 420, tags: ['kip'],
    ing: [['kipfilet', 200], ['volkoren noedels', 80], ['wortelen', 1], ['prei', 1], ['gember', 2], ['groentebouillonblokjes', 2], ['bosui', 1]],
    stappen: [
      'Breng 900 ml water met de bouillonblokjes en geraspte gember aan de kook.',
      'Laat de kip er in 12 min zachtjes in gaar worden; haal eruit en trek in stukjes.',
      'Kook wortel, prei en noedels 6 min in de bouillon.',
      'Kip terug erbij; serveer met bosui.'
    ]
  },
  {
    id: 'l-zoete-aardappelstamp', naam: 'Zoete-aardappelstamp met hüttenkäse', em: '🍠',
    maal: ['lunch'], tijd: 25, kcal: 480, tags: ['vega', 'sport'],
    ing: [['zoete aardappel', 500], ['hüttenkäse', 200], ['bosui', 2], ['pompoenpitten', 15], ['olijfolie', 1], ['nootmuskaat', 1]],
    stappen: [
      'Kook de zoete aardappel in 15 min gaar en stamp grof met de olie.',
      'Kruid met nootmuskaat en peper.',
      'Serveer met hüttenkäse, bosui en pompoenpitten erop.'
    ]
  },
  {
    id: 'l-pastasalade-tonijn', naam: 'Koude pastasalade met tonijn', em: '🐟',
    maal: ['lunch'], tijd: 20, kcal: 580, tags: ['vis', 'sport'],
    ing: [['volkoren pasta', 140], ['tonijn op water', 2], ['maïs', 1], ['rode ui', 0.5], ['volle Griekse yoghurt', 75], ['citroen', 0.25, 'sap'], ['verse peterselie', 0.25]],
    stappen: [
      'Kook de pasta, spoel koud.',
      'Roer een dressing van yoghurt, citroensap en peper.',
      'Meng met uitgelekte tonijn, maïs, rode ui en peterselie.'
    ]
  },

  /* ================= SPORTUITBREIDING — DINER ================= */
  {
    id: 'd-biefstuk-krieltjes', naam: 'XL biefstuk met krieltjes uit de oven', em: '🥩',
    maal: ['diner'], tijd: 40, kcal: 650, tags: ['rund', 'sport'],
    ing: [['biefstuk', 350], ['aardappelen', 600], ['gedroogde tijm', 1], ['veldsla', 75], ['mosterd', 1], ['boter', 10], ['olijfolie', 1.5]],
    stappen: [
      'Oven op 210 °C. Halveer de aardappelen, meng met olie en tijm; rooster 30 min.',
      'Bak de biefstuk in de boter naar wens; laat rusten onder folie.',
      'Roer de mosterd door het braadvocht als jus.',
      'Serveer met veldsla.'
    ]
  },
  {
    id: 'd-pasta-kip-ricotta', naam: 'Volkorenpasta met kip, spinazie & ricotta', em: '🍝',
    maal: ['diner'], tijd: 25, kcal: 700, tags: ['kip', 'sport'],
    ing: [['volkoren pasta', 180], ['kipfilet', 300], ['ricotta', 150], ['verse spinazie', 150], ['look', 2], ['citroen', 0.5], ['olijfolie', 1]],
    stappen: [
      'Kook de pasta; bewaar een kop kookvocht.',
      'Bak de kipreepjes met look in de olie.',
      'Laat de spinazie meeslinken; roer ricotta en een scheut kookvocht erdoor tot een romige saus.',
      'Meng met de pasta en rasp er citroenschil over.'
    ]
  },
  {
    id: 'd-zalm-noedelbowl', naam: 'Zalm-noedelbowl met paksoi', em: '🍜',
    maal: ['diner'], tijd: 25, kcal: 700, tags: ['vis', 'sport'],
    ing: [['zalmfilet', 300], ['volkoren noedels', 160], ['paksoi', 1], ['edamame (diepvries)', 100], ['gember', 2], ['look', 2], ['sojasaus (natriumarm)', 2], ['olijfolie', 1]],
    stappen: [
      'Kook de noedels; kook de edamame de laatste 3 min mee.',
      'Bak de zalm 3 min per kant en verdeel in stukken.',
      'Wok look, gember en paksoi 3 min; voeg noedels, edamame en sojasaus toe.',
      'Serveer met de zalm erop.'
    ]
  },
  {
    id: 'd-xl-burritobowl', naam: 'XL burritobowl met gehakt', em: '🌯',
    maal: ['diner'], tijd: 30, kcal: 750, tags: ['rund', 'sport'],
    ing: [['rundergehakt', 350], ['zilvervliesrijst', 160], ['zwarte bonen', 1], ['maïs', 1], ['avocado', 1], ['komijnpoeder', 2], ['paprikapoeder', 1], ['volle Griekse yoghurt', 75], ['limoen', 0.5], ['olijfolie', 1]],
    stappen: [
      'Kook de rijst. Rul het gehakt met komijn en paprikapoeder.',
      'Warm de gespoelde bonen en maïs mee.',
      'Bouw bowls met rijst, gehaktmengsel, avocado en een lepel yoghurt.',
      'Limoen erover uitknijpen.'
    ]
  },
  {
    id: 'd-kalkoen-paprika', naam: 'Kalkoenreepjes in paprika-yoghurtsaus', em: '🍗',
    maal: ['diner'], tijd: 30, kcal: 620, tags: ['kip', 'sport'],
    ing: [['kalkoenfilet', 300], ['paprika', 2], ['ui', 1], ['paprikapoeder', 2], ['volle Griekse yoghurt', 100], ['zilvervliesrijst', 160], ['olijfolie', 1]],
    stappen: [
      'Kook de rijst. Bak de kalkoenreepjes bruin in de olie.',
      'Voeg ui- en paprikareepjes toe en bak 6 min mee met het paprikapoeder.',
      'Vuur laag; roer de yoghurt erdoor tot een romige saus (niet meer laten koken).',
      'Serveer op de rijst.'
    ]
  },
  {
    id: 'd-varkenshaas-zoete-puree', naam: 'Varkenshaas met zoete-aardappelpuree', em: '🍖',
    maal: ['diner'], tijd: 35, kcal: 640, tags: ['varken', 'sport'],
    ing: [['varkenshaas', 350], ['zoete aardappel', 600], ['broccoli', 1], ['melk', 50], ['boter', 10], ['gedroogde tijm', 1], ['olijfolie', 1]],
    stappen: [
      'Kook de zoete aardappel gaar en pureer met melk en boter.',
      'Kook de broccoli beetgaar.',
      'Bak de varkenshaas rondom bruin met tijm; laat 10 min zachtjes garen en snijd in plakken.'
    ]
  },
  {
    id: 'd-linzenpasta-bolognese', naam: 'Linzenpasta bolognese', em: '🍝',
    maal: ['diner'], tijd: 30, kcal: 680, tags: ['rund', 'sport'],
    ing: [['linzenpasta', 160], ['rundergehakt', 250], ['tomatenblokjes', 1], ['tomatenpuree', 1], ['ui', 1], ['look', 2], ['wortelen', 1], ['italiaanse kruiden', 1], ['parmezaan', 20], ['olijfolie', 1]],
    stappen: [
      'Fruit ui, look en fijngesneden wortel; rul het gehakt mee.',
      'Voeg puree, tomatenblokjes en kruiden toe; laat 15 min pruttelen.',
      'Kook intussen de linzenpasta.',
      'Serveer met parmezaan.'
    ]
  },
  {
    id: 'd-tempeh-curry', naam: 'Tempehcurry met spinazie', em: '🍛',
    maal: ['diner'], tijd: 30, kcal: 620, tags: ['vega', 'sport'],
    ing: [['tempeh', 250], ['kokosmelk', 0.5], ['tomatenblokjes', 1], ['ui', 1], ['look', 2], ['currypoeder', 2], ['verse spinazie', 100], ['zilvervliesrijst', 160], ['olijfolie', 1]],
    stappen: [
      'Bak blokjes tempeh goudbruin in de olie en zet apart.',
      'Fruit ui en look; roer de curry kort mee.',
      'Voeg tomatenblokjes en kokosmelk toe; pruttel 10 min en roer tempeh en spinazie erdoor.',
      'Serveer op de rijst.'
    ]
  },
  {
    id: 'd-visstoofpotje', naam: 'Visstoofpotje met prei & aardappel', em: '🐟',
    maal: ['diner'], tijd: 35, kcal: 550, tags: ['vis'],
    ing: [['kabeljauwfilet', 350], ['aardappelen', 500], ['prei', 1], ['tomatenblokjes', 1], ['look', 2], ['laurierblaadjes', 1], ['verse peterselie', 0.25], ['olijfolie', 1.5]],
    stappen: [
      'Fruit look en preiringen in de olie.',
      'Voeg aardappelblokjes, tomatenblokjes, laurier en 200 ml water toe; kook 15 min.',
      'Leg de vis er in stukken op en laat 8 min zachtjes meegaren.',
      'Bestrooi met peterselie.'
    ]
  },
  {
    id: 'd-kip-xl-couscous', naam: 'XL gegrilde kip met couscous & geroosterde groenten', em: '🍢',
    maal: ['diner'], tijd: 35, kcal: 680, tags: ['kip', 'sport'],
    ing: [['kipfilet', 400], ['volkoren couscous', 140], ['courgette', 1], ['paprika', 1], ['rode ui', 1], ['citroen', 0.5], ['gedroogde oregano', 1], ['olijfolie', 2]],
    stappen: [
      'Oven op 220 °C. Rooster courgette, paprika en ui in partjes 20 min met 1 el olie.',
      'Gril de kip met oregano, peper en zout.',
      'Wel de couscous en roer de groenten erdoor.',
      'Serveer met citroen.'
    ]
  },
  {
    id: 'd-ovenschotel-kip-broccoli', naam: 'Ovenschotel kip, broccoli & ricotta', em: '🥘',
    maal: ['diner'], tijd: 45, kcal: 650, tags: ['kip', 'sport'],
    ing: [['kipfilet', 300], ['broccoli', 1], ['aardappelen', 500], ['ricotta', 100], ['parmezaan', 30], ['look', 2], ['nootmuskaat', 1], ['olijfolie', 1]],
    stappen: [
      'Oven op 200 °C. Kook aardappelschijfjes 8 min voor; blancheer de broccoli.',
      'Bak de kipblokjes kort aan met look.',
      'Meng alles in een ovenschaal met de ricotta en nootmuskaat.',
      'Bestrooi met parmezaan en bak 20 min.'
    ]
  },
  {
    id: 'd-pasta-sardines', naam: 'Pasta met sardines, citroen & peterselie', em: '🐟',
    maal: ['diner'], tijd: 20, kcal: 580, tags: ['vis', 'sport'],
    ing: [['volkoren pasta', 160], ['sardines (blik)', 2], ['look', 2], ['chilivlokken', 0.5], ['citroen', 0.5], ['verse peterselie', 0.5], ['olijfolie', 1]],
    stappen: [
      'Kook de pasta; bewaar wat kookvocht.',
      'Verwarm look en chilivlokken in de olie; voeg de sardines met hun olie toe en prak grof.',
      'Meng met de pasta en een scheut kookvocht.',
      'Werk af met citroensap en veel peterselie.'
    ],
    tip: 'Goedkoop, snel en boordevol omega-3.'
  },
  {
    id: 'd-shakshuka-xl', naam: 'Shakshuka XL met feta', em: '🍳',
    maal: ['diner'], tijd: 35, kcal: 560, tags: ['vega', 'sport'],
    ing: [['eieren', 6], ['tomatenblokjes', 2], ['feta', 100], ['paprika', 1], ['ui', 1], ['look', 2], ['komijnpoeder', 1], ['paprikapoeder', 1], ['volkorenbrood', 4], ['olijfolie', 1.5]],
    stappen: [
      'Fruit ui, look en paprika; voeg de kruiden en tomatenblokjes toe en laat 12 min inkoken.',
      'Maak 6 kuiltjes en breek er de eieren in; dek af en pocheer 7 min.',
      'Verkruimel de feta erover.',
      'Serveer met geroosterd brood om te dippen.'
    ]
  },
  {
    id: 'd-tofu-noedelwok', naam: 'Tofu-noedelwok XL', em: '🥢',
    maal: ['diner'], tijd: 25, kcal: 650, tags: ['vega', 'sport'],
    ing: [['tofu natuur', 300], ['volkoren noedels', 160], ['groene boontjes', 200], ['cashewnoten', 40], ['look', 2], ['gember', 2], ['sojasaus (natriumarm)', 2], ['olijfolie', 1.5]],
    stappen: [
      'Kook de noedels. Bak blokjes tofu krokant en zet apart.',
      'Wok look, gember en boontjes 5 min.',
      'Voeg noedels, tofu en sojasaus toe en wok alles heet.',
      'Top met cashewnoten.'
    ]
  },

  /* ================= SPORTUITBREIDING — SNACKS ================= */
  {
    id: 's-kwark-banaan-pb', naam: 'Kwark met banaan & pindakaas', em: '💪',
    maal: ['snack'], tijd: 5, kcal: 300, tags: ['vega', 'sport'],
    ing: [['magere kwark', 250], ['banaan', 1], ['pindakaas 100%', 20]],
    stappen: ['Roer de pindakaas los door de kwark.', 'Top met plakjes banaan.']
  },
  {
    id: 's-rijstwafels-tonijn', naam: 'Rijstwafels met tonijnsalade', em: '🐟',
    maal: ['snack'], tijd: 8, kcal: 250, tags: ['vis', 'sport'],
    ing: [['volkoren rijstwafels', 4], ['tonijn op water', 1], ['volle Griekse yoghurt', 30], ['bosui', 1]],
    stappen: ['Meng de uitgelekte tonijn met yoghurt en bosui.', 'Verdeel over de rijstwafels.']
  },
  {
    id: 's-dadels-walnoot', naam: 'Gevulde dadels met walnoot', em: '🌰',
    maal: ['snack'], tijd: 5, kcal: 280, tags: ['vega', 'sport'],
    ing: [['dadels (ontpit)', 6], ['walnoten', 30]],
    stappen: ['Druk in elke dadel een halve walnoot.', 'Natuurlijke energierepen — ideaal vlak voor het sporten.']
  },
  {
    id: 's-mini-pannenkoekjes', naam: 'Mini eiwitpannenkoekjes', em: '🥞',
    maal: ['snack'], tijd: 15, kcal: 300, tags: ['vega', 'sport'],
    ing: [['banaan', 1], ['eieren', 2], ['havermout', 40], ['kaneel', 0.25], ['boter', 5]],
    stappen: ['Mix banaan, eieren en havermout tot beslag.', 'Bak kleine pannenkoekjes in wat boter.', 'Ook koud lekker als tussendoortje onderweg.']
  },
  {
    id: 's-huttenkase-kiwi', naam: 'Hüttenkäse met kiwi', em: '🥝',
    maal: ['snack'], tijd: 3, kcal: 220, tags: ['vega', 'sport'],
    ing: [['hüttenkäse', 200], ['kiwi', 2]],
    stappen: ['Schep de hüttenkäse in 2 schaaltjes.', 'Top met plakjes kiwi.']
  },
  {
    id: 's-herstel-cacaoshake', naam: 'Herstel-cacaoshake', em: '🍫',
    maal: ['snack'], tijd: 5, kcal: 300, tags: ['vega', 'sport'],
    ing: [['melk', 400], ['pure cacaopoeder', 1], ['banaan', 1], ['dadels (ontpit)', 2]],
    stappen: ['Mix alles glad in de blender.', 'Clean chocolademelk — perfect na het sporten.']
  },
  {
    id: 's-abrikozen-amandelen', naam: 'Abrikozen & amandelen', em: '🧡',
    maal: ['snack'], tijd: 1, kcal: 300, tags: ['vega', 'sport'],
    ing: [['gedroogde abrikozen', 60], ['amandelen', 30]],
    stappen: ['Portioneer per persoon 30 g abrikozen en 15 g amandelen.', 'Snelle koolhydraten + gezond vet voor onderweg of op de fiets.']
  },
  {
    id: 's-boterham-pb-banaan', naam: 'Boterham pindakaas-banaan', em: '🍌',
    maal: ['snack'], tijd: 5, kcal: 380, tags: ['vega', 'sport'],
    ing: [['volkorenbrood', 2], ['pindakaas 100%', 30], ['banaan', 1]],
    stappen: ['Besmeer het brood met pindakaas.', 'Beleg met plakjes banaan — de klassieke wielrenboterham.']
  }
];

/* ============================================================
   Gids: regels, labelcheck, wel/niet-lijsten, porties, Collect & Go
   ============================================================ */
const GIDS = {
  regels: [
    'Eet echt eten: groenten, fruit, volkoren granen, peulvruchten, noten, eieren, vis, vlees en zuivel natuur.',
    'Geen toegevoegde suiker en geen zoetstoffen — zoet komt van fruit (en héél af en toe 1 tl honing).',
    'Volkoren in plaats van wit: brood, pasta, rijst en wraps.',
    'Zelf koken is de basis — het weekmenu hier doet het denkwerk voor je.',
    'Drinken: water, spuitwater, koffie en thee zonder suiker. Frisdrank, fruitsap en alcohol slaan we deze maand over.',
    'Niet perfect? Geen stress. Eén uitschuiver is geen reden om te stoppen — volgende maaltijd gewoon weer clean.'
  ],
  labelcheck: [
    "Lees de ingrediëntenlijst, niet de voorkant. 'Minder suiker' of 'natuurlijk' op de verpakking is marketing — de lijst is de waarheid.",
    'Kort en herkenbaar: max ± 5 ingrediënten die je grootmoeder zou herkennen.',
    'Staat er suiker (of siroop, dextrose, fructose, glucose…) of een zoetstof in? Laten staan.',
    'Zou je het thuis (ongeveer) kunnen namaken met echte ingrediënten? Dan zit je goed.'
  ],
  wel: [
    { n: 'Volle Griekse yoghurt & kwark natuur', why: 'Eén ingrediënt: melk (+ fermenten). Vet uit zuivel is prima — het zijn de fruityoghurts en "light"-versies die vol suiker of zoetstof zitten.' },
    { n: 'Diepvriesgroenten & -fruit (zonder saus)', why: 'Direct na de oogst ingevroren, vaak verser dan "vers". Check: 100 % groente of fruit, geen roomsaus of suiker.' },
    { n: 'Tomatenblokjes & gepelde tomaten', why: 'Alleen tomaat en tomatensap. Dé basis voor elke saus zonder pakje.' },
    { n: 'Tomatenpuree', why: 'Geconcentreerde tomaat, niets anders.' },
    { n: 'Peulvruchten in blik of pot', why: 'Kikkererwten, bonen en linzen: peulvrucht, water en zout. Even spoelen en je hebt in 1 minuut eiwitten en vezels op tafel.' },
    { n: 'Tonijn in blik (op water of olijfolie)', why: 'Vis, water of olie, zout — meer niet.' },
    { n: 'Kokosmelk', why: 'Kokos + water. Een klein beetje verdikker (guargom) is oké, suiker niet.' },
    { n: '100 % pindakaas & notenpasta', why: 'Alleen noten. "Gewone" pindakaas bevat suiker en palmvet — die dus niet.' },
    { n: 'Volkoren pasta, brood & wraps', why: 'Check het etiket: volkoren(meel) als eerste ingrediënt en geen toegevoegde suiker of stroop. Bij de bakker: vraag 100 % volkoren.' },
    { n: 'Havermout, quinoa & zilvervliesrijst', why: 'Eén ingrediënt, vol vezels. Instant-granen met smaakjes of "crunchy" granola vallen hier níét onder.' },
    { n: 'Olijfolie extra vierge', why: 'Gewoon geperste olijven — jullie standaard vetstof deze maand.' },
    { n: 'Mosterd & azijn', why: 'Traditioneel bereid, kort etiket. Kies mosterd zonder toegevoegde suiker.' },
    { n: 'Sojasaus natriumarm / tamari', why: 'Gefermenteerde soja met een kort etiket. Blijft zout: doseren, niet overgieten.' },
    { n: 'Kaas: feta, parmezaan, mozzarella, geitenkaas', why: 'Traditionele kaas = melk, zout, stremsel en fermenten. Smeltkaas en "kaasproduct" horen er niet bij.' },
    { n: 'Gerookte zalm', why: 'Zalm, zout en rook. Wél bewerkt — daarom max 1× per week.' },
    { n: 'Hummus', why: 'Goede winkelhummus = kikkererwten, tahin, olijfolie en citroen. Lange lijst met conserveermiddelen? Maak hem in 5 minuten zelf.' },
    { n: 'Olijven & zongedroogde tomaten', why: 'Kort etiket (olijf, water, zout / tomaat, olie). Perfecte smaakmakers en clean apero.' },
    { n: 'Volkoren rijstwafels', why: 'Eén ingrediënt. Prima drager voor avocado of pindakaas.' },
    { n: 'Groentebouillonblokjes', why: 'De "zwakste" op deze lijst: kies een versie zonder suiker en smaakversterker (bio-rayon), of trek in het weekend zelf bouillon.' },
    { n: 'Dadels & rozijnen', why: '100 % fruit — jullie snoep en zoetmaker voor energieballetjes. Wel geconcentreerde suiker, dus doseren.' },
    { n: 'Hüttenkäse & ricotta', why: 'Verse kaas met een kort etiket (melk, zuursel, zout). Eiwitrijk — favoriet van sporters.' },
    { n: 'Tempeh', why: 'Gefermenteerde sojabonen, één ingrediënt plus fermenten. Stevige vega-eiwitbron.' },
    { n: 'Linzenpasta & volkoren noedels', why: 'Check het etiket: 100 % rode linzen of 100 % volkoren graan. Linzenpasta heeft dubbel zoveel eiwit als gewone pasta.' },
    { n: 'Sardines & makreel in blik', why: 'Vis, olie en zout — kort etiket en boordevol omega-3. Prima naast tonijn.' },
    { n: 'Pure cacao & honing (mini-uitzondering)', why: '100 % cacaopoeder mag altijd. Honing is en blijft suiker: max 1 tl, alleen als het echt moet.' }
  ],
  niet: [
    { n: 'Frisdrank & fruitsap', why: 'Vloeibare suiker — ook versgeperst.', ruil: 'Spuitwater met citroen, munt of gember.' },
    { n: 'Koeken, snoep & melkchocolade', why: 'Suiker + geraffineerd meel + palmvet.', ruil: 'Fruit met noten of energieballetjes uit de snacklijst.' },
    { n: 'Gezoete ontbijtgranen & granola', why: 'Vaak 20–30 % suiker, ook de "gezonde" merken.', ruil: 'Havermout of overnight oats uit het menu.' },
    { n: 'Kant-en-klare sauzen & pakjes', why: 'Suiker, verdikkers en smaakversterkers doen daar het werk.', ruil: 'Tomatenblokjes + kruiden — zit al in de recepten.' },
    { n: 'Kant-en-klaarmaaltijden', why: 'Lange etiketten, veel zout, weinig groenten.', ruil: 'Het weekmenu — de meeste gerechten staan in 30 min op tafel.' },
    { n: 'Charcuterie (hesp, salami, préparé…)', why: 'Nitrietzout en sterk bewerkt vlees.', ruil: 'Gegrilde kip van gisteren, ei, hummus of 1× gerookte zalm.' },
    { n: 'Wit brood, witte pasta & witte rijst', why: 'De vezels zijn eruit geraffineerd; blijven over: snelle suikers.', ruil: 'De volkoren varianten — staan in elk recept.' },
    { n: 'Margarine & frituur', why: 'Sterk bewerkte vetten.', ruil: 'Olijfolie, een klein klontje echte boter, oven of airfryer.' },
    { n: "'Light', 'zero' & zoetstoffen", why: 'Deze maand trainen jullie je smaak weg van zoet — ook van nep-zoet.', ruil: 'Natuurvarianten + fruit; water in plaats van zero.' },
    { n: 'Gezoete yoghurt & desserts', why: 'Fruityoghurt is een dessert met een gezond imago.', ruil: 'Volle yoghurt of kwark met vers of diepvriesfruit.' },
    { n: 'Chips & aperitiefkoekjes', why: 'Gefrituurd, veel zout en gemaakt om niet te kunnen stoppen.', ruil: 'Noten, olijven, edamame of groentesticks met hummus.' },
    { n: 'Alcohol', why: 'Lege calorieën en slechtere slaap — jullie maandafspraak.', ruil: 'Spuitwater-limoen-munt in een mooi glas.' }
  ],
  portie: [
    'Alle recepten zijn berekend voor 2 personen — de boodschappenlijst schaalt automatisch mee met je instellingen.',
    'In Instellingen zet je de portiegrootte op klein, normaal of groot (bv. groot bij veel sport). Dat rekent door in de recepten én de lijst.',
    'Nog honger na het eten? Vul aan met extra groenten of een eiwitsnack (eitjes, kwark, edamame) — niet met extra brood of rijst.',
    'Kook één keer per week bewust dubbel en plan de dag erna "Restjes van gisteren" als lunch.',
    "Veel training? Zet de portie op 'sport' (+50 %) en filter recepten op 💪 Sport: eiwit- en koolhydraatrijke keuzes met meer kcal."
  ],
  collectgo: [
    'De lijst is gegroepeerd per afdeling, zoals in de Collect & Go-app.',
    'Vink af wat je nog in huis hebt — afgevinkte items gaan niet mee in de gekopieerde lijst.',
    "Tik op 'Kopieer lijst' en plak de items één voor één in de zoekbalk van Collect & Go.",
    'Vast ritme werkt het best: woensdag/donderdag de week plannen, donderdag bestellen, vrijdag afhalen.',
    'Check onderaan de Voorraadkast-lijst: kruiden, olie en azijn die je waarschijnlijk al hebt.'
  ],
  macros: [
    'Alle voedingswaarden worden automatisch berekend uit de ingrediënten — indicatief, per persoon, en ze schalen mee met je portie-instelling.',
    'Eiwit is jullie beste vriend na een ongezonder dieet: het verzadigt het langst en beschermt je spieren. Richtlijn: ± 90 g p.p. per dag (op sportstand ± 135 g).',
    'Zit je eiwit te laag? De weekcheck waarschuwt. Kies 💪-recepten of voeg een eiwitsnack toe: kwark, eitjes, hüttenkäse, edamame.',
    'Vet is niet de vijand: noten, olijfolie, avocado en vette vis horen bij clean eten en houden je verzadigd.',
    'Koolhydraten komen uit volkoren, peulvruchten en fruit — traag en vullend, geen suikerpieken.',
    "In elk recept vind je onder de ingrediënten een uitklapbare tabel met de voedingswaarde per ingrediënt."
  ],
  overapp: [
    'Alles wordt lokaal op jullie telefoon bewaard — geen account, geen cloud.',
    "Zet de site op je beginscherm (Deel-knop → 'Zet op beginscherm'), dan opent hij als app.",
    'Tip: plan samen op zondag of woensdag — met de knop ✨ staat er in één tik een gevarieerde week.'
  ]
};

/* Voedingswaarden per recept, berekend uit de ingrediënten (per persoon; recepten zijn voor 2).
   Overschrijft de indicatieve kcal zodat kcal en macro's altijd uit dezelfde bron komen. */
function berekenVoeding() {
  RECIPES.forEach(r => {
    if (!r.ing.length) { r.kcal = null; r.m = null; return; }
    let kc = 0, e = 0, v = 0, k = 0;
    r.ing.forEach(([name, qty]) => {
      const c = CATALOG[name];
      if (!c || !c.n) return;
      const f = (c.u === 'g' || c.u === 'ml') ? qty / 100 : qty;
      kc += c.n[0] * f; e += c.n[1] * f; v += c.n[2] * f; k += c.n[3] * f;
    });
    r.kcal = Math.round(kc / 2 / 5) * 5;
    r.m = { e: Math.round(e / 2), v: Math.round(v / 2), k: Math.round(k / 2) };
  });
}
berekenVoeding();

if (typeof module !== 'undefined') {
  module.exports = { CATEGORIES, CATALOG, RECIPES, GIDS };
}
