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
  'ui':                     { u: 'st', c: 'groenten' },
  'rode ui':                { u: 'st', c: 'groenten' },
  'look':                   { u: 'teentjes', c: 'groenten', pack: { per: 10, naam: 'bol', mv: 'bollen' } },
  'gember':                 { u: 'cm', c: 'groenten' },
  'wortelen':               { u: 'st', c: 'groenten' },
  'prei':                   { u: 'st', c: 'groenten' },
  'courgette':              { u: 'st', c: 'groenten' },
  'aubergine':              { u: 'st', c: 'groenten' },
  'paprika':                { u: 'st', c: 'groenten' },
  'tomaten':                { u: 'st', c: 'groenten' },
  'kerstomaatjes':          { u: 'g', c: 'groenten' },
  'komkommer':              { u: 'st', c: 'groenten' },
  'gemengde sla':           { u: 'g', c: 'groenten' },
  'veldsla':                { u: 'g', c: 'groenten' },
  'rucola':                 { u: 'g', c: 'groenten' },
  'verse spinazie':         { u: 'g', c: 'groenten' },
  'broccoli':               { u: 'st', c: 'groenten' },
  'bloemkool':              { u: 'st', c: 'groenten' },
  'champignons':            { u: 'g', c: 'groenten' },
  'zoete aardappel':        { u: 'g', c: 'groenten' },
  'aardappelen':            { u: 'g', c: 'groenten' },
  'butternutpompoen':       { u: 'g', c: 'groenten' },
  'avocado':                { u: 'st', c: 'groenten' },
  'citroen':                { u: 'st', c: 'groenten' },
  'limoen':                 { u: 'st', c: 'groenten' },
  'banaan':                 { u: 'st', c: 'groenten' },
  'appel':                  { u: 'st', c: 'groenten' },
  'peer':                   { u: 'st', c: 'groenten' },
  'blauwe bessen':          { u: 'g', c: 'groenten' },
  'bleekselderij':          { u: 'stengel', c: 'groenten' },
  'groene boontjes':        { u: 'g', c: 'groenten' },
  'bosui':                  { u: 'st', c: 'groenten' },
  'paksoi':                 { u: 'st', c: 'groenten' },
  'witloof':                { u: 'st', c: 'groenten' },
  'gekookte bietjes':       { u: 'g', c: 'groenten' },
  'verse koriander':        { u: 'bosje', c: 'groenten' },
  'verse peterselie':       { u: 'bosje', c: 'groenten' },
  'verse basilicum':        { u: 'bosje', c: 'groenten' },
  'verse munt':             { u: 'bosje', c: 'groenten' },

  /* — Vlees, vis & vega — */
  'kipfilet':               { u: 'g', c: 'vlees' },
  'rundergehakt':           { u: 'g', c: 'vlees' },
  'biefstuk':               { u: 'g', c: 'vlees' },
  'runderstoofvlees':       { u: 'g', c: 'vlees' },
  'varkenshaas':            { u: 'g', c: 'vlees' },
  'zalmfilet':              { u: 'g', c: 'vlees' },
  'kabeljauwfilet':         { u: 'g', c: 'vlees' },
  'gerookte zalm':          { u: 'g', c: 'vlees' },
  'tofu natuur':            { u: 'g', c: 'vlees' },

  /* — Zuivel & eieren — */
  'eieren':                 { u: 'st', c: 'zuivel' },
  'volle Griekse yoghurt':  { u: 'g', c: 'zuivel' },
  'magere kwark':           { u: 'g', c: 'zuivel' },
  'melk':                   { u: 'ml', c: 'zuivel' },
  'feta':                   { u: 'g', c: 'zuivel' },
  'zachte geitenkaas':      { u: 'g', c: 'zuivel' },
  'parmezaan':              { u: 'g', c: 'zuivel' },
  'mozzarella':             { u: 'st', c: 'zuivel' },
  'boter':                  { u: 'g', c: 'zuivel' },

  /* — Brood & bakkerij — */
  'volkorenbrood':          { u: 'sneden', c: 'brood', pack: { per: 16, naam: 'brood', mv: 'broden' } },
  'volkoren wraps':         { u: 'st', c: 'brood', pack: { per: 6, naam: 'pak', mv: 'pakken' } },

  /* — Droge voeding — */
  'havermout':              { u: 'g', c: 'droog' },
  'quinoa':                 { u: 'g', c: 'droog' },
  'zilvervliesrijst':       { u: 'g', c: 'droog' },
  'volkoren pasta':         { u: 'g', c: 'droog' },
  'volkoren couscous':      { u: 'g', c: 'droog' },
  'rode linzen (droog)':    { u: 'g', c: 'droog' },
  'chiazaad':               { u: 'g', c: 'droog' },
  'dadels (ontpit)':        { u: 'st', c: 'droog' },
  'rozijnen':               { u: 'g', c: 'droog' },
  'kokosrasp':              { u: 'g', c: 'droog' },
  'volkoren rijstwafels':   { u: 'st', c: 'droog', pack: { per: 12, naam: 'pak', mv: 'pakken' } },

  /* — Noten & zaden — */
  'walnoten':               { u: 'g', c: 'noten' },
  'amandelen':              { u: 'g', c: 'noten' },
  'gemengde ongezouten noten': { u: 'g', c: 'noten' },
  'cashewnoten':            { u: 'g', c: 'noten' },
  'pompoenpitten':          { u: 'g', c: 'noten' },
  'pindakaas 100%':         { u: 'g', c: 'noten' },
  'tahin':                  { u: 'g', c: 'noten' },

  /* — Conserven & potten — */
  'tomatenblokjes':         { u: 'blik', c: 'conserven' },
  'tomatenpuree':           { u: 'el', c: 'conserven', pack: { per: 4, naam: 'blikje', mv: 'blikjes' } },
  'kikkererwten':           { u: 'blik', c: 'conserven' },
  'witte bonen':            { u: 'blik', c: 'conserven' },
  'kidneybonen':            { u: 'blik', c: 'conserven' },
  'zwarte bonen':           { u: 'blik', c: 'conserven' },
  'bruine linzen (blik)':   { u: 'blik', c: 'conserven' },
  'maïs':                   { u: 'blik', c: 'conserven' },
  'tonijn op water':        { u: 'blik', c: 'conserven' },
  'kokosmelk':              { u: 'blik', c: 'conserven' },
  'olijven':                { u: 'g', c: 'conserven' },
  'zongedroogde tomaten':   { u: 'g', c: 'conserven' },

  /* — Diepvries — */
  'erwten (diepvries)':     { u: 'g', c: 'diepvries' },
  'rood fruit (diepvries)': { u: 'g', c: 'diepvries' },
  'mango (diepvries)':      { u: 'g', c: 'diepvries' },
  'edamame (diepvries)':    { u: 'g', c: 'diepvries' },
  "gamba's (diepvries)":    { u: 'g', c: 'diepvries' },

  /* — Verse afdeling & overig — */
  'hummus':                 { u: 'g', c: 'overig' },

  /* — Voorraadkast (waarschijnlijk in huis) — */
  'olijfolie':              { u: 'el', c: 'voorraad', p: true },
  'peper & zout':           { u: 'snuf', c: 'voorraad', p: true },
  'paprikapoeder':          { u: 'tl', c: 'voorraad', p: true },
  'komijnpoeder':           { u: 'tl', c: 'voorraad', p: true },
  'currypoeder':            { u: 'tl', c: 'voorraad', p: true },
  'kurkuma':                { u: 'tl', c: 'voorraad', p: true },
  'kaneel':                 { u: 'tl', c: 'voorraad', p: true },
  'gedroogde oregano':      { u: 'tl', c: 'voorraad', p: true },
  'gedroogde tijm':         { u: 'tl', c: 'voorraad', p: true },
  'italiaanse kruiden':     { u: 'tl', c: 'voorraad', p: true },
  'chilivlokken':           { u: 'tl', c: 'voorraad', p: true },
  'laurierblaadjes':        { u: 'st', c: 'voorraad', p: true },
  'nootmuskaat':            { u: 'snuf', c: 'voorraad', p: true },
  'mosterd':                { u: 'el', c: 'voorraad', p: true },
  'wijnazijn':              { u: 'el', c: 'voorraad', p: true },
  'balsamico':              { u: 'el', c: 'voorraad', p: true },
  'sojasaus (natriumarm)':  { u: 'el', c: 'voorraad', p: true },
  'groentebouillonblokjes': { u: 'st', c: 'voorraad', p: true },
  'vanille-extract':        { u: 'tl', c: 'voorraad', p: true },
  'bakpoeder':              { u: 'tl', c: 'voorraad', p: true },
  'pure cacaopoeder':       { u: 'el', c: 'voorraad', p: true }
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
    'Kook één keer per week bewust dubbel en plan de dag erna "Restjes van gisteren" als lunch.'
  ],
  collectgo: [
    'De lijst is gegroepeerd per afdeling, zoals in de Collect & Go-app.',
    'Vink af wat je nog in huis hebt — afgevinkte items gaan niet mee in de gekopieerde lijst.',
    "Tik op 'Kopieer lijst' en plak de items één voor één in de zoekbalk van Collect & Go.",
    'Vast ritme werkt het best: woensdag/donderdag de week plannen, donderdag bestellen, vrijdag afhalen.',
    'Check onderaan de Voorraadkast-lijst: kruiden, olie en azijn die je waarschijnlijk al hebt.'
  ],
  overapp: [
    'Alles wordt lokaal op jullie telefoon bewaard — geen account, geen cloud.',
    "Zet de site op je beginscherm (Deel-knop → 'Zet op beginscherm'), dan opent hij als app.",
    'Tip: plan samen op zondag of woensdag — met de knop ✨ staat er in één tik een gevarieerde week.'
  ]
};

if (typeof module !== 'undefined') {
  module.exports = { CATEGORIES, CATALOG, RECIPES, GIDS };
}
