/* ============================================================
   Onze Clean Maand — app-logica
   Vanilla JS, geen dependencies. Alles lokaal (localStorage).
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Constanten ---------- */
  const DAGEN = [
    ['ma', 'maandag'], ['di', 'dinsdag'], ['wo', 'woensdag'], ['do', 'donderdag'],
    ['vr', 'vrijdag'], ['za', 'zaterdag'], ['zo', 'zondag']
  ];
  const SLOTS = [['ontbijt', 'Ontbijt'], ['lunch', 'Lunch'], ['diner', 'Diner'], ['snack', 'Snack']];
  const TABS = ['week', 'recepten', 'lijst', 'gids'];
  const TYPE_LABEL = { vega: 'Veggie', vis: 'Vis', kip: 'Kip', rund: 'Rund', varken: 'Varken', rest: 'Restjes' };
  const PORTIE_FACTOR = { klein: 0.8, normaal: 1, groot: 1.25, sport: 1.5 };
  const STORE_KEY = 'cleanmaand.v1';

  const byId = {};
  RECIPES.forEach(r => { byId[r.id] = r; });

  /* ---------- State ---------- */
  let storageOK = true;
  try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); } catch (e) { storageOK = false; }
  let memStore = null;

  function emptyPlan() {
    const p = {};
    DAGEN.forEach(([d]) => { p[d] = { ontbijt: null, lunch: null, diner: null, snack: null }; });
    return p;
  }

  function computeWeekStart(forceNext) {
    const now = new Date();
    const dow = (now.getDay() + 6) % 7; // 0 = maandag
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow);
    if (forceNext || dow >= 3) monday.setDate(monday.getDate() + 7); // vanaf donderdag plan je de volgende week
    return monday.toISOString().slice(0, 10);
  }

  function freshState() {
    return {
      v: 1,
      weekStart: computeWeekStart(false),
      plan: emptyPlan(),
      fav: [],
      checked: {},
      extras: [],
      settings: { pers: 2, portie: 'normaal', snack: true },
      history: []
    };
  }

  function loadState() {
    try {
      const raw = storageOK ? localStorage.getItem(STORE_KEY) : memStore;
      if (!raw) return freshState();
      const s = JSON.parse(raw);
      const f = freshState();
      // defensief mergen zodat oudere versies blijven werken
      s.settings = Object.assign(f.settings, s.settings || {});
      s.plan = Object.assign(f.plan, s.plan || {});
      DAGEN.forEach(([d]) => { s.plan[d] = Object.assign({ ontbijt: null, lunch: null, diner: null, snack: null }, s.plan[d] || {}); });
      ['fav', 'extras', 'history'].forEach(k => { if (!Array.isArray(s[k])) s[k] = []; });
      if (typeof s.checked !== 'object' || !s.checked) s.checked = {};
      if (!s.weekStart) s.weekStart = computeWeekStart(false);
      // verwijder recept-ids die niet meer bestaan
      DAGEN.forEach(([d]) => SLOTS.forEach(([sl]) => {
        if (s.plan[d][sl] && !byId[s.plan[d][sl]]) s.plan[d][sl] = null;
      }));
      return s;
    } catch (e) { return freshState(); }
  }

  function save() {
    const raw = JSON.stringify(state);
    if (storageOK) { try { localStorage.setItem(STORE_KEY, raw); } catch (e) { /* vol */ } }
    else memStore = raw;
  }

  let state = loadState();
  let currentTab = 'week';
  let sheetFromApp = false;
  const filters = { q: '', maal: 'alle', type: 'alle', snel: false, fav: false, sport: false };
  const pickerF = { q: '', type: 'alle', snel: false, sport: false };
  const printOpts = { menu: true, lijst: true, recepten: false };
  let detailPers = null;
  let detailSlot = null;
  let toastTimer = null;

  /* ---------- Helpers ---------- */
  const $ = sel => document.querySelector(sel);
  const h = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function fq(qRaw) {
    const q = Math.round(qRaw * 100) / 100;
    const i = Math.floor(q);
    const f = Math.round((q - i) * 100) / 100;
    const fr = { 0.25: '¼', 0.5: '½', 0.75: '¾' }[f];
    if (fr) return (i ? i + '' : '') + fr;
    return String(q).replace('.', ',');
  }

  function unitWord(u, q) {
    switch (u) {
      case 'st': return '';
      case 'blik': return q === 1 ? 'blik' : 'blikken';
      case 'bosje': return q === 1 ? 'bosje' : 'bosjes';
      case 'stengel': return q === 1 ? 'stengel' : 'stengels';
      case 'teentjes': return q === 1 ? 'teentje' : 'teentjes';
      case 'sneden': return q === 1 ? 'snee' : 'sneden';
      case 'snuf': return 'snuf';
      default: return u; // g, ml, el, tl, cm
    }
  }

  function roundForUnit(q, u) {
    if (u === 'g') return Math.round(q);
    if (u === 'ml') return Math.round(q / 10) * 10 || Math.round(q);
    return Math.round(q * 4) / 4; // kwartjes voor st, el, tl, blik…
  }

  function qtyLabel(name, qty, scale) {
    const cat = CATALOG[name] || { u: 'st' };
    if (cat.u === 'snuf') return 'snuf';
    const q = roundForUnit(qty * (scale || 1), cat.u);
    const uw = unitWord(cat.u, q);
    return `${fq(q)}${uw ? ' ' + uw : ''}`;
  }

  function ingLine(name, qty, note, scale) {
    const cat = CATALOG[name] || { u: 'st' };
    if (cat.u === 'snuf') return `${h(name)}${note ? ' (' + h(note) + ')' : ''}`;
    return `${qtyLabel(name, qty, scale)} ${h(name)}${note ? ' <span class="sub">(' + h(note) + ')</span>' : ''}`;
  }

  function scaleFactor() {
    return (state.settings.pers / 2) * PORTIE_FACTOR[state.settings.portie];
  }

  function dayDate(i) {
    const d = new Date(state.weekStart + 'T12:00:00');
    d.setDate(d.getDate() + i);
    return d;
  }

  function fmtDate(d) {
    return d.toLocaleDateString('nl-BE', { day: 'numeric', month: 'short' });
  }

  function todayKey() {
    const now = new Date();
    for (let i = 0; i < 7; i++) {
      const d = dayDate(i);
      if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()) return DAGEN[i][0];
    }
    return null;
  }

  function recentIds() {
    const set = new Set();
    state.history.slice(0, 2).forEach(wk => (wk.ids || []).forEach(id => set.add(id)));
    return set;
  }

  function plannedIds() {
    const set = new Set();
    DAGEN.forEach(([d]) => SLOTS.forEach(([sl]) => { const id = state.plan[d][sl]; if (id) set.add(id); }));
    return set;
  }

  function activeSlots() {
    return state.settings.snack ? SLOTS : SLOTS.slice(0, 3);
  }

  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2400);
  }

  /* ---------- Datavalidatie (kwaliteitscheck) ---------- */
  function validateData() {
    const errors = [], warns = [];
    const seen = new Set(), usedIng = new Set();
    const validMaal = new Set(['ontbijt', 'lunch', 'diner', 'snack']);
    const validType = new Set(Object.keys(TYPE_LABEL));
    RECIPES.forEach(r => {
      if (!r.id || seen.has(r.id)) errors.push(`dubbel/ontbrekend id: ${r.id}`);
      seen.add(r.id);
      if (!r.naam) errors.push(`${r.id}: geen naam`);
      if (!r.em) warns.push(`${r.id}: geen emoji`);
      if (!Array.isArray(r.maal) || !r.maal.length || r.maal.some(m => !validMaal.has(m))) errors.push(`${r.id}: ongeldige maal`);
      if (!(r.tijd > 0)) errors.push(`${r.id}: ongeldige tijd`);
      if (r.kcal !== null && !(r.kcal >= 40 && r.kcal <= 1100)) errors.push(`${r.id}: kcal buiten bereik`);
      if (r.ing.length && (!r.m || !(r.m.e >= 0))) errors.push(`${r.id}: geen macro's berekend`);
      if (!Array.isArray(r.tags) || !validType.has(r.tags[0])) errors.push(`${r.id}: ongeldig type`);
      if (!Array.isArray(r.stappen) || !r.stappen.length) errors.push(`${r.id}: geen stappen`);
      (r.ing || []).forEach(([name, qty]) => {
        usedIng.add(name);
        if (!CATALOG[name]) errors.push(`${r.id}: ingrediënt "${name}" niet in catalogus`);
        if (!(qty > 0)) errors.push(`${r.id}: ongeldige hoeveelheid voor "${name}"`);
      });
    });
    Object.entries(CATALOG).forEach(([name, c]) => {
      if (!CATEGORIES[c.c]) errors.push(`catalogus "${name}": onbekende categorie`);
      if (!usedIng.has(name)) warns.push(`catalogus "${name}": nergens gebruikt`);
    });
    if (errors.length) console.error('[CleanMaand] datafouten:', errors);
    if (warns.length) console.warn('[CleanMaand] waarschuwingen:', warns);
    return { errors, warns };
  }
  const dataCheck = validateData();

  /* ---------- Boodschappenlijst-aggregatie ---------- */
  function aggregate() {
    const map = new Map(); // naam -> { qty, recipes:Set }
    const f = scaleFactor();
    DAGEN.forEach(([d]) => activeSlots().forEach(([sl]) => {
      const id = state.plan[d][sl];
      const r = id && byId[id];
      if (!r || !r.ing.length) return;
      r.ing.forEach(([name, qty]) => {
        const e = map.get(name) || { qty: 0, recipes: new Set() };
        e.qty += qty * f;
        e.recipes.add(r.naam);
        map.set(name, e);
      });
    }));
    const koop = {}, voorraad = [];
    map.forEach((e, name) => {
      const c = CATALOG[name];
      const item = { name, qty: e.qty, u: c.u, recipes: [...e.recipes], pack: c.pack };
      if (c.p) voorraad.push(item);
      else {
        (koop[c.c] = koop[c.c] || []).push(item);
      }
    });
    const cats = Object.keys(koop).sort((a, b) => CATEGORIES[a].order - CATEGORIES[b].order);
    cats.forEach(c => koop[c].sort((a, b) => a.name.localeCompare(b.name, 'nl')));
    voorraad.sort((a, b) => a.name.localeCompare(b.name, 'nl'));
    return { koop, cats, voorraad };
  }

  function listQtyLabel(it) {
    const rq = it.u === 'g' ? Math.ceil(it.qty / 5) * 5
      : it.u === 'ml' ? Math.ceil(it.qty / 10) * 10
      : Math.round(it.qty * 4) / 4;
    let label = `${fq(rq)} ${unitWord(it.u, rq)}`.trim();
    if (it.u === 'g' && rq >= 1000) label = `${fq(Math.round(rq / 50) * 50 / 1000)} kg`;
    if (it.u === 'ml' && rq >= 1000) label = `${fq(Math.round(rq / 50) * 50 / 1000)} l`;
    if (it.u === 'st') label = `${fq(rq)}`;
    let advice = '';
    if (it.pack) {
      const packs = Math.ceil(rq / it.pack.per - 1e-9);
      advice = `≈ ${packs} ${packs === 1 ? it.pack.naam : it.pack.mv}`;
    } else if (['st', 'blik', 'bosje'].includes(it.u) && rq % 1 !== 0) {
      advice = `koop ${Math.ceil(rq)}`;
    }
    return { label, advice };
  }

  /* ---------- Macro's ---------- */
  function dayMacros(d) {
    const pf = PORTIE_FACTOR[state.settings.portie];
    let kc = 0, e = 0, v = 0, k = 0, any = false;
    activeSlots().forEach(([sl]) => {
      const r = state.plan[d][sl] && byId[state.plan[d][sl]];
      if (r && r.m) { any = true; kc += r.kcal; e += r.m.e; v += r.m.v; k += r.m.k; }
    });
    return any ? { kc: Math.round(kc * pf), e: Math.round(e * pf), v: Math.round(v * pf), k: Math.round(k * pf) } : null;
  }

  function ingNutr(name, qty) {
    const c = CATALOG[name];
    if (!c || !c.n) return null;
    const f = ((c.u === 'g' || c.u === 'ml') ? qty / 100 : qty) / 2 * PORTIE_FACTOR[state.settings.portie];
    const r1 = x => (Math.round(x * 10) / 10).toString().replace('.', ',');
    return { kc: Math.round(c.n[0] * f), e: r1(c.n[1] * f), v: r1(c.n[2] * f), k: r1(c.n[3] * f) };
  }

  /* ---------- Weekcheck ---------- */
  function weekChecks() {
    const slots = activeSlots();
    const total = 7 * slots.length;
    let filled = 0;
    const diners = [], lunches = [], ontbijten = [];
    let kcalSum = 0, kcalDays = 0;
    DAGEN.forEach(([d], i) => {
      let dayK = 0, dayFilled = false;
      slots.forEach(([sl]) => {
        const id = state.plan[d][sl];
        if (id) {
          filled++;
          const r = byId[id];
          if (r.kcal) { dayK += r.kcal; dayFilled = true; }
          if (sl === 'diner') diners.push({ r, i });
          if (sl === 'lunch') lunches.push(r);
          if (sl === 'ontbijt') ontbijten.push(r);
        }
      });
      if (dayFilled) { kcalSum += dayK; kcalDays++; }
    });

    const checks = [];
    const add = (ok, label, detail) => checks.push({ ok, label, detail });

    add(filled === total, `Gepland: ${filled}/${total} maaltijden`,
      filled === total ? 'De hele week staat vast — bestellen maar.' : 'Tik op een leeg vakje of gebruik ✨ Vul aan.');

    const realDiners = diners.filter(x => x.r.id !== 'restjes');
    const dinerIds = realDiners.map(x => x.r.id);
    const dupDiner = dinerIds.length - new Set(dinerIds).size;
    add(dupDiner === 0, dupDiner === 0 ? 'Variatie: alle avondmalen verschillend' : `Variatie: ${dupDiner} dubbel avondmaal`,
      'Zeven keer iets anders houdt de maand vol te houden.');

    const vis = realDiners.filter(x => x.r.tags[0] === 'vis').length;
    add(vis >= 1 && vis <= 3, `Vis: ${vis}× deze week`, 'Richtlijn: 1–2× vette of witte vis per week.');

    const vega = realDiners.filter(x => x.r.tags[0] === 'vega').length;
    add(vega >= 2, `Vegetarisch: ${vega}× 's avonds`, 'Minstens 2 veggie-avonden: meer vezels, minder vlees.');

    const rood = realDiners.filter(x => ['rund', 'varken'].includes(x.r.tags[0])).length;
    add(rood <= 2, `Rood vlees: ${rood}×`, 'Hou rood vlees op max 2× per week.');

    const traag = realDiners.filter(x => x.i < 5 && x.r.tijd > 40).length;
    add(traag === 0, traag === 0 ? 'Doordeweeks alles ≤ 40 min' : `${traag}× lang gerecht op weekdag`,
      'Lange stoof- en ovengerechten passen beter in het weekend.');

    const rec = recentIds();
    const overlap = [...plannedIds()].filter(id => rec.has(id) && id !== 'restjes').length;
    add(overlap <= 2, `Herhaling vorige weken: ${overlap}×`, 'De app onthoudt 2 weken — zo blijft het gevarieerd.');

    if (kcalDays >= 3) {
      const pf = PORTIE_FACTOR[state.settings.portie];
      const avg = Math.round(kcalSum / kcalDays * pf / 10) * 10;
      const lo = Math.round(1400 * pf / 10) * 10, hi = Math.round(2450 * pf / 10) * 10;
      add(avg >= lo && avg <= hi, `± ${avg} kcal p.p. per dag`, `Richtband bij portie ${state.settings.portie}: ${lo}–${hi} kcal.`);
    }

    const dms = DAGEN.map(([d]) => dayMacros(d)).filter(Boolean);
    if (dms.length >= 3) {
      const avgE = Math.round(dms.reduce((s, m) => s + m.e, 0) / dms.length);
      const targetE = Math.round(90 * PORTIE_FACTOR[state.settings.portie]);
      add(avgE >= targetE, `Eiwit: ± ${avgE} g p.p. per dag`,
        avgE >= targetE ? `Boven de richtlijn van ${targetE} g — goed voor verzadiging en spieren.`
          : `Richtlijn is ${targetE} g — kies 💪-recepten of voeg een eiwitsnack toe.`);
    }
    return { checks, filled, total };
  }

  /* ---------- Automatisch vullen (optimalisatielus) ---------- */
  function poolFor(slot) {
    return RECIPES.filter(r => r.maal.includes(slot) && r.id !== 'restjes');
  }

  function shuffle(a) {
    const arr = a.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function samplePlan(base) {
    const plan = JSON.parse(JSON.stringify(base));
    const used = { ontbijt: {}, lunch: new Set(), diner: new Set(), snack: new Set() };
    DAGEN.forEach(([d]) => {
      if (plan[d].diner) used.diner.add(plan[d].diner);
      if (plan[d].lunch) used.lunch.add(plan[d].lunch);
      if (plan[d].snack) used.snack.add(plan[d].snack);
      if (plan[d].ontbijt) used.ontbijt[plan[d].ontbijt] = (used.ontbijt[plan[d].ontbijt] || 0) + 1;
    });
    // Diners: uniek, doordeweeks liefst ≤ 40 min
    let dinerPool = shuffle(poolFor('diner').filter(r => !used.diner.has(r.id)));
    const sportMode = state.settings.portie === 'sport';
    const preferSport = pool => {
      if (!sportMode) return pool;
      const sporty = pool.filter(r => r.tags.includes('sport'));
      return (sporty.length && Math.random() < 0.7) ? sporty : pool;
    };
    DAGEN.forEach(([d], i) => {
      if (plan[d].diner) return;
      const quick = dinerPool.filter(r => r.tijd <= 40);
      const src = preferSport((i < 5 && quick.length) ? quick : dinerPool);
      const pick = src[0];
      if (pick) { plan[d].diner = pick.id; dinerPool = dinerPool.filter(r => r.id !== pick.id); }
    });
    // Lunches: uniek
    let lunchPool = shuffle(poolFor('lunch').filter(r => !used.lunch.has(r.id)));
    DAGEN.forEach(([d]) => {
      if (plan[d].lunch) return;
      const pick = preferSport(lunchPool)[0];
      if (pick) { plan[d].lunch = pick.id; lunchPool = lunchPool.filter(r => r.id !== pick.id); }
    });
    // Ontbijt: max 2× hetzelfde (batchen mag)
    const oPool = poolFor('ontbijt');
    DAGEN.forEach(([d]) => {
      if (plan[d].ontbijt) return;
      const fresh = shuffle(oPool.filter(r => !(used.ontbijt[r.id] >= 2)));
      const preferNew = fresh.filter(r => !used.ontbijt[r.id]);
      const pick = (Math.random() < 0.7 && preferNew.length) ? preferNew[0] : fresh[0];
      if (pick) { plan[d].ontbijt = pick.id; used.ontbijt[pick.id] = (used.ontbijt[pick.id] || 0) + 1; }
    });
    // Snacks: 3 soorten door de week (batch-vriendelijk)
    if (state.settings.snack) {
      const sPool = shuffle(poolFor('snack').filter(r => !used.snack.has(r.id))).slice(0, 3);
      let si = 0;
      DAGEN.forEach(([d]) => {
        if (plan[d].snack || !sPool.length) return;
        plan[d].snack = sPool[si % sPool.length].id;
        si++;
      });
    }
    return plan;
  }

  function scorePlan(plan) {
    let score = 0;
    const rec = recentIds();
    const diners = [], all = [];
    DAGEN.forEach(([d], i) => {
      activeSlots().forEach(([sl]) => {
        const id = plan[d][sl];
        const r = id && byId[id];
        if (!r) { score -= 30; return; }
        all.push(r);
        if (rec.has(id)) score -= 12;
        if (sl === 'diner' && id !== 'restjes') diners.push({ r, i });
      });
    });
    const ids = diners.map(x => x.r.id);
    score -= (ids.length - new Set(ids).size) * 60;
    const vis = diners.filter(x => x.r.tags[0] === 'vis').length;
    score += (vis >= 2 && vis <= 3) ? 14 : (vis === 1 ? 2 : -25);
    const vega = diners.filter(x => x.r.tags[0] === 'vega').length;
    score += vega >= 2 ? 12 : -12 * (2 - vega);
    const rood = diners.filter(x => ['rund', 'varken'].includes(x.r.tags[0])).length;
    if (rood > 2) score -= 14 * (rood - 2);
    diners.forEach(x => {
      if (x.i < 5 && x.r.tijd > 40) score -= 12;
      if (x.i >= 5 && x.r.tijd >= 40) score += 4;
    });
    // boodschappen-efficiëntie: gedeelde verse ingrediënten = minder verspilling
    const counts = {};
    all.forEach(r => r.ing.forEach(([name]) => {
      if (!CATALOG[name] || CATALOG[name].p) return;
      counts[name] = (counts[name] || 0) + 1;
    }));
    const names = Object.keys(counts);
    const shared = names.filter(n => counts[n] >= 2).length;
    score += Math.min(20, shared * 2);
    if (names.length > 42) score -= (names.length - 42) * 1.5;
    // eiwit: gemiddeld per dag richting de richtlijn duwen
    const eT = state.settings.portie === 'sport' ? 100 : 88;
    const avgE = all.reduce((s, r) => s + (r.m ? r.m.e : 0), 0) / 7;
    score += avgE >= eT ? 8 : -(eT - avgE) / 2;
    return score;
  }

  function autoFill(clearFirst) {
    if (clearFirst) state.plan = emptyPlan();
    const empties = DAGEN.some(([d]) => activeSlots().some(([sl]) => !state.plan[d][sl]));
    if (!empties) { showToast('Alles is al gepland — maak eerst een vakje leeg of start een nieuwe week.'); return; }
    let best = null, bestScore = -Infinity;
    for (let i = 0; i < 140; i++) {
      const cand = samplePlan(state.plan);
      const s = scorePlan(cand);
      if (s > bestScore) { bestScore = s; best = cand; }
    }
    state.plan = best;
    save();
    renderTab();
    showToast('Week gevuld ✨ — bekijk de weekcheck onderaan');
  }

  /* ---------- Routing ---------- */
  function go(hash) { sheetFromApp = true; location.hash = hash; }

  function onHash() {
    const raw = (location.hash || '#week').slice(1);
    const parts = raw.split('/');
    const p0 = parts[0] || 'week';
    if (TABS.includes(p0)) {
      currentTab = p0;
      hideSheet();
      renderTab();
      return;
    }
    renderTab();
    if (p0 === 'r' && parts[1]) showDetail(decodeURIComponent(parts.slice(1).join('/')));
    else if (p0 === 'kies' && parts[1] && parts[2]) showPicker(parts[1], parts[2]);
    else if (p0 === 'set') showSettings();
    else if (p0 === 'print') showPrintSheet();
    else { hideSheet(); }
  }

  function closeSheet() {
    const raw = (location.hash || '').slice(1).split('/')[0];
    if (TABS.includes(raw) || !raw) { hideSheet(); return; }
    if (sheetFromApp) history.back();
    else location.hash = currentTab;
  }

  function hideSheet() {
    $('#sheet').hidden = true;
    $('#sheetBackdrop').hidden = true;
    document.body.classList.remove('sheet-open');
  }

  function openSheet(html) {
    $('#sheetContent').innerHTML = html;
    $('#sheet').hidden = false;
    $('#sheetBackdrop').hidden = false;
    document.body.classList.add('sheet-open');
    $('#sheetContent').scrollTop = 0;
  }

  /* ---------- Render: header & tabs ---------- */
  function renderChrome() {
    const d = new Date(state.weekStart + 'T12:00:00');
    $('#weekLabel').textContent = `Week van ma ${fmtDate(d)} · ${state.settings.pers} pers. · portie ${state.settings.portie}`;
    document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === currentTab));
    TABS.forEach(t => { $('#view-' + t).hidden = t !== currentTab; });
  }

  function renderTab() {
    renderChrome();
    if (currentTab === 'week') renderWeek();
    else if (currentTab === 'recepten') renderRecipes();
    else if (currentTab === 'lijst') renderList();
    else renderGids();
  }

  /* ---------- Weekview ---------- */
  function slotRow(d, sl, slName) {
    const id = state.plan[d][sl];
    const r = id && byId[id];
    if (!r) {
      return `<div class="slot-row"><span class="slot-label">${slName}</span>
        <button class="slot-empty" data-action="open-slot" data-day="${d}" data-slot="${sl}">+ Kies gerecht</button></div>`;
    }
    return `<div class="slot-row"><span class="slot-label">${slName}</span>
      <div class="slot-main">
        <button class="slot-recipe" data-action="open-recipe" data-id="${h(r.id)}">
          <span class="r-em">${r.em}</span>
          <span class="slot-txt">
            <span class="r-name">${h(r.naam)}</span>
            <span class="r-meta">⏱ ${r.tijd} min${r.kcal ? ` · ${Math.round(r.kcal * PORTIE_FACTOR[state.settings.portie])} kcal` : ''}${r.m ? ` · ${Math.round(r.m.e * PORTIE_FACTOR[state.settings.portie])}g E` : ''}</span>
          </span>
        </button>
        <span class="slot-btns">
          <button class="mini-btn" data-action="open-slot" data-day="${d}" data-slot="${sl}" aria-label="Wissel">⇄</button>
          <button class="mini-btn" data-action="clear-slot" data-day="${d}" data-slot="${sl}" aria-label="Verwijder">✕</button>
        </span>
      </div></div>`;
  }

  function renderWeek() {
    const v = $('#view-week');
    const { checks, filled, total } = weekChecks();
    const okCount = checks.filter(c => c.ok).length;
    const today = todayKey();

    let html = `
      <div class="btn-row">
        <button class="btn primary" data-action="auto-fill">✨ Vul week aan</button>
        <button class="btn" data-action="surprise-week">🎲 Verras ons</button>
        <button class="btn" data-action="print-open">🖨️ Print</button>
      </div>
      <p class="sub" style="margin:2px 4px 12px">Weekcheck: <b>${okCount}/${checks.length} ✓</b> — details onder de dagen. Tik een maaltijd om te wisselen.</p>`;

    DAGEN.forEach(([d, dName], i) => {
      const isToday = d === today;
      const dm = dayMacros(d);
      html += `<div class="card day-card${isToday ? ' today' : ''}">
        <div class="day-head">
          <span class="day-name">${dName}</span>
          <span class="day-date">${fmtDate(dayDate(i))}</span>
          ${isToday ? '<span class="today-chip">vandaag</span>' : ''}
          ${dm ? `<span class="day-kcal">± ${dm.kc} kcal · ${dm.e}g E</span>` : ''}
        </div>
        ${activeSlots().map(([sl, slName]) => slotRow(d, sl, slName)).join('')}
      </div>`;
    });

    const dms = DAGEN.map(([d, dn]) => [dn, dayMacros(d)]).filter(x => x[1]);
    if (dms.length) {
      const avg = f => Math.round(dms.reduce((s, x) => s + x[1][f], 0) / dms.length);
      html += `<h2 class="section-title">📊 Macro's per dag <span class="sub">(p.p., portie ${state.settings.portie})</span></h2>
      <div class="card"><table class="macro-table">
        <tr><th></th><th>kcal</th><th>eiwit</th><th>vet</th><th>kh</th></tr>
        ${dms.map(([dn, m]) => `<tr><td>${dn.slice(0, 2)}</td><td>${m.kc}</td><td>${m.e} g</td><td>${m.v} g</td><td>${m.k} g</td></tr>`).join('')}
        <tr class="avg"><td>gem.</td><td>${avg('kc')}</td><td>${avg('e')} g</td><td>${avg('v')} g</td><td>${avg('k')} g</td></tr>
      </table></div>`;
    }

    html += `<h2 class="section-title">✅ Weekcheck</h2><div class="card">` +
      checks.map(c => `<div class="check-row ${c.ok ? 'check-ok' : 'check-warn'}">
        <span class="check-ico">${c.ok ? '✔︎' : '⚠️'}</span>
        <span class="check-text"><b>${h(c.label)}</b><span class="check-detail">${h(c.detail)}</span></span>
      </div>`).join('') + `</div>
      <div class="btn-row">
        <button class="btn ghost" data-action="new-week">📆 Nieuwe week starten</button>
      </div>
      <p class="sub" style="text-align:center;margin-top:4px">Nieuwe week = deze week wordt onthouden voor de variatiecheck.</p>`;

    v.innerHTML = html;
  }

  /* ---------- Picker ---------- */
  function showPicker(day, slot) {
    const dayName = (DAGEN.find(([d]) => d === day) || ['', day])[1];
    const slotName = (SLOTS.find(([s]) => s === slot) || ['', slot])[1];
    const rec = recentIds();
    const used = plannedIds();
    const current = state.plan[day] && state.plan[day][slot];

    let pool = RECIPES.filter(r => r.maal.includes(slot));
    if (pickerF.type !== 'alle') pool = pool.filter(r => r.tags[0] === pickerF.type);
    if (pickerF.snel) pool = pool.filter(r => r.tijd <= 20);
    if (pickerF.sport) pool = pool.filter(r => r.tags.includes('sport'));
    if (pickerF.q) {
      const q = pickerF.q.toLowerCase();
      pool = pool.filter(r => r.naam.toLowerCase().includes(q) || r.ing.some(([n]) => n.toLowerCase().includes(q)));
    }
    pool = pool.slice().sort((a, b) => {
      const sa = (used.has(a.id) ? 2 : 0) + (rec.has(a.id) ? 1 : 0) - (state.fav.includes(a.id) ? 0.5 : 0);
      const sb = (used.has(b.id) ? 2 : 0) + (rec.has(b.id) ? 1 : 0) - (state.fav.includes(b.id) ? 0.5 : 0);
      return sa - sb || a.naam.localeCompare(b.naam, 'nl');
    });

    const types = ['alle', 'vega', 'vis', 'kip', 'rund', 'varken'];
    const hasTypes = new Set(RECIPES.filter(r => r.maal.includes(slot)).map(r => r.tags[0]));

    openSheet(`
      <div class="sheet-head">
        <div class="sheet-title">${slotName} — ${h(dayName)}</div>
        <button class="sheet-close" data-action="close-sheet">✕</button>
      </div>
      <div class="btn-row" style="margin-top:0">
        <button class="btn" data-action="surprise-slot" data-day="${day}" data-slot="${slot}">🎲 Verras me</button>
        ${current ? `<button class="btn ghost" data-action="clear-slot-close" data-day="${day}" data-slot="${slot}">Vakje leegmaken</button>` : ''}
      </div>
      <input class="search-box" id="pickerSearch" type="search" placeholder="Zoek op naam of ingrediënt…" value="${h(pickerF.q)}" autocomplete="off">
      <div class="chips">
        ${types.filter(t => t === 'alle' || hasTypes.has(t)).map(t =>
          `<button class="chip ${pickerF.type === t ? 'active' : ''}" data-action="pick-type" data-day="${day}" data-slot="${slot}" data-v="${t}">${t === 'alle' ? 'Alles' : TYPE_LABEL[t]}</button>`).join('')}
        <button class="chip ${pickerF.snel ? 'active' : ''}" data-action="pick-snel" data-day="${day}" data-slot="${slot}">⚡ ≤ 20 min</button>
        <button class="chip ${pickerF.sport ? 'active' : ''}" data-action="pick-sport" data-day="${day}" data-slot="${slot}">💪 Sport</button>
      </div>
      <div>
        ${pool.map(r => `
          <button class="recipe-card" data-action="assign" data-day="${day}" data-slot="${slot}" data-id="${h(r.id)}">
            <span class="recipe-em">${r.em}</span>
            <span class="recipe-info">
              <span class="recipe-name">${current === r.id ? '✓ ' : ''}${h(r.naam)}</span>
              <span class="recipe-meta">
                <span>⏱ ${r.tijd} min</span>${r.kcal ? `<span>${Math.round(r.kcal * PORTIE_FACTOR[state.settings.portie])} kcal</span>` : ''}${r.m ? `<span>${Math.round(r.m.e * PORTIE_FACTOR[state.settings.portie])}g E</span>` : ''}<span>${TYPE_LABEL[r.tags[0]]}</span>
                ${used.has(r.id) && current !== r.id ? '<span class="badge gepland">al gepland</span>' : ''}
                ${rec.has(r.id) ? '<span class="badge recent">recent gegeten</span>' : ''}
                ${state.fav.includes(r.id) ? '<span>⭐️</span>' : ''}
              </span>
            </span>
          </button>`).join('') || '<div class="empty-state"><div class="big">🔍</div>Geen recepten gevonden met deze filters.</div>'}
      </div>`);

    const inp = $('#pickerSearch');
    inp.addEventListener('input', () => { pickerF.q = inp.value; refreshPickerList(day, slot); });
  }

  function refreshPickerList(day, slot) {
    // her-render maar bewaar zoekfocus
    const pos = $('#pickerSearch') ? $('#pickerSearch').selectionStart : 0;
    showPicker(day, slot);
    const inp = $('#pickerSearch');
    if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (e) {} }
  }

  /* ---------- Receptdetail ---------- */
  function showDetail(id) {
    const r = byId[id];
    if (!r) { hideSheet(); return; }
    if (detailPers === null) detailPers = state.settings.pers;
    if (!detailSlot || !r.maal.includes(detailSlot)) detailSlot = r.maal[0];
    const scale = (detailPers / 2) * PORTIE_FACTOR[state.settings.portie];
    const isFav = state.fav.includes(id);

    openSheet(`
      <div class="sheet-head">
        <div class="sheet-title">${r.em} ${h(r.naam)}</div>
        <button class="sheet-close" data-action="close-sheet">✕</button>
      </div>
      <div class="detail-meta">
        <span class="meta-pill">⏱ ${r.tijd} min</span>
        <span class="meta-pill">${TYPE_LABEL[r.tags[0]]}</span>
        ${r.tags.includes('sport') ? '<span class="meta-pill">💪 Sport</span>' : ''}
        <button class="meta-pill" data-action="fav" data-id="${h(id)}">${isFav ? '⭐️ Favoriet' : '☆ Favoriet'}</button>
      </div>
      ${r.m ? `<div class="macro-row">
        <div class="macro-box"><b>${Math.round(r.kcal * PORTIE_FACTOR[state.settings.portie])}</b><span>kcal p.p.</span></div>
        <div class="macro-box"><b>${Math.round(r.m.e * PORTIE_FACTOR[state.settings.portie])} g</b><span>eiwit</span></div>
        <div class="macro-box"><b>${Math.round(r.m.v * PORTIE_FACTOR[state.settings.portie])} g</b><span>vet</span></div>
        <div class="macro-box"><b>${Math.round(r.m.k * PORTIE_FACTOR[state.settings.portie])} g</b><span>koolh.</span></div>
      </div>` : ''}
      ${r.ing.length ? `
      <div class="portion-stepper">
        <button class="stepper-btn" data-action="det-minus">−</button>
        <span class="stepper-val">${detailPers} ${detailPers === 1 ? 'persoon' : 'personen'} · portie ${state.settings.portie}</span>
        <button class="stepper-btn" data-action="det-plus">+</button>
      </div>
      <h2 class="section-title" style="margin-top:4px">Ingrediënten</h2>
      <div class="card"><ul class="ing-list">
        ${r.ing.map(([n, q, note]) => `<li><span class="ing-qty">${qtyLabel(n, q, scale)}</span><span>${h(n)}${note ? ` <span class="sub">(${h(note)})</span>` : ''}${CATALOG[n] && CATALOG[n].p ? ' <span class="sub">· voorraadkast</span>' : ''}</span></li>`).join('')}
      </ul>
      <details class="nutri-details"><summary>📊 Voedingswaarde per ingrediënt (p.p.)</summary>
        <table class="nutri-table">
          <tr><th></th><th>kcal</th><th>eiwit</th><th>vet</th><th>kh</th></tr>
          ${r.ing.map(([n, q]) => { const t = ingNutr(n, q); return t ? `<tr><td>${h(n)}</td><td>${t.kc}</td><td>${t.e}</td><td>${t.v}</td><td>${t.k}</td></tr>` : ''; }).join('')}
        </table>
        <p class="sub" style="margin-top:6px">In grammen, per persoon, bij portie ${state.settings.portie}.</p>
      </details></div>` : ''}
      <h2 class="section-title">Bereiding</h2>
      <div class="card"><ol class="step-list">${r.stappen.map(s => `<li>${h(s)}</li>`).join('')}</ol>
      ${r.tip ? `<div class="tip-box">💡 ${h(r.tip)}</div>` : ''}</div>
      <h2 class="section-title">📅 Zet in het weekmenu</h2>
      <div class="card">
        ${r.maal.length > 1 ? `<div class="chips" style="padding-bottom:10px">${r.maal.map(m =>
          `<button class="chip ${detailSlot === m ? 'active' : ''}" data-action="det-slot" data-id="${h(id)}" data-v="${m}">${(SLOTS.find(([s]) => s === m) || ['', m])[1]}</button>`).join('')}</div>` : ''}
        <div class="plan-grid">
          ${DAGEN.map(([d, dn]) => {
            const occ = state.plan[d][detailSlot];
            return `<button class="day-btn" data-action="plan-here" data-id="${h(id)}" data-day="${d}">${dn.slice(0, 2)}${occ ? (occ === id ? ' ✓' : ' ·') : ''}</button>`;
          }).join('')}
        </div>
        <p class="sub" style="margin-top:8px">· = er staat al iets op die dag (wordt vervangen)</p>
      </div>`);
  }

  /* ---------- Receptenoverzicht ---------- */
  function renderRecipes() {
    const v = $('#view-recepten');
    const rec = recentIds();
    const used = plannedIds();
    const pf = PORTIE_FACTOR[state.settings.portie];
    let pool = RECIPES.slice();
    if (filters.maal !== 'alle') pool = pool.filter(r => r.maal.includes(filters.maal));
    if (filters.type !== 'alle') pool = pool.filter(r => r.tags[0] === filters.type);
    if (filters.snel) pool = pool.filter(r => r.tijd <= 20);
    if (filters.sport) pool = pool.filter(r => r.tags.includes('sport'));
    if (filters.fav) pool = pool.filter(r => state.fav.includes(r.id));
    if (filters.q) {
      const q = filters.q.toLowerCase();
      pool = pool.filter(r => r.naam.toLowerCase().includes(q) || r.ing.some(([n]) => n.toLowerCase().includes(q)));
    }

    const maalChips = [['alle', 'Alles'], ['ontbijt', 'Ontbijt'], ['lunch', 'Lunch'], ['diner', 'Diner'], ['snack', 'Snacks']];
    const typeChips = [['alle', 'Alle types'], ['vega', 'Veggie'], ['vis', 'Vis'], ['kip', 'Kip'], ['rund', 'Rund'], ['varken', 'Varken']];

    const card = r => `
      <div style="position:relative">
        <button class="recipe-card" data-action="open-recipe" data-id="${h(r.id)}" style="padding-right:46px">
          <span class="recipe-em">${r.em}</span>
          <span class="recipe-info">
            <span class="recipe-name">${h(r.naam)}</span>
            <span class="recipe-meta">
              <span>⏱ ${r.tijd} min</span>${r.kcal ? `<span>${Math.round(r.kcal * pf)} kcal</span>` : ''}${r.m ? `<span>${Math.round(r.m.e * pf)}g eiwit</span>` : ''}<span>${TYPE_LABEL[r.tags[0]]}</span>
              ${r.tags.includes('sport') ? '<span>💪</span>' : ''}
              ${used.has(r.id) ? '<span class="badge gepland">gepland</span>' : ''}
              ${rec.has(r.id) ? '<span class="badge recent">recent</span>' : ''}
            </span>
          </span>
        </button>
        <button class="fav-star ${state.fav.includes(r.id) ? 'is-fav' : ''}" data-action="fav" data-id="${h(r.id)}" style="position:absolute;right:6px;top:50%;transform:translateY(-50%)" aria-label="Favoriet">${state.fav.includes(r.id) ? '★' : '☆'}</button>
      </div>`;

    let listHtml = '';
    if (filters.maal === 'alle') {
      [['ontbijt', '☀️ Ontbijt'], ['lunch', '🥪 Lunch'], ['diner', '🍽 Diner'], ['snack', '🍎 Snacks']].forEach(([m, label]) => {
        const rs = pool.filter(r => r.maal[0] === m);
        if (rs.length) listHtml += `<div class="group-title">${label} · ${rs.length}</div>` + rs.map(card).join('');
      });
    } else {
      listHtml = pool.map(card).join('');
    }
    if (!listHtml) listHtml = '<div class="empty-state"><div class="big">🔍</div>Niets gevonden — pas je filters aan.</div>';

    v.innerHTML = `
      <input class="search-box" id="recipeSearch" type="search" placeholder="Zoek op naam of ingrediënt…" value="${h(filters.q)}" autocomplete="off">
      <div class="chips">${maalChips.map(([k, l]) => `<button class="chip ${filters.maal === k ? 'active' : ''}" data-action="chip-maal" data-v="${k}">${l}</button>`).join('')}</div>
      <div class="chips">${typeChips.map(([k, l]) => `<button class="chip ${filters.type === k ? 'active' : ''}" data-action="chip-type" data-v="${k}">${l}</button>`).join('')}
        <button class="chip ${filters.snel ? 'active' : ''}" data-action="chip-snel">⚡ ≤ 20 min</button>
        <button class="chip ${filters.sport ? 'active' : ''}" data-action="chip-sport">💪 Sport</button>
        <button class="chip ${filters.fav ? 'active' : ''}" data-action="chip-fav">⭐️ Favorieten</button>
      </div>
      ${listHtml}`;

    const inp = $('#recipeSearch');
    inp.addEventListener('input', () => {
      filters.q = inp.value;
      const pos = inp.selectionStart;
      renderRecipes();
      const inp2 = $('#recipeSearch');
      inp2.focus(); try { inp2.setSelectionRange(pos, pos); } catch (e) {}
    });
  }

  /* ---------- Boodschappenlijst ---------- */
  function renderList() {
    const v = $('#view-lijst');
    const { koop, cats, voorraad } = aggregate();
    if (!cats.length) {
      v.innerHTML = `<div class="empty-state"><div class="big">🛒</div>
        <p>Nog geen boodschappenlijst.<br>Plan eerst je week.</p>
        <div class="btn-row" style="justify-content:center;margin-top:14px"><button class="btn primary" data-action="goto-week">📅 Naar de weekplanner</button></div></div>`;
      return;
    }
    // opschonen van checked-keys die niet meer bestaan
    const validKeys = new Set();
    cats.forEach(c => koop[c].forEach(it => validKeys.add('i:' + it.name)));
    state.extras.forEach((x, i) => validKeys.add('x:' + i));
    Object.keys(state.checked).forEach(k => { if (!validKeys.has(k)) delete state.checked[k]; });

    let totalItems = 0, doneItems = 0;
    cats.forEach(c => koop[c].forEach(it => { totalItems++; if (state.checked['i:' + it.name]) doneItems++; }));
    state.extras.forEach((x, i) => { totalItems++; if (state.checked['x:' + i]) doneItems++; });

    let html = `
      <div class="card">
        <b>${totalItems - doneItems} artikelen te bestellen</b> <span class="sub">· voor ${state.settings.pers} pers., portie ${state.settings.portie}</span>
        <div class="progress-bar"><div class="progress-fill" style="width:${totalItems ? Math.round(doneItems / totalItems * 100) : 0}%"></div></div>
        <div class="btn-row">
          <button class="btn primary" data-action="copy-list">📋 Kopieer lijst</button>
          <button class="btn" data-action="print-open">🖨️ Print</button>
        </div>
        <p class="sub">Vink af wat je al hebt — dat gaat niet mee in de kopie. Plak per artikel in de zoekbalk van Collect & Go.</p>
      </div>`;

    cats.forEach(c => {
      html += `<div class="list-cat"><div class="list-cat-title">${h(CATEGORIES[c].label)}</div>` +
        koop[c].map(it => {
          const { label, advice } = listQtyLabel(it);
          const key = 'i:' + it.name;
          const done = !!state.checked[key];
          return `<button class="list-item ${done ? 'checked' : ''}" data-action="toggle-item" data-key="${h(key)}">
            <span class="list-check">✓</span>
            <span class="list-name">${h(it.name)}</span>
            <span class="list-qty">${label}${advice ? `<span class="list-advice">${h(advice)}</span>` : ''}</span>
          </button>`;
        }).join('') + '</div>';
    });

    html += `<div class="list-cat"><div class="list-cat-title">Eigen extra’s (koffie, wc-papier…)</div>
      ${state.extras.map((x, i) => {
        const key = 'x:' + i;
        const done = !!state.checked[key];
        return `<div style="position:relative">
          <button class="list-item ${done ? 'checked' : ''}" data-action="toggle-item" data-key="${key}" style="padding-right:46px">
            <span class="list-check">✓</span><span class="list-name">${h(x)}</span>
          </button>
          <button class="mini-btn" data-action="del-extra" data-i="${i}" style="position:absolute;right:8px;top:50%;transform:translateY(-50%)">✕</button>
        </div>`;
      }).join('')}
      <div class="extra-row">
        <input class="search-box" id="extraInput" type="text" placeholder="Voeg extra artikel toe…" style="margin-bottom:0" autocomplete="off">
        <button class="btn" data-action="add-extra">＋</button>
      </div></div>`;

    if (voorraad.length) {
      html += `<details class="gids-sec"><summary>🧂 Voorraadkast-check (${voorraad.length})</summary><div class="gids-body"><ul>
        ${voorraad.map(it => `<li>${h(it.name)} <span class="sub">· ${(() => { const l = listQtyLabel(it); return l.label; })()} nodig deze week</span></li>`).join('')}
      </ul><p class="sub" style="margin-top:8px">Waarschijnlijk in huis — check even voor je bestelt.</p></div></details>`;
    }

    v.innerHTML = html;
    const inp = $('#extraInput');
    if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') { addExtra(); } });
  }

  function addExtra() {
    const inp = $('#extraInput');
    const val = (inp && inp.value || '').trim();
    if (!val) return;
    state.extras.push(val.slice(0, 60));
    save();
    renderList();
    showToast('Toegevoegd aan de lijst');
  }

  function buildCopyText() {
    const { koop, cats, voorraad } = aggregate();
    const d = new Date(state.weekStart + 'T12:00:00');
    let out = `🛒 Collect & Go — week van ma ${fmtDate(d)} (${state.settings.pers} pers., portie ${state.settings.portie})\n`;
    cats.forEach(c => {
      const items = koop[c].filter(it => !state.checked['i:' + it.name]);
      if (!items.length) return;
      out += `\n${CATEGORIES[c].label.toUpperCase()}\n`;
      items.forEach(it => {
        const { label, advice } = listQtyLabel(it);
        out += `• ${it.name} — ${label}${advice ? ` (${advice})` : ''}\n`;
      });
    });
    const ex = state.extras.filter((x, i) => !state.checked['x:' + i]);
    if (ex.length) { out += `\nEXTRA\n`; ex.forEach(x => { out += `• ${x}\n`; }); }
    if (voorraad.length) out += `\nCheck voorraadkast: ${voorraad.map(it => it.name).join(', ')}\n`;
    return out;
  }

  function copyList() {
    const text = buildCopyText();
    const done = () => showToast('Lijst gekopieerd 📋 — plak in Collect & Go');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
    } else fallbackCopy(text, done);
  }

  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { showToast('Kopiëren lukte niet — probeer de printknop.'); }
    document.body.removeChild(ta);
  }

  /* ---------- Gids ---------- */
  function renderGids() {
    const v = $('#view-gids');
    const sec = (title, open, body) => `<details class="gids-sec"${open ? ' open' : ''}><summary>${title}</summary><div class="gids-body">${body}</div></details>`;
    let html = '';
    html += sec('🌱 Zo werkt onze clean maand', true, `<ul>${GIDS.regels.map(r => `<li>${h(r)}</li>`).join('')}</ul>`);
    html += sec('🔎 Label lezen in 10 seconden', false, `<ul>${GIDS.labelcheck.map(r => `<li>${h(r)}</li>`).join('')}</ul>`);
    html += sec(`✅ Dit mag in je kar (${GIDS.wel.length})`, false,
      `<p class="sub" style="margin-bottom:6px">Samengestelde producten die wél passen — en waarom.</p>` +
      GIDS.wel.map(p => `<div class="prod-item"><div class="prod-name">${h(p.n)}</div><div class="prod-why">${h(p.why)}</div></div>`).join(''));
    html += sec(`🚫 Dit laten we een maand staan (${GIDS.niet.length})`, false,
      GIDS.niet.map(p => `<div class="prod-item"><div class="prod-name">${h(p.n)}</div><div class="prod-why">${h(p.why)}</div><div class="prod-ruil">↪ ${h(p.ruil)}</div></div>`).join(''));
    html += sec('🍽 Porties & honger', false, `<ul>${GIDS.portie.map(r => `<li>${h(r)}</li>`).join('')}</ul>`);
    html += sec('📊 Macro’s & eiwit', false, `<ul>${GIDS.macros.map(r => `<li>${h(r)}</li>`).join('')}</ul>`);
    html += sec('🚚 Collect & Go-tips', false, `<ul>${GIDS.collectgo.map(r => `<li>${h(r)}</li>`).join('')}</ul>`);
    html += sec('📱 Over deze app', false, `<ul>${GIDS.overapp.map(r => `<li>${h(r)}</li>`).join('')}</ul>`);
    html += `<div class="data-badge">${dataCheck.errors.length === 0
      ? `✓ ${RECIPES.length} recepten geladen · datacheck oké`
      : `⚠️ ${dataCheck.errors.length} datafouten — zie console`}</div>`;
    v.innerHTML = html;
  }

  /* ---------- Instellingen ---------- */
  function showSettings() {
    const s = state.settings;
    openSheet(`
      <div class="sheet-head">
        <div class="sheet-title">⚙️ Instellingen</div>
        <button class="sheet-close" data-action="close-sheet">✕</button>
      </div>
      <div class="card">
        <div class="set-row">
          <span class="set-label">Personen<span class="set-sub">Recepten zijn voor 2 — lijst schaalt mee</span></span>
          <span class="seg">
            <button data-action="set-pers" data-v="-1">−</button>
            <button class="active" style="pointer-events:none">${s.pers}</button>
            <button data-action="set-pers" data-v="1">＋</button>
          </span>
        </div>
        <div class="set-row">
          <span class="set-label">Portiegrootte<span class="set-sub">Klein −20% · Groot +25% · Sport +50%</span></span>
          <span class="seg">
            ${['klein', 'normaal', 'groot', 'sport'].map(p => `<button class="${s.portie === p ? 'active' : ''}" data-action="set-portie" data-v="${p}">${p[0].toUpperCase() + p.slice(1)}</button>`).join('')}
          </span>
        </div>
        <div class="set-row">
          <span class="set-label">Snack per dag<span class="set-sub">Extra rij in de planner</span></span>
          <button class="switch ${s.snack ? 'on' : ''}" data-action="set-snack" aria-label="Snacks aan/uit"></button>
        </div>
      </div>
      <div class="card">
        <div class="set-row">
          <span class="set-label">Nieuwe week starten<span class="set-sub">Huidige week wordt onthouden voor de variatiecheck</span></span>
          <button class="btn small" data-action="new-week">Start</button>
        </div>
        <div class="set-row">
          <span class="set-label">Alles wissen<span class="set-sub">Plan, favorieten én geschiedenis</span></span>
          <button class="btn small danger" data-action="reset-all">Reset</button>
        </div>
      </div>
      <p class="sub" style="text-align:center">Alles staat lokaal op deze telefoon · v1</p>`);
  }

  /* ---------- Print ---------- */
  function showPrintSheet() {
    const opt = (key, label, sub) => `
      <button class="list-item ${printOpts[key] ? 'checked' : ''}" data-action="print-opt" data-k="${key}">
        <span class="list-check">✓</span>
        <span class="list-name">${label}<span class="set-sub">${sub}</span></span>
      </button>`;
    openSheet(`
      <div class="sheet-head">
        <div class="sheet-title">🖨️ Afdrukken</div>
        <button class="sheet-close" data-action="close-sheet">✕</button>
      </div>
      ${opt('menu', 'Weekmenu', 'Overzichtstabel voor op de koelkast')}
      ${opt('lijst', 'Boodschappenlijst', 'Per afdeling, met afvinkhokjes')}
      ${opt('recepten', 'Recepten compact', 'Alle geplande recepten op papier')}
      <div class="btn-row"><button class="btn primary" style="width:100%" data-action="print-go">Print / bewaar als PDF</button></div>
      <p class="sub" style="text-align:center">Lukt printen niet vanaf het beginscherm? Open de site dan even in Safari.</p>`);
  }

  function buildPrintHtml() {
    const d = new Date(state.weekStart + 'T12:00:00');
    const weekTxt = `Week van ma ${fmtDate(d)} · ${state.settings.pers} personen · portie ${state.settings.portie}`;
    let out = '';
    const slots = activeSlots();

    if (printOpts.menu) {
      out += `<div class="p-page"><div class="p-title">🥗 Weekmenu — Onze Clean Maand</div><div class="p-sub">${h(weekTxt)}</div>
      <table class="p-menu"><tr><th></th>${slots.map(([, n]) => `<th>${n}</th>`).join('')}</tr>
      ${DAGEN.map(([dk, dn], i) => `<tr><td class="p-day">${dn.slice(0, 2)} ${fmtDate(dayDate(i))}</td>
        ${slots.map(([sl]) => {
          const r = state.plan[dk][sl] && byId[state.plan[dk][sl]];
          return `<td>${r ? `<span class="p-r">${r.em} ${h(r.naam)}</span><br><span class="p-t">${r.tijd} min${r.m ? ` · ${Math.round(r.kcal * PORTIE_FACTOR[state.settings.portie])} kcal · ${Math.round(r.m.e * PORTIE_FACTOR[state.settings.portie])}g E` : ''}</span>` : '—'}</td>`;
        }).join('')}</tr>`).join('')}
      </table>`;
      const pdms = DAGEN.map(([dk]) => dayMacros(dk)).filter(Boolean);
      if (pdms.length) {
        const a = f => Math.round(pdms.reduce((s, m) => s + m[f], 0) / pdms.length);
        out += `<div class="p-note">Gemiddeld p.p. per dag: ${a('kc')} kcal · eiwit ${a('e')} g · vet ${a('v')} g · koolhydraten ${a('k')} g (portie ${state.settings.portie}).</div>`;
      }
      out += `</div>`;
    }

    if (printOpts.lijst) {
      const { koop, cats, voorraad } = aggregate();
      if (cats.length) {
        out += `<div class="p-page"><div class="p-title">🛒 Boodschappenlijst</div><div class="p-sub">${h(weekTxt)} · afgevinkte items niet afgedrukt</div><div class="p-cols">`;
        cats.forEach(c => {
          const items = koop[c].filter(it => !state.checked['i:' + it.name]);
          if (!items.length) return;
          out += `<div class="p-cat"><h3>${h(CATEGORIES[c].label)}</h3>` +
            items.map(it => { const { label, advice } = listQtyLabel(it); return `<div class="p-item"><span class="box"></span>${h(it.name)}<span class="q">${label}${advice ? ` · ${h(advice)}` : ''}</span></div>`; }).join('') + '</div>';
        });
        const ex = state.extras.filter((x, i) => !state.checked['x:' + i]);
        if (ex.length) out += `<div class="p-cat"><h3>Extra</h3>${ex.map(x => `<div class="p-item"><span class="box"></span>${h(x)}</div>`).join('')}</div>`;
        out += `</div>${voorraad.length ? `<div class="p-note">Voorraadkast checken: ${voorraad.map(it => h(it.name)).join(', ')}.</div>` : ''}</div>`;
      }
    }

    if (printOpts.recepten) {
      const seen = new Set();
      const f = scaleFactor();
      const items = [];
      DAGEN.forEach(([dk]) => slots.forEach(([sl]) => {
        const id = state.plan[dk][sl];
        if (id && !seen.has(id) && byId[id] && byId[id].ing.length) { seen.add(id); items.push(byId[id]); }
      }));
      if (items.length) {
        out += `<div class="p-page"><div class="p-title">📖 Recepten deze week</div><div class="p-sub">${h(weekTxt)}</div>` +
          items.map(r => `<div class="p-recipe"><h3>${r.em} ${h(r.naam)}</h3>
            <div class="p-meta">${r.tijd} min · ${TYPE_LABEL[r.tags[0]]}${r.m ? ` · p.p.: ${Math.round(r.kcal * PORTIE_FACTOR[state.settings.portie])} kcal · E ${Math.round(r.m.e * PORTIE_FACTOR[state.settings.portie])} g · V ${Math.round(r.m.v * PORTIE_FACTOR[state.settings.portie])} g · K ${Math.round(r.m.k * PORTIE_FACTOR[state.settings.portie])} g` : ''}</div>
            <div class="p-ing">${r.ing.map(([n, q, note]) => ingLine(n, q, note, f)).join(' · ')}</div>
            <ol>${r.stappen.map(s => `<li>${h(s)}</li>`).join('')}</ol></div>`).join('') + '</div>';
      }
    }
    return out || '<div class="p-page"><div class="p-title">Niets te printen</div></div>';
  }

  function doPrint() {
    $('#print-root').innerHTML = buildPrintHtml();
    hideSheet();
    setTimeout(() => window.print(), 60);
  }

  /* ---------- Acties ---------- */
  function setSlot(day, slot, id) {
    state.plan[day][slot] = id;
    save();
  }

  function newWeek() {
    if (!confirm('Nieuwe week starten? Het huidige menu wordt onthouden voor de variatiecheck en de planner wordt leeggemaakt.')) return;
    const ids = [...plannedIds()].filter(id => id !== 'restjes');
    if (ids.length) {
      state.history.unshift({ weekStart: state.weekStart, ids });
      state.history = state.history.slice(0, 8);
    }
    state.plan = emptyPlan();
    state.checked = {};
    state.weekStart = computeWeekStart(false);
    save();
    hideSheet();
    if (location.hash !== '#week') location.hash = 'week'; else renderTab();
    showToast('Nieuwe week — veel succes! 💪');
  }

  const actions = {
    'close-sheet': () => closeSheet(),
    'goto-week': () => { location.hash = 'week'; },
    'open-slot': el => { pickerF.q = ''; go(`kies/${el.dataset.day}/${el.dataset.slot}`); },
    'open-recipe': el => { detailPers = null; go(`r/${encodeURIComponent(el.dataset.id)}`); },
    'clear-slot': el => { setSlot(el.dataset.day, el.dataset.slot, null); renderTab(); },
    'clear-slot-close': el => { setSlot(el.dataset.day, el.dataset.slot, null); closeSheet(); showToast('Vakje leeggemaakt'); },
    'assign': el => { setSlot(el.dataset.day, el.dataset.slot, el.dataset.id); closeSheet(); showToast('Gepland ✔︎'); },
    'surprise-slot': el => {
      const { day, slot } = el.dataset;
      const used = plannedIds();
      const rec = recentIds();
      let pool = poolFor(slot).filter(r => !used.has(r.id));
      const freshPool = pool.filter(r => !rec.has(r.id));
      if (freshPool.length) pool = freshPool;
      if (!pool.length) pool = poolFor(slot);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) { setSlot(day, slot, pick.id); closeSheet(); showToast(`${pick.em} ${pick.naam}`); }
    },
    'pick-type': el => { pickerF.type = pickerF.type === el.dataset.v ? 'alle' : el.dataset.v; showPicker(el.dataset.day, el.dataset.slot); },
    'pick-snel': el => { pickerF.snel = !pickerF.snel; showPicker(el.dataset.day, el.dataset.slot); },
    'pick-sport': el => { pickerF.sport = !pickerF.sport; showPicker(el.dataset.day, el.dataset.slot); },
    'auto-fill': () => autoFill(false),
    'surprise-week': () => {
      const has = [...plannedIds()].length > 0;
      if (has && !confirm('De hele week opnieuw laten samenstellen? Je huidige keuzes worden vervangen.')) return;
      autoFill(true);
    },
    'new-week': () => newWeek(),
    'print-open': () => go('print'),
    'print-opt': el => { printOpts[el.dataset.k] = !printOpts[el.dataset.k]; showPrintSheet(); },
    'print-go': () => doPrint(),
    'settings-open': () => go('set'),
    'fav': el => {
      const id = el.dataset.id;
      const i = state.fav.indexOf(id);
      if (i >= 0) state.fav.splice(i, 1); else state.fav.push(id);
      save();
      const raw = (location.hash || '').slice(1);
      if (raw.startsWith('r/')) showDetail(id); else renderTab();
    },
    'chip-maal': el => { filters.maal = el.dataset.v; renderRecipes(); },
    'chip-type': el => { filters.type = filters.type === el.dataset.v ? 'alle' : el.dataset.v; renderRecipes(); },
    'chip-snel': () => { filters.snel = !filters.snel; renderRecipes(); },
    'chip-sport': () => { filters.sport = !filters.sport; renderRecipes(); },
    'chip-fav': () => { filters.fav = !filters.fav; renderRecipes(); },
    'toggle-item': el => {
      const k = el.dataset.key;
      if (state.checked[k]) delete state.checked[k]; else state.checked[k] = true;
      save();
      renderList();
    },
    'add-extra': () => addExtra(),
    'del-extra': el => {
      const i = +el.dataset.i;
      // verschuif checked-keys netjes mee
      const newChecked = {};
      Object.keys(state.checked).forEach(k => {
        if (!k.startsWith('x:')) { newChecked[k] = true; return; }
        const xi = +k.slice(2);
        if (xi === i) return;
        newChecked['x:' + (xi > i ? xi - 1 : xi)] = true;
      });
      state.extras.splice(i, 1);
      state.checked = newChecked;
      save();
      renderList();
    },
    'copy-list': () => copyList(),
    'det-minus': () => { detailPers = Math.max(1, (detailPers || state.settings.pers) - 1); reopenDetail(); },
    'det-plus': () => { detailPers = Math.min(8, (detailPers || state.settings.pers) + 1); reopenDetail(); },
    'det-slot': el => { detailSlot = el.dataset.v; showDetail(el.dataset.id); },
    'plan-here': el => {
      const id = el.dataset.id;
      const r = byId[id];
      const slot = (r.maal.includes(detailSlot) ? detailSlot : r.maal[0]);
      setSlot(el.dataset.day, slot, id);
      showToast(`Gepland: ${el.dataset.day} · ${slot} ✔︎`);
      location.hash = 'week';
    },
    'set-pers': el => {
      state.settings.pers = Math.min(8, Math.max(1, state.settings.pers + (+el.dataset.v)));
      save(); showSettings(); renderChrome();
    },
    'set-portie': el => { state.settings.portie = el.dataset.v; save(); showSettings(); renderChrome(); },
    'set-snack': () => { state.settings.snack = !state.settings.snack; save(); showSettings(); },
    'reset-all': () => {
      if (!confirm('Alles wissen: weekplan, favorieten, geschiedenis en instellingen. Zeker?')) return;
      state = freshState();
      save();
      hideSheet();
      location.hash = 'week';
      renderTab();
      showToast('Alles gewist');
    }
  };

  function reopenDetail() {
    const raw = (location.hash || '').slice(1);
    if (raw.startsWith('r/')) showDetail(decodeURIComponent(raw.slice(2)));
  }

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const fn = actions[el.dataset.action];
    if (fn) { e.preventDefault(); fn(el); }
  });

  document.querySelectorAll('.tab').forEach(b => {
    b.addEventListener('click', () => { location.hash = b.dataset.tab; });
  });
  $('#btnSettings').addEventListener('click', () => go('set'));
  $('#btnPrintTop').addEventListener('click', () => go('print'));
  $('#sheetBackdrop').addEventListener('click', closeSheet);

  window.addEventListener('hashchange', onHash);

  /* ---------- Start ---------- */
  if (!storageOK) showToast('Let op: privé-modus — je plan wordt niet bewaard.');
  onHash();
})();
