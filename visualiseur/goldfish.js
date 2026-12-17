// Goldfish : tester un deck seul, sur téléphone, avec ses proxies.
// Automatisé : mélange, main de départ et mulligan de Londres (premier gratuit en Commander),
// dégagement / pioche à chaque tour, terrains qui arrivent engagés, fetchlands, paiement du mana,
// taxe de commandant, retour du commandant en zone de commandement, rappels de déclencheurs
// (entretien, fin de tour, atterrissage, lancement), jetons du deck, attaques et dégâts au poisson,
// annulation illimitée, partie sauvegardée et statistiques par deck.
'use strict';

const API = 'https://api.scryfall.com';
const CLE_CARTES = 'goldfish-cartes-v2';
const CLE_PARTIE = 'goldfish-partie-v1';
const CLE_HISTO = 'goldfish-historique-v1';
const CLE_REGLAGES = 'goldfish-reglages-v1';
const DUREE = 30 * 24 * 3600 * 1000;
const COULEURS = ['W', 'U', 'B', 'R', 'G'];
const TYPES_BASE = ['Plains', 'Island', 'Swamp', 'Mountain', 'Forest'];

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const cle = n => n.toLowerCase().split(' // ')[0].trim();
const pause = ms => new Promise(r => setTimeout(r, ms));
const melanger = t => { for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };

let donnees = null, cache = {}, textesFr = {};
let partie = null;           // état de la partie en cours (sérialisable)
let pile = [];               // états précédents, pour Annuler
let choix = { projet: null, cmd: 0 };
let reglages = { piocheT1: true, auto: true, mullGratuit: true };

try { Object.assign(reglages, JSON.parse(localStorage.getItem(CLE_REGLAGES) || '{}')); } catch { /* défaut */ }
try {
  const brut = JSON.parse(localStorage.getItem(CLE_CARTES) || '{}');
  if (brut.t && Date.now() - brut.t < DUREE) cache = brut.cartes || {};
} catch { /* stockage indisponible */ }
const sauverCache = () => { try { localStorage.setItem(CLE_CARTES, JSON.stringify({ t: Date.now(), cartes: cache })); } catch { /* plein */ } };
const sauverReglages = () => { try { localStorage.setItem(CLE_REGLAGES, JSON.stringify(reglages)); } catch { /* */ } };

// ---------- Scryfall ----------
let derniere = 0;
async function appel(url, options) {
  const attente = derniere + 110 - Date.now();
  if (attente > 0) await pause(attente);
  derniere = Date.now();
  const r = await fetch(url, { ...options, headers: { Accept: 'application/json', ...(options?.headers || {}) } });
  if (r.status === 404) return null;
  if (r.status === 429) { await pause(1000); return appel(url, options); }
  if (!r.ok) throw new Error(`Scryfall ${r.status}`);
  return r.json();
}
const imgsDe = c => c.image_uris ? [c.image_uris.normal] : (c.card_faces || []).map(f => f.image_uris?.normal).filter(Boolean);
function resumer(c) {
  const fl = c.card_faces || [c];
  return {
    en: c.name, oracle: c.oracle_id, layout: c.layout, cmc: c.cmc ?? 0, ci: c.color_identity || [],
    produit: c.produced_mana || [], mots: c.keywords || [],
    faces: fl.map(f => ({
      nom: f.name, type: f.type_line || c.type_line || '', cout: f.mana_cost ?? c.mana_cost ?? '',
      texte: f.oracle_text ?? c.oracle_text ?? '', f: f.power ?? c.power ?? null, e: f.toughness ?? c.toughness ?? null,
      loy: f.loyalty ?? c.loyalty ?? null,
    })),
    img: imgsDe(c), fr: null, imgFr: null, frCherche: false,
  };
}
const info = nom => cache[cle(nom)];
async function charger(noms, progression) {
  const manquants = [...new Set(noms.filter(n => !info(n)))];
  for (let i = 0; i < manquants.length; i += 75) {
    progression?.(`Cartes Scryfall… ${i}/${manquants.length}`);
    const lot = manquants.slice(i, i + 75);
    const rep = await appel(`${API}/cards/collection`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifiers: lot.map(name => ({ name })) }),
    });
    for (const c of rep?.data || []) {
      const r = resumer(c);
      cache[cle(c.name)] = r;
      for (const f of c.card_faces || []) cache[cle(f.name)] ??= r;
    }
    for (const n of rep?.not_found || []) cache[cle(n.name)] = { en: n.name, absente: true, faces: [{ nom: n.name, type: '', cout: '', texte: '' }], img: [], ci: [], cmc: 0, produit: [], mots: [], frCherche: true };
  }
  const sansFr = [...new Set(noms.map(info).filter(c => c && !c.frCherche))];
  for (let i = 0; i < sansFr.length; i += 18) {
    progression?.(`Images françaises… ${i}/${sansFr.length}`);
    const lot = sansFr.slice(i, i + 18);
    const q = 'lang:fr (' + lot.map(c => `!"${cle(c.en).replace(/"/g, '')}"`).join(' or ') + ')';
    let url = `${API}/cards/search?unique=cards&order=released&dir=desc&q=${encodeURIComponent(q)}`;
    while (url) {
      let rep = null;
      try { rep = await appel(url); } catch { /* images anglaises */ }
      for (const fr of rep?.data || []) {
        const c = lot.find(x => x.oracle === fr.oracle_id);
        if (!c || c.imgFr) continue;
        const faces = fr.card_faces || [fr];
        c.fr = fr.printed_name || faces.map(f => f.printed_name).filter(Boolean).join(' // ') || null;
        c.imgFr = imgsDe(fr);
        // Texte et ligne de type imprimés en français (affichage) ; l'Oracle anglais reste pour les automatismes.
        c.texteFr = faces.map(f => f.printed_text ?? fr.printed_text ?? null);
        c.typeFr = faces.map(f => f.printed_type_line ?? fr.printed_type_line ?? null);
      }
      url = rep?.has_more ? rep.next_page : null;
    }
    lot.forEach(c => { c.frCherche = true; });
  }
  sauverCache();
}

// ---------- Données du deck ----------
const projet = id => donnees.projets.find(p => p.id === id);
const versionActive = p => p.versions.find(v => v.version === p.actif) || p.versions.at(-1);
// Textes français enregistrés dans le dépôt (textes-fr.json) : traductions faites à la main pour les cartes
// sans version française, sinon traductions officielles reprises de Forge.
const frStocke = (nom, face = 0) => textesFr[nom.split(' // ')[face] ?? nom.split(' // ')[0]] || null;
const nomFr = n => { const s = frStocke(n); return (s?.manuel && s.nom) || info(n)?.fr?.split(' // ')[0] || s?.nom || n.split(' // ')[0]; };
const court = n => nomFr(n).split(',')[0];
const defJeton = id => donnees.jetons?.[id] || { nom: id, nom_fr: id, type_fr: '', couleurs: [], pt: null, texte: '' };

function listeDeck(p, iCmd) {
  const v = versionActive(p), cfg = v.configurations[iCmd] || v.configurations[0];
  const cartes = [];
  for (const s of v.sections) for (const c of s.cartes) for (let k = 0; k < c.n; k++) cartes.push(c.nom);
  for (const a of cfg.ajouts || []) cartes.push(a);
  return { v, cfg, cartes };
}

// ---------- Analyse des textes Oracle ----------
const sansRappel = t => t.replace(/\(([^)]*)\)/g, (m, x) => /^\{T\}: Add/.test(x) ? x : '');
function faceDe(carte) { const i = info(carte.nom); return i?.faces?.[carte.face || 0] || i?.faces?.[0] || { type: '', cout: '', texte: '' }; }
function typeDe(carte) {
  if (carte.jeton) { const d = defJeton(carte.jeton); return (d.type || d.type_fr || '') + ' Token' + (/Créature/.test(d.type_fr) ? ' Creature' : '') + (/[Aa]rtefact/.test(d.type_fr) ? ' Artifact' : ''); }
  if (carte.cache) return 'Creature';
  let t = faceDe(carte).type;
  if (carte.anime && carte.anime === partie?.tour && !/Creature/.test(t)) t += ' Creature';
  if (carte.typePlus) t += carte.typePlus;
  const s = seuilStation(carte);
  return s && (carte.m?.autre || 0) >= s && !/Creature/.test(t) ? t + ' Creature' : t;
}
// Vaisseaux (Station) : créature-artefact à partir de N marqueurs de charge (gardés dans m.autre).
function seuilStation(carte) {
  const t = faceDe(carte).texte || '';
  if (!/\bStation\b/.test(t)) return 0;
  const m = t.match(/It's an artifact creature at (\d+)\+/) || [...t.matchAll(/STATION (\d+)\+/g)].pop();
  return m ? +m[1] : 0;
}
function texteDe(carte) {
  if (carte.cache) return '';
  if (carte.jeton) return defJeton(carte.jeton).texte || '';
  return faceDe(carte).texte || '';
}
// Textes affichés : français imprimé si Scryfall le connaît, sinon Oracle anglais.
function texteAffiche(carte, face = carte.face || 0) {
  if (carte.jeton) { const d = defJeton(carte.jeton); return d.texte_fr ?? d.texte ?? ''; }
  const i = info(carte.nom), s = frStocke(i?.faces?.[face]?.nom || carte.nom);
  if (s?.manuel && s.texte) return s.texte;
  return i?.texteFr?.[face] || s?.texte || i?.faces?.[face]?.texte || '';
}
function typeAffiche(carte, face = carte.face || 0) {
  if (carte.jeton) return defJeton(carte.jeton).type_fr || '';
  const i = info(carte.nom), s = frStocke(i?.faces?.[face]?.nom || carte.nom);
  if (s?.manuel && s.type) return s.type;
  return i?.typeFr?.[face] || s?.type || i?.faces?.[face]?.type || '';
}
const est = (carte, t) => typeDe(carte).includes(t);
const estTerrain = carte => est(carte, 'Land');
const estCreature = carte => est(carte, 'Creature');
const estPermanentType = type => /Creature|Artifact|Enchantment|Planeswalker|Land|Battle/.test(type) && !/Instant|Sorcery/.test(type);

// Capacités de mana « {T}: Add … ». Renvoie [{ n, c: 'WUBRGC', sac }]
function capacitesMana(carte, identite) {
  const texte = sansRappel(texteDe(carte));
  const res = [];
  for (const ligne of texte.split('\n')) {
    // Terrains filtres ({W/B}, {T}: Add {W}{W}…) et Skycloud Expanse ({1}, {T}: Add {W}{U}) : simplifiés en un mana de l'une des deux couleurs.
    const filtre = ligne.match(/^\{([WUBRG])\/([WUBRG])\}, \{T\}: Add/) || ligne.match(/^\{1\}, \{T\}: Add \{([WUBRG])\}\{([WUBRG])\}\.?$/);
    if (filtre) { res.push({ n: 1, c: filtre[1] + filtre[2], sac: false, vie: 0 }); continue; }
    const m = ligne.match(/^\{T\}(, Pay (\d+) life|, Sacrifice [^:]+)?: Add ([^.]+)\.(.*)$/);
    if (!m) continue;
    const sac = /Sacrifice/.test(m[1] || '');
    const quoi = m[3];
    const vie = (m[2] ? +m[2] : 0) + (/deals 1 damage to you/.test(m[4] || '') ? 1 : 0);
    const av = res.length;
    if (/land you control could produce/.test(quoi)) {
      res.push({ n: 1, c: 'L', sac });
    } else if (/any color|any type/.test(quoi)) {
      const id = /commander's color identity/.test(quoi) ? (identite.length ? identite.join('') : 'C') : 'WUBRG';
      const n = /^two mana/.test(quoi) ? 2 : /^three mana/.test(quoi) ? 3 : 1;
      res.push({ n, c: id, sac });
    } else if (/ or /.test(quoi)) {
      const c = [...quoi.matchAll(/\{([WUBRGC])\}/g)].map(x => x[1]).join('');
      if (c) res.push({ n: 1, c, sac });
    } else if (/^(\{[WUBRGC]\})+$/.test(quoi.trim())) {
      const sy = [...quoi.matchAll(/\{([WUBRGC])\}/g)].map(x => x[1]);
      // {B}{R} : deux couleurs différentes → simplifié en deux manas au choix parmi elles.
      res.push({ n: sy.length, c: [...new Set(sy)].join(''), sac });
    }
    for (let k = av; k < res.length; k++) res[k].vie = vie;
  }
  if (!res.length && estTerrain(carte) && !carte.jeton) {
    const prod = info(carte.nom)?.produit || [];
    if (prod.length && !/Search your library/.test(texte)) res.push({ n: 1, c: prod.join(''), sac: false });
  }
  return res;
}
// Une source = la meilleure de ses capacités (union des couleurs, quantité max).
function source(carte, identite) {
  const caps = capacitesMana(carte, identite);
  if (!caps.length) return null;
  const seul = /Spend this mana only to cast (a|an) planeswalker spell/.test(texteDe(carte)) ? 'Planeswalker' : /can't be spent to cast a nonartifact spell/.test(texteDe(carte)) ? 'Artifact' : null;
  // peine : PV perdus quand la source est utilisée (terrains douloureux, « Pay 1 life ») ;
  // si la source a aussi une capacité gratuite (souvent {C}), on ne paie que pour une couleur.
  const peine = Math.max(0, ...caps.map(c => c.vie || 0));
  return { uid: carte.uid, n: Math.max(...caps.map(c => c.n)), c: [...new Set(caps.flatMap(c => [...c.c]))].join(''), sac: caps.every(c => c.sac), seul, peine, peineSiCouleur: peine > 0 && caps.some(c => !c.vie) };
}
// Terrains jouables par tour : 1 + « You may play an additional land » (Exploration, Dryade, Burgeoning…).
function terrainsMax() {
  return 1 + partie.zones.champ.map(u => partie.cartes[u]).reduce((a, c) => a + (/[Yy]ou may play an additional land/.test(texteDe(c)) ? 1 : /[Yy]ou may play two additional lands/.test(texteDe(c)) ? 2 : 0), 0);
}
function peutAgir(carte) {
  if (!estCreature(carte) || !carte.malade) return true;
  return aLeMot(carte, 'Haste');
}
function aLeMot(carte, mot) {
  if (carte.jeton) return new RegExp(`\\b${mot}\\b`, 'i').test(defJeton(carte.jeton).texte || '');
  return (info(carte.nom)?.mots || []).includes(mot);
}
// pour : ligne de type du sort à payer (le mana réservé, comme le Mémorial de Gideon, n'est compté que s'il convient).
function sourcesDispo(pour = null) {
  const id = partie.identite;
  const l = partie.zones.champ.map(u => partie.cartes[u]).filter(c => !c.engage && peutAgir(c)).map(c => source(c, id)).filter(Boolean);
  // « Un mana d'un type qu'un terrain que vous contrôlez pourrait produire » : couleurs des autres terrains.
  const terres = [...new Set(partie.zones.champ.map(u => partie.cartes[u]).filter(estTerrain).map(c => source(c, id)).filter(s => s && !s.c.includes('L')).flatMap(s => [...s.c]))].join('');
  for (const s of l) if (s.c.includes('L')) s.c = s.c.replace('L', '') + terres || 'C';
  // Effets globaux sur les types de terrain : Dryade du bosquet ilysien (tous les types de base), Yavimaya (Forêt).
  const champ = partie.zones.champ.map(u => partie.cartes[u]);
  let ajout = '';
  if (champ.some(c => /Lands you control are every basic land type/.test(texteDe(c)))) ajout += 'WUBRG';
  if (champ.some(c => /Each land is a Forest/.test(texteDe(c)))) ajout += 'G';
  if (ajout) {
    for (const c of champ.filter(c => estTerrain(c) && !c.engage && peutAgir(c))) {
      const s = l.find(x => x.uid === c.uid);
      if (s) s.c = [...new Set(s.c + ajout)].join('');
      else l.push({ uid: c.uid, n: 1, c: ajout, sac: false });
    }
  }
  return l.filter(s => !s.seul || (pour && pour.includes(s.seul)));
}
function resumeMana() {
  const s = sourcesDispo();
  const total = s.reduce((a, x) => a + x.n, 0);
  const couleurs = new Set(s.flatMap(x => [...x.c]));
  return { total, couleurs: ['W', 'U', 'B', 'R', 'G', 'C'].filter(c => couleurs.has(c)) };
}

// Coût → { generique, symboles:[ensembles de couleurs], x, vie }
function lireCout(cout) {
  const r = { generique: 0, pips: [], x: 0 };
  for (const [, s] of (cout || '').matchAll(/\{([^}]+)\}/g)) {
    if (/^\d+$/.test(s)) r.generique += +s;
    else if (s === 'X') r.x++;
    else if (COULEURS.includes(s) || s === 'C') r.pips.push({ c: s });
    else if (/^2\/[WUBRG]$/.test(s)) r.pips.push({ c: s[2], ou2: true });
    else if (/^[WUBRG]\/P$/.test(s)) r.pips.push({ c: s[0], phy: true });
    else if (/^[WUBRG]\/[WUBRG]$/.test(s)) r.pips.push({ c: s[0] + s[2] });
    else if (/^[WUBRG]\/[WUBRG]\/P$/.test(s)) r.pips.push({ c: s[0] + s[2], phy: true });
    else if (s === 'S') r.generique += 1;
  }
  return r;
}
const valeurCout = c => { const l = lireCout(c); return l.generique + l.pips.length; };

// Paiement automatique : affecte les sources aux symboles colorés (recherche en profondeur),
// puis le générique avec les sources restantes. Préfère les sources mono-couleur, garde les
// Trésors (sacrifiés) pour la fin et utilise d'abord le reste d'une source déjà engagée.
function payer(cout, sup = 0, pour = null, extra = {}) {
  const l = lireCout(cout);
  l.generique += sup;
  const sources = sourcesDispo(pour);
  const unites = [];
  for (const s of sources) for (let k = 0; k < s.n; k++) unites.push({ uid: s.uid, c: s.c, sac: s.sac, k, peine: s.peine || 0, peineSiCouleur: s.peineSiCouleur });
  // Convocation, Improvisation, Fouille : créatures, artefacts dégagés ou cartes du cimetière en renfort.
  const pris0 = new Set(sources.map(s => s.uid));
  const champ = partie.zones.champ.map(u => partie.cartes[u]).filter(x => !x.engage && !pris0.has(x.uid));
  if (extra.convoke) for (const x of champ.filter(estCreature)) unites.push({ uid: x.uid, c: couleursDe(x), k: 0, renfort: true });
  if (extra.improvise) for (const x of champ.filter(x => est(x, 'Artifact') && !(extra.convoke && estCreature(x)))) unites.push({ uid: x.uid, c: '', k: 0, renfort: true });
  if (extra.delve) for (const u of partie.zones.cim) if (u !== extra.delve) unites.push({ uid: u, c: '', k: 0, renfort: true, fouille: true });
  const poids = u => (u.sac ? 100 : 0) + (u.renfort ? 60 : 0) + (u.fouille ? 10 : 0) + (u.peine ? 3 : 0) + u.c.length * 2 + (u.c === 'C' ? -1 : 0);
  unites.sort((a, b) => poids(a) - poids(b));
  let vie = 0;
  const pips = [];
  for (const p of l.pips) {
    const possible = unites.some(u => [...p.c].some(c => u.c.includes(c)));
    if (p.phy && !possible) { vie += 2; continue; }
    if (p.ou2 && !possible) { l.generique += 2; continue; }
    pips.push(p);
  }
  pips.sort((a, b) => unites.filter(u => [...a.c].some(c => u.c.includes(c))).length - unites.filter(u => [...b.c].some(c => u.c.includes(c))).length);
  const pris = new Set();
  const dfs = i => {
    if (i === pips.length) return true;
    for (let j = 0; j < unites.length; j++) {
      if (pris.has(j) || ![...pips[i].c].some(c => unites[j].c.includes(c))) continue;
      pris.add(j);
      if (dfs(i + 1)) return true;
      pris.delete(j);
    }
    return false;
  };
  if (!dfs(0)) {
    const manque = pips.filter(p => !unites.some(u => [...p.c].some(c => u.c.includes(c)))).map(p => p.c[0]);
    return { ok: false, raison: manque.length ? `il manque ${[...new Set(manque)].map(c => '{' + c + '}').join(' ')}` : 'couleurs insuffisantes' };
  }
  const engages = () => new Set([...pris].map(j => unites[j].uid));
  const pourPips = new Set(pris);
  let reste = l.generique;
  while (reste > 0) {
    const deja = engages();
    let best = -1, bestScore = Infinity;
    unites.forEach((u, j) => {
      if (pris.has(j)) return;
      const score = (deja.has(u.uid) ? -1000 : 0) + poids(u);
      if (score < bestScore) { bestScore = score; best = j; }
    });
    if (best < 0) return { ok: false, raison: `il manque ${reste} mana` };
    pris.add(best); reste--;
  }
  for (const j of pris) { const u = unites[j]; if (u.peine && (!u.peineSiCouleur || (pourPips.has(j) && u.c !== 'C'))) vie += u.peine; }
  const tous = [...engages()];
  const exil = tous.filter(u => partie.zones.cim.includes(u));
  const uids = tous.filter(u => !exil.includes(u));
  return { ok: true, uids, vie, exil, sac: uids.filter(u => sources.find(s => s.uid === u)?.sac) };
}
function maxX(cout, sup = 0, pour = null) {
  let x = 0;
  while (x < 40 && payer(cout, sup + x + 1, pour).ok) x++;
  return x;
}

// Terrain qui arrive engagé ? Gère les « unless » courants (fastlands, slowlands, checklands, shocklands, bondlands).
function arriveEngage(carte) {
  const t = sansRappel(texteDe(carte));
  const autres0 = partie.zones.champ.map(u => partie.cartes[u]).filter(c => c.uid !== carte.uid && estTerrain(c));
  let k;
  if ((k = t.match(/you may pay (\d+) life\. If you don't, it enters tapped/))) return { engage: false, vie: +k[1] };
  if ((k = t.match(/you may reveal an? ([A-Z][a-z]+)(?: or an? ([A-Z][a-z]+))? card from your hand\. If you don't, [^.]* enters tapped/))) {
    const ty = [k[1], k[2]].filter(Boolean);
    return { engage: !partie.zones.main.some(u => u !== carte.uid && ty.some(x => typeDe(partie.cartes[u]).includes(x))) };
  }
  if (/If you control two or more other lands, [^.]* enters tapped/.test(t)) return { engage: autres0.length >= 2 };
  const m = t.match(/(?:This land|This artifact|This creature|[^.\n]*?) enters (?:the battlefield )?tapped([^.\n]*)\./);
  if (!m) return { engage: false };
  const suite = m[1] || '';
  if (!/unless/.test(suite)) return { engage: true };
  const autres = partie.zones.champ.map(u => partie.cartes[u]).filter(c => c.uid !== carte.uid && estTerrain(c));
  if (/two or fewer other lands/.test(suite)) return { engage: autres.length > 2 };
  if (/two or more other lands/.test(suite)) return { engage: autres.length < 2 };
  if (/pay 2 life/.test(suite)) return { engage: false, vie: 2 };
  if ((k = suite.match(/(two|three|four) or more other (Plains|Island|Swamp|Mountain|Forest)/))) return { engage: autres.filter(c => typeDe(c).includes(k[2])).length < NOMBRES[k[1]] };
  if ((k = suite.match(/(two|three) or more basic lands/))) return { engage: autres.filter(c => typeDe(c).includes('Basic')).length < NOMBRES[k[1]] };
  if (/two or more opponents/.test(suite)) return { engage: false };
  if (/basic land/.test(suite)) return { engage: !autres.some(c => typeDe(c).includes('Basic')) };
  const types = [...suite.matchAll(/\b(Plains|Island|Swamp|Mountain|Forest)\b/g)].map(x => x[1]);
  if (types.length) return { engage: !autres.some(c => types.some(ty => typeDe(c).includes(ty))) };
  if (/legendary creature|legendary/.test(suite)) return { engage: !partie.zones.champ.some(u => /Legendary Creature/.test(typeDe(partie.cartes[u]))) };
  return { engage: false, doute: true };
}

// « Search your library for a basic Forest or Plains card » → filtre de recherche.
function analyseRecherche(texte) {
  const m = sansRappel(texte).match(/[Ss]earch your library for (an?|up to \w+|two|three) ([^.]*?) cards?(,| and| with|\.)([^\n]*)/);
  if (!m) return null;
  const desc = m[2];
  const types = [...desc.matchAll(/\b(Plains|Island|Swamp|Mountain|Forest)\b/g)].map(x => x[1]);
  const terrain = /land/.test(desc) || types.length > 0;
  return {
    basique: /basic/.test(desc), types, terrain, desc,
    champ: /onto the battlefield/.test(m[4]), engage: /onto the battlefield tapped/.test(m[4]),
    nombre: /up to two|two/.test(m[1]) ? 2 : /three/.test(m[1]) ? 3 : 1,
  };
}
function correspond(carte, r) {
  const t = typeDe(carte);
  if (r.terrain && !t.includes('Land')) return false;
  if (r.basique && !t.includes('Basic')) return false;
  if (r.types.length && !r.types.some(x => t.includes(x))) return false;
  return true;
}

// Capacités de loyauté : « +1: … », « −2: … », « 0: … » (Scryfall) ou « [+1]: … » (Forge).
function capacitesLoyaute(carte) {
  if (carte.jeton) return [];
  const res = [];
  for (const ligne of texteDe(carte).split('\n')) {
    const m = ligne.match(/^\[?([+−\-]?)(\d+|X)\]?:\s*(.+)$/);
    if (!m) continue;
    const n = m[2] === 'X' ? null : +m[2];
    res.push({ cout: m[1] === '+' ? n : m[1] ? (n === null ? null : -n) : 0, signe: m[1] === '+' ? '+' : m[1] ? '−' : '', brut: m[2], texte: m[3] });
  }
  // Même capacité dans le texte français (« +1 : … »), dans le même ordre.
  const fr = texteAffiche(carte).split('\n').map(l => l.match(/^\[?([+−\-]?)(\d+|X)\]?\s*:\s*(.+)$/)).filter(Boolean);
  if (fr.length === res.length) res.forEach((r, k) => { r.fr = fr[k][3]; });
  else {
    // Nombre de lignes différent : on apparie par coût de loyauté, dans l'ordre.
    const reste = fr.map(m => ({ cle: (m[1] && m[1] !== '+' ? '−' : m[1]) + m[2], texte: m[3] }));
    for (const r of res) { const i = reste.findIndex(x => x.cle === r.signe + r.brut); if (i >= 0) { r.fr = reste[i].texte; reste.splice(0, i + 1); } }
  }
  res.forEach(r => { r.aff = r.fr || r.texte; });
  return res;
}
const NOMBRES = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
// Jetons qu'un texte crée, parmi ceux de la carte source : [{ id, n }]
function jetonsDuTexte(carte, texte) {
  const m = texte.match(/[Cc]reate (a|an|one|two|three|four|five|six|seven|eight|nine|ten|\d+|X) ([^.]*?)tokens?/);
  if (!m) return [];
  const n = NOMBRES[m[1]] ?? (parseInt(m[1], 10) || 1);
  const js = jetonsDuDeck().filter(j => j.sources.some(s => cle(s) === cle(carte.nom)));
  if (!js.length) return [];
  const desc = m[2].toLowerCase();
  const score = j => { const d = defJeton(j.id); let s = 0; for (const mot of (d.nom + ' ' + (d.type || '')).toLowerCase().split(/\s+/)) if (mot.length > 2 && desc.includes(mot)) s += 2; if (d.pt && desc.includes(d.pt)) s += 3; return s; };
  const best = js.map(j => [j, score(j)]).sort((a, b) => b[1] - a[1])[0];
  if (js.length > 1 && best[1] === 0) return [];
  return [{ id: best[0].id, n }];
}
function activerLoyaute(uid, i, x = 0) {
  const c = partie.cartes[uid];
  const cap = capacitesLoyaute(c)[i];
  if (!cap) return;
  memoriser();
  const delta = cap.cout === null ? (cap.signe === '−' ? -x : x) : cap.cout;
  c.m = c.m || {};
  c.m.loy = (c.m.loy || 0) + delta;
  c.pwTour = partie.tour;
  const nom = court(c.nom);
  journal(`${nom} ${cap.signe}${cap.brut} (loyauté ${c.m.loy}) : ${cap.aff}`);
  const js = jetonsDuTexte(c, cap.texte);
  for (const j of js) creerJeton(j.id, j.n);
  if (/[Yy]ou gain (\d+) life/.test(cap.texte)) gagnerVie(+cap.texte.match(/[Yy]ou gain (\d+) life/)[1], nom);
  if (/[Dd]raw a card/.test(cap.texte) && !/[Dd]raw a card for each|then discard/.test(cap.texte)) piocher(1);
  if (/[Dd]raw two cards/.test(cap.texte)) piocher(2);
  const emb = cap.texte.match(/emblem with "([^"]*)"/);
  if (emb) creerEmbleme(nom, emb[1], (cap.aff.match(/emblème avec [«"]\s*([^»"]*?)\s*[»"]/) || [])[1]);
  if (/put a \+1\/\+1 counter on each creature you control/i.test(cap.texte)) for (const u of partie.zones.champ) { const x2 = partie.cartes[u]; if (estCreature(x2)) { x2.m = x2.m || {}; x2.m.p1 = (x2.m.p1 || 0) + 1; } }
  const fait = js.length || emb || /gain \d+ life|[Dd]raw (a card|two cards)|\+1\/\+1 counter on each creature you control/.test(cap.texte);
  const regard = cap.texte.match(/[Ll]ook at the top (\w+) cards/);
  const r = analyseRecherche(cap.texte);
  if (!fait && !regard) toast(`${nom} ${cap.signe}${cap.brut} : ${cap.aff}`, [], 9000);
  if (r) toast(`${nom} : chercher dans la bibliothèque ?`, [['Chercher', () => feuilleRecherche(r, nom)]]);
  if (c.m.loy <= 0) deplacer(uid, 'cim');
  fin();
  // « Regardez les N cartes du dessus… le reste au-dessous » : la feuille s'ouvre directement.
  if (regard) {
    const k = NOMBRES[regard[1]] || parseInt(regard[1], 10) || 1;
    feuilleDessus(Math.min(k, partie.zones.bib.length), 'voir', /rest on the bottom/.test(cap.texte) ? 'bibDessous' : 'bib', `${nom} ${cap.signe}${cap.brut}`, cap.aff);
  }
}
// ---------- Marqueurs du joueur : énergie et expérience ----------
// Montrés comme des jetons sur le plateau (à côté des emblèmes) ; touche un jeton pour l'ajuster.
function gagnerEnergie(n) {
  if (n <= 0) return 0;
  const bonus = partie.zones.champ.filter(u => /If you would get one or more \{E\}[^.]*, you get that many plus one \{E\} instead/.test(texteDe(partie.cartes[u]))).length;
  partie.energie = (partie.energie || 0) + n + bonus;
  return n + bonus;
}
function gagnerExperience(n = 1) { partie.experience = (partie.experience || 0) + n; return n; }
function payerEnergie(n, qui) {
  if ((partie.energie || 0) < n) { toast(`${qui} : il faut ${n} énergie (tu en as ${partie.energie || 0}).`); return false; }
  partie.energie -= n;
  partie.energiePayee = (partie.energiePayeeTour === partie.tour ? partie.energiePayee || 0 : 0) + n;
  partie.energiePayeeTour = partie.tour;
  return true;
}
function prolifererJoueur() {
  let n = 0;
  if (partie.energie > 0) { partie.energie++; n++; }
  if (partie.experience > 0) { partie.experience++; n++; }
  return n;
}
// Le deck utilise-t-il ce marqueur ? (pour montrer le jeton même à 0)
function deckUtilise(re) {
  partie._utilise = partie._utilise || {};
  if (!(re.source in partie._utilise)) partie._utilise[re.source] = Object.values(partie.cartes).some(c => !c.jeton && re.test(faceDe(c).texte || ''));
  return partie._utilise[re.source];
}
const RE_ENERGIE = /\{E\}|energy counter/, RE_EXP = /experience counter/;
// Proxy du marqueur dans le deck (clé « Énergie » ou « Expérience » de proxies.json), sinon le symbole.
const CLE_MARQUEUR = { energie: 'Énergie', experience: 'Expérience' };
function imageMarqueur(k) { return projet(partie?.projet || choix.projet)?.proxies?.[CLE_MARQUEUR[k]]?.[0] || ''; }
function symboleMarqueur(k, sym) { const src = imageMarqueur(k); return src ? `<img class="proxy-marqueur" alt="" src="${esc(src)}">` : `<span>${sym}</span>`; }
function jetonsJoueur() {
  const l = [];
  if (partie.energie || deckUtilise(RE_ENERGIE)) l.push(`<button class="jeton-joueur energie" data-a="marq:energie" aria-label="Énergie">${symboleMarqueur('energie', '⚡')}<b>${partie.energie || 0}</b><small>Énergie</small></button>`);
  if (partie.experience || deckUtilise(RE_EXP)) l.push(`<button class="jeton-joueur experience" data-a="marq:experience" aria-label="Expérience">${symboleMarqueur('experience', '★')}<b>${partie.experience || 0}</b><small>Expérience</small></button>`);
  if (partie.monarque) l.push(`<button class="jeton-joueur monarque" data-a="marq:monarque" aria-label="Monarque"><span>👑</span><b></b><small>Monarque</small></button>`);
  return l.join('');
}
function feuilleMarqueur(k) {
  const noms = { energie: 'Énergie', experience: 'Expérience', monarque: 'Monarque' };
  if (k === 'monarque') return ouvrir(`<h2>Monarque</h2><p class="sous">Tu pioches une carte à chaque fin de tour.</p><div class="boutons"><button data-a="retirer">Ne plus être le monarque</button><button class="principal" data-a="ok">Fermer</button></div>`, a => { if (a === 'retirer') { memoriser(); partie.monarque = false; fermer(); fin(); } if (a === 'ok') fermer(); });
  let v = partie[k] || 0;
  const src = imageMarqueur(k);
  ouvrir(`<h2>${noms[k]}</h2><p class="sous">Marqueurs ${k === 'energie' ? "d'énergie" : "d'expérience"} que tu possèdes.</p>
    ${src ? `<img class="proxy-marqueur-grand" alt="${noms[k]}" src="${esc(src)}">` : ''}
    <div class="compteur"><button data-a="-">−</button><b id="valx">${v}</b><button data-a="+">+</button></div>
    <div class="boutons"><button class="principal" data-a="ok">Valider</button></div>`, a => {
    if (a === '-') v = Math.max(0, v - 1);
    if (a === '+') v++;
    if (a === 'ok') { fermer(); if (v !== (partie[k] || 0)) { memoriser(); journal(`${noms[k]} : ${partie[k] || 0} → ${v}.`); partie[k] = v; } return fin(); }
    $('#valx').textContent = v;
  });
}
// ---------- Emblèmes ----------
// Créés par les capacités de loyauté (« You get an emblem with "…" »). Affichés sous le mana ;
// « Creatures you control get +N/+N » s'applique à la force et à l'endurance, « Whenever you cast
// a spell, this emblem deals N damage » (Chandra) touche le poisson, les « At the beginning of… »
// sont rappelés à chaque tour. Le reste est affiché pour mémoire.
function emblemes() { return partie.emblemes || (partie.emblemes = []); }
function creerEmbleme(source, texte, aff) {
  emblemes().push({ source, texte, aff: aff || texte });
  journal(`Emblème obtenu (${source}) : ${aff || texte}`);
  toast(`Emblème obtenu (${source}) : ${aff || texte}`, [], 7000);
}
function bonusEmblemes(c) {
  if (!estCreature(c)) return [0, 0];
  let f = 0, e = 0;
  for (const x of emblemes()) {
    const m = x.texte.match(/Creatures you control get \+(\d+)\/\+(\d+)/);
    if (m) { f += +m[1]; e += +m[2]; }
  }
  return [f, e];
}
function feuilleEmbleme(i) {
  const e = emblemes()[i];
  if (!e) return;
  ouvrir(`<h2>Emblème : ${esc(e.source)}</h2><p>${esc(e.aff)}</p>
    <div class="boutons"><button data-a="retirer">Retirer l'emblème</button><button class="principal" data-a="ok">Fermer</button></div>`, a => {
    if (a === 'retirer') { memoriser(); emblemes().splice(i, 1); journal(`Emblème retiré (${e.source}).`); fermer(); return fin(); }
    if (a === 'ok') fermer();
  });
}
// Gain de points de vie et ses déclencheurs (« Whenever you gain life, … ») : Ajani résolu,
// Frère de bande d'Ajani, Voie du mentor, Lyra archange de l'aube… Une fois par gain.
function gagnerVie(n, origine = '') {
  if (n <= 0) return;
  partie.vie += n;
  const effets = [];
  const champ = partie.zones.champ.map(u => partie.cartes[u]);
  const nom = c => c.jeton ? defJeton(c.jeton).nom_fr : court(c.nom);
  const ajouter = (c, k, v = 1) => { c.m = c.m || {}; c.m[k] = (c.m[k] || 0) + v; };
  for (const c of champ) {
    for (const l of texteDe(c).split('\n').map(l => l.replace(/"[^"]*"/g, '')).filter(l => !/^\[/.test(l) && /[Ww]henever you gain life/.test(l))) {
      if (/loyalty counter on each planeswalker you control/.test(l)) {
        const pws = champ.filter(x => est(x, 'Planeswalker'));
        pws.forEach(x => ajouter(x, 'loy'));
        effets.push(`${nom(c)} : +1 loyauté sur ${pws.length} planeswalker${pws.length > 1 ? 's' : ''}`);
      } else if (/loyalty counter on/.test(l)) {
        ajouter(c, 'loy'); effets.push(`${nom(c)} : +1 loyauté`);
      } else if (/\+1\/\+1 counter on each (\w+) you control/.test(l)) {
        const type = l.match(/\+1\/\+1 counter on each (\w+) you control/)[1];
        const cibles = champ.filter(x => estCreature(x) && (type === 'creature' || typeDe(x).includes(type)));
        cibles.forEach(x => ajouter(x, 'p1'));
        effets.push(`${nom(c)} : +1/+1 sur ${cibles.length} ${type === 'creature' ? 'créature' : type}${cibles.length > 1 ? 's' : ''}`);
      } else if (/\+1\/\+1 counter on (this|it|[A-Z])/.test(l)) {
        ajouter(c, 'p1'); effets.push(`${nom(c)} : +1/+1`);
      } else effets.push(`${nom(c)} : ${l}`);
    }
  }
  journal(`+${n} PV${origine ? ' (' + origine + ')' : ''}${effets.length ? ' → ' + effets.join(' ; ') : ''}.`);
  if (effets.length) toast(`Gain de vie : ${effets.join(' ; ')}`);
}
function proliferer() {
  memoriser();
  let n = 0;
  for (const u of partie.zones.champ) {
    const c = partie.cartes[u];
    for (const k of ['p1', 'loy', 'autre']) if (c.m?.[k] > 0) { c.m[k]++; n++; }
  }
  n += prolifererJoueur();
  journal(`Prolifération : ${n} marqueur${n > 1 ? 's' : ''} ajouté${n > 1 ? 's' : ''}.`);
  fin();
}
function feuilleStation(uid) {
  const c = partie.cartes[uid];
  const s = seuilStation(c);
  const dispo = partie.zones.champ.map(u => partie.cartes[u]).filter(x => x.uid !== uid && estCreature(x) && !x.engage);
  if (!dispo.length) return toast('Aucune créature dégagée pour stationner.');
  ouvrir(`<h2>Stationner ${esc(court(c.nom))}</h2><p class="sous">${c.m?.autre || 0}/${s} marqueurs de charge. Touche une créature à engager : elle ajoute autant de charges que sa force.</p>
    <div class="grille-cartes">${dispo.map(x => `<div data-a="t:${x.uid}">${carteHtml(x)}<small class="discret">+${Math.max(0, force(x))}</small></div>`).join('')}</div>`, a => {
    if (!a.startsWith('t:')) return;
    const x = partie.cartes[a.slice(2)];
    fermer(); memoriser();
    x.engage = true;
    c.m = c.m || {};
    const avant = c.m.autre || 0;
    c.m.autre = avant + Math.max(0, force(x));
    const nx = x.jeton ? defJeton(x.jeton).nom_fr : court(x.nom);
    journal(`${court(c.nom)} : stationné par ${nx}, ${c.m.autre}/${s} charges.`);
    if (avant < s && c.m.autre >= s) toast(`${court(c.nom)} devient une créature-artefact (${faceDe(c).f ?? '?'}/${faceDe(c).e ?? '?'}).`, [], 7000);
    fin();
  });
}
// Saheeli, créatrice radieuse : au début du combat, payer {E}{E}{E} pour copier un permanent en 5/5 artefact avec célérité.
function copieSaheeli() {
  const s = partie.zones.champ.map(u => partie.cartes[u]).find(c => /you may pay \{E\}\{E\}\{E\}\. When you do, create a token that's a copy of target permanent you control, except it's a 5\/5/.test(texteDe(c)));
  if (!s || (partie.energie || 0) < 3) return;
  toast(`${court(s.nom)} : ${partie.energie} énergie, copier un permanent en 5/5 ?`, [['Copier', () => {
    const cibles = partie.zones.champ.map(u => partie.cartes[u]).filter(x => !estTerrain(x) || estCreature(x))
      .sort((a, b) => (estCreature(b) - estCreature(a)) || (valeurCout(faceDe(b).cout) - valeurCout(faceDe(a).cout)));
    ouvrir(`<h2>Copie de ${esc(court(s.nom))}</h2><p class="sous">{E}{E}{E} : copie 5/5 artefact avec célérité, sacrifiée en fin de tour.</p><div class="grille-cartes">${cibles.map(x => `<div data-a="t:${x.uid}">${carteHtml(x)}</div>`).join('')}</div>`, a => {
      if (!a.startsWith('t:')) return;
      fermer(); memoriser();
      const x = partie.cartes[a.slice(2)];
      payerEnergie(3, court(s.nom));
      const u = nouvelleCarte(x.nom, { copie: true, jeton: x.jeton, face: x.face });
      entrer(u);
      Object.assign(partie.cartes[u], { proto: [5, 5], typePlus: (estCreature(x) ? '' : ' Artifact Creature').replace(/^$/, est(x, 'Artifact') ? '' : ' Artifact'), malade: false, finTour: 'sac' });
      journal(`${court(s.nom)} : copie 5/5 de ${x.jeton ? defJeton(x.jeton).nom_fr : court(x.nom)} (célérité, sacrifiée en fin de tour).`);
      fin();
    });
  }, true]], 15000);
}
// Début de tour : les jetons Chat de Worzel (« {T}: Put a loyalty counter on each planeswalker ») en un geste.
function chatsLoyaute() {
  const chats = partie.zones.champ.map(u => partie.cartes[u]).filter(c => /(^|\n)\{T\}: Put a loyalty counter on each planeswalker you control/.test(texteDe(c)) && !c.engage && peutAgir(c));
  const pws = partie.zones.champ.map(u => partie.cartes[u]).filter(c => est(c, 'Planeswalker'));
  if (!chats.length || !pws.length) return;
  const n = chats.length;
  toast(`${n} chat${n > 1 ? 's' : ''} prêt${n > 1 ? 's' : ''} : +${n} loyauté sur ${pws.length} planeswalker${pws.length > 1 ? 's' : ''}`, [[`Engager ${n > 1 ? 'les ' + n + ' chats' : 'le chat'}`, () => {
    memoriser();
    const vivants = chats.filter(c => partie.cartes[c.uid] && !partie.cartes[c.uid].engage);
    const ps = partie.zones.champ.map(u => partie.cartes[u]).filter(c => est(c, 'Planeswalker'));
    vivants.forEach(c => { partie.cartes[c.uid].engage = true; });
    for (const p of ps) { p.m = p.m || {}; p.m.loy = (p.m.loy || 0) + vivants.length; }
    journal(`${vivants.length} chat${vivants.length > 1 ? 's' : ''} engagé${vivants.length > 1 ? 's' : ''} : +${vivants.length} loyauté sur ${ps.length} planeswalker${ps.length > 1 ? 's' : ''}.`);
    fin();
  }, true]], 15000);
}
function loyauteChacun(uid) {
  memoriser();
  const src = partie.cartes[uid];
  src.engage = true;
  const pws = partie.zones.champ.map(u => partie.cartes[u]).filter(c => est(c, 'Planeswalker'));
  for (const c of pws) { c.m = c.m || {}; c.m.loy = (c.m.loy || 0) + 1; }
  journal(`${src.jeton ? defJeton(src.jeton).nom_fr : court(src.nom)} : +1 loyauté sur ${pws.length} planeswalker${pws.length > 1 ? 's' : ''}.`);
  fin();
}

// ---------- État de la partie ----------
let compteurUid = 0;
function nouvelleCarte(nom, extra = {}) {
  const uid = 'c' + (++compteurUid) + Math.random().toString(36).slice(2, 5);
  partie.cartes[uid] = { uid, nom, face: 0, engage: false, malade: false, m: {}, mod: 0, ...extra };
  return uid;
}
function sauver() { try { localStorage.setItem(CLE_PARTIE, JSON.stringify(partie)); } catch { /* */ } }
function memoriser() { pile.push(JSON.stringify(partie)); if (pile.length > 80) pile.shift(); }
function annuler() {
  if (!pile.length) return toast('Rien à annuler.');
  partie = JSON.parse(pile.pop());
  sauver(); rendre(); toast('Action annulée.');
}
function journal(texte) { partie.journal.unshift({ t: partie.tour, texte }); if (partie.journal.length > 300) partie.journal.pop(); }
function zoneDe(uid) { return Object.keys(partie.zones).find(z => partie.zones[z].includes(uid)); }
function retirer(uid) { const z = zoneDe(uid); if (z) partie.zones[z] = partie.zones[z].filter(x => x !== uid); return z; }

function demarrer(p, iCmd) {
  const { v, cfg, cartes } = listeDeck(p, iCmd);
  // Identité couleur du commandant (Scryfall), à défaut les symboles de son coût.
  const id = info(cfg.nom)?.ci?.length ? info(cfg.nom).ci : [...new Set((info(cfg.nom)?.faces || []).flatMap(f => (f.cout || '').match(/[WUBRG]/g) || []))];
  partie = {
    projet: p.id, version: v.version, cmd: cfg.nom, iCmd, tour: 0, vie: 40, adv: 40, degatsCmd: 0, terrains: 0,
    lancesCmd: 0, identite: id, mulligans: 0, garde: false, fini: false, journal: [], cartes: {},
    zones: { bib: [], main: [], champ: [], cim: [], exil: [], cmd: [], compagnon: [] },
    stats: { manaTour: [], terrainsTour: [], cmdTour: null, victoire: null, pioches: 0, debut: Date.now() },
  };
  partie.zones.cmd.push(nouvelleCarte(cfg.nom, { estCmd: true }));
  if (p.compagnon) partie.zones.compagnon.push(nouvelleCarte(p.compagnon, { compagnon: true }));
  partie.zones.bib = melanger(cartes.map(n => nouvelleCarte(n)));
  pile = [];
  piocherMain(7);
  journal(`Partie lancée avec ${court(cfg.nom)} (${v.version}, ${cartes.length + 1} cartes).`);
  sauver(); rendre();
}
function piocherMain(n) {
  partie.zones.bib.push(...partie.zones.main.splice(0));
  melanger(partie.zones.bib);
  partie.zones.main = partie.zones.bib.splice(0, n);
}
function piocher(n = 1, silencieux = false) {
  let k = 0;
  for (; k < n; k++) {
    const u = partie.zones.bib.shift();
    if (!u) { toast('Bibliothèque vide !'); break; }
    partie.zones.main.push(u);
  }
  partie.stats.pioches += k;
  if (!silencieux && k) journal(`Pioche ${k} carte${k > 1 ? 's' : ''}.`);
  return k;
}

// Arrivée sur le champ de bataille, avec les automatismes.
function entrer(uid, opts = {}) {
  const c = partie.cartes[uid];
  retirer(uid);
  partie.zones.champ.push(uid);
  c.malade = true;
  c.engage = !!opts.engage;
  c.m = c.m || {};
  const f = faceDe(c);
  delete c.jetonsAuto;
  if (!c.jeton && f.loy != null && !c.m.loy) c.m.loy = +f.loy || 0;
  const mc = !c.jeton && texteDe(c).match(/enters with (a|an|one|two|three|four|five|six) (\+1\/\+1|[a-z]+) counters? on it/);
  if (mc) { const n = NOMBRES[mc[1]] || 1; if (mc[2] === '+1/+1') c.m.p1 = (c.m.p1 || 0) + n; else c.m.autre = (c.m.autre || 0) + n; }
  if (estTerrain(c) && !opts.engage) {
    const a = arriveEngage(c);
    if (a.engage) c.engage = true;
    if (a.vie) { if (reglages.auto) { partie.vie -= a.vie; journal(`${court(c.nom)} : ${a.vie} points de vie payés pour l'avoir dégagé.`); } }
    if (a.doute) toast(`${court(c.nom)} arrive dégagé (condition à vérifier).`);
  }
  // Déclencheurs d'arrivée des autres permanents.
  observateursArrivee(c);
  if (estTerrain(c)) {
    const atterr = partie.zones.champ.map(u => partie.cartes[u]).filter(x => x.uid !== uid && /Landfall|Whenever a land (you control )?enters|Whenever one or more lands (you control )?enter/.test(texteDe(x)));
    const restants = atterr.filter(x => !atterrissageAuto(x));
    if (restants.length) rappel('Atterrissage', restants);
  }
  if (!c.jeton && /When (this|[^,]*?) enters|enters, /.test(texteDe(c)) && !estTerrain(c)) {
    const lignesEtb = texteDe(c).split('\n');
    const etb = lignesEtb.find(l => /\bWhen\b[^,]*? enters|^[A-Z][a-z]+ \d+ \(When /.test(l)) || lignesEtb.find(l => /When (this|[^,]*?) enters|enters, /.test(l)) || '';
    if (!revelerJusqua(c, etb) && !arriveeAuto(c, etb, opts)) rappel('Arrivée', [c]);
    const r = analyseRecherche(etb);
    if (r) toast(`${court(c.nom)} : chercher dans la bibliothèque ?`, [['Chercher', () => feuilleRecherche(r, court(c.nom))]]);
  }
  if (estTerrain(c) && !c.jeton) {
    for (const l of texteDe(c).split('\n').filter(l => /^When [^,]*? enters/.test(l))) {
      if (/enters untapped/.test(l) && c.engage) continue;
      const r = analyseRecherche(l);
      if (r) toast(`${court(c.nom)} : sacrifier et chercher un terrain ?`, [['Chercher', () => activerRecherche(uid, true)]]);
      else if (!arriveeAuto(c, l)) rappel('Arrivée', [c]);
    }
  }
  // Jetons proposés seulement si la carte les crée en arrivant (sinon : boutons « Créer » de sa fiche, capacités de loyauté).
  if (!c.jetonsAuto && !est(c, 'Planeswalker') && (texteDe(c).split('\n').some(l => /enters/.test(l) && /[Cc]reate/.test(l)))) proposerJetons(c);
}
// ---------- Capacités activées, options des sorts ----------
const RC = '(\\{[^}\\s]+\\}(?:\\{[^}\\s]+\\})*)'; // suite de symboles de coût
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function couleursDe(x) {
  if (x.jeton) return (defJeton(x.jeton).couleurs || []).join('');
  return [...new Set(lireCout(faceDe(x).cout).pips.flatMap(p => [...p.c]))].filter(k => COULEURS.includes(k)).join('');
}
function appliquerPaiement(r) {
  for (const u of r.uids) if (partie.cartes[u]) partie.cartes[u].engage = true;
  for (const u of r.sac) quitterChamp(u, 'cim');
  for (const u of r.exil || []) { retirer(u); partie.zones.exil.push(u); }
  if (r.vie) partie.vie -= r.vie;
}
// Paie un coût (en excluant éventuellement la carte qui s'engage elle-même), puis fait l'action.
function payerPuis(titre, cout, sup, faire, { exclure = null } = {}) {
  memoriser();
  const ex = exclure && partie.cartes[exclure], av = ex?.engage;
  if (ex) ex.engage = true;
  const r = payer(cout, sup);
  if (ex) ex.engage = av;
  if (!r.ok) {
    pile.pop();
    toast(`${titre} : impossible de payer ${cout || ''} (${r.raison}).`, [['Quand même', () => { memoriser(); faire(); fin(); }]]);
    return;
  }
  appliquerPaiement(r);
  if (cout || sup) journal(`${titre} : ${[cout, sup > 0 ? `{${sup}}` : ''].filter(Boolean).join(' + ')} payé${r.vie ? `, ${r.vie} PV` : ''}.`);
  faire();
  fin();
}
function demanderX(titre, cout, sup, cb, exclure = null) {
  const ex = exclure && partie.cartes[exclure], av = ex?.engage;
  if (ex) ex.engage = true;
  const lx = Math.max(1, lireCout(cout).x);
  const max = Math.floor(maxX(cout, sup) / lx);
  if (ex) ex.engage = av;
  let x = max;
  ouvrir(`<h2>${esc(titre)}</h2><p class="sous">Valeur de X (au plus ${max} avec le mana disponible)</p>
    <div class="compteur"><button data-a="-">−</button><b id="valx">${x}</b><button data-a="+">+</button></div>
    <div class="boutons"><button class="principal" data-a="ok">Valider X = <span id="valx2">${x}</span></button></div>`, a => {
    if (a === '-') x = Math.max(0, x - 1);
    if (a === '+') x++;
    if (a === 'ok') { fermer(); cb(x); return; }
    $('#valx').textContent = x; $('#valx2').textContent = x;
  });
}
// Capacités activées hors mana et loyauté : « coût : effet » (terrains utilitaires, artefacts, créatures…).
function capacitesActivees(c) {
  if (c.cache) return [];
  const lignes = sansRappel(texteDe(c)).split('\n').map(l => l.trim());
  const re = /^((?:\{[^}]+\}|,|\s|Pay (?:\{E\})+|Pay [^,:]+|Sacrifice [^,:]+|Tap (?:an|two|three) untapped [^,:]+|Discard [^,:]+|Exile [^,:]+ from your graveyard|Remove [^,:]+)+): (.+)$/;
  // Lignes françaises dans le même ordre, si elles correspondent une à une.
  const tousEn = lignes.filter(l => re.test(l));
  const fr = texteAffiche(c).split('\n').map(l => l.trim()).filter(l => /^(\{|Payez|Sacrifiez|Engagez|Défaussez|Exilez|Retirez)[^:]* : /.test(l));
  const nomCarte = faceDe(c).nom || c.nom;
  const res = [];
  tousEn.forEach((l, k) => {
    const m = l.match(re);
    const cout = m[1].trim(), effet = m[2];
    if (/^Add /.test(effet) || (!/\{/.test(cout) && !/Sacrifice|Pay|Tap|Discard|Exile|Remove/.test(cout))) return;
    if (/Put a loyalty counter on each planeswalker/.test(effet)) return; // chats : bouton dédié
    const energie = (cout.match(/\{E\}/g) || []).length;
    const r = analyseRecherche(effet);
    if (r && r.terrain && !/\{(\d+|[WUBRGCX])\}/.test(cout) && estTerrain(c)) return; // fetchlands : bouton « Chercher »
    const aff = fr.length === tousEn.length ? fr[k].replace(/^[^:]+ : /, '') : effet;
    res.push({
      cout, effet, aff, coutAff: cout.replace(/\{T\}/g, '{T}'),
      mana: (cout.match(/\{(?![TE]\})[^}]+\}/g) || []).join(''), energie,
      tap: /\{T\}/.test(cout),
      sacSoi: new RegExp(`Sacrifice (this|it\\b|${escRe(nomCarte)}|${escRe(nomCarte.split(',')[0])})`).test(cout),
      vie: +((cout.match(/Pay (\d+) life/) || [])[1] || 0),
      vieCouleurs: /Pay life equal to the number of colors/.test(cout),
      autre: (cout.match(/(Sacrifice (?:a|an|another|two|three|five) [^,]+|Tap (?:an|two|three) untapped [^,]+|Discard [^,]+|Exile [^,]+|Remove [^,]+)/) || [])[1] || '',
      sorcier: /Activate only as a sorcery/.test(effet),
    });
  });
  return res;
}
function activerCapacite(uid, i, x = null) {
  const c = partie.cartes[uid];
  const cap = capacitesActivees(c)[i];
  if (!cap) return;
  const nom = c.jeton ? defJeton(c.jeton).nom_fr : court(c.nom);
  if (cap.energie && (partie.energie || 0) < cap.energie) return toast(`${nom} : il faut ${cap.energie} énergie (tu en as ${partie.energie || 0}).`);
  if (/\{X\}/.test(cap.mana) && x === null) return demanderX(nom, cap.mana, 0, x2 => activerCapacite(uid, i, x2), cap.tap ? uid : null);
  let sup = (x || 0) * lireCout(cap.mana).x;
  if (cap.mana) {
    // Gadgeteuse légiste ({1} de moins pour les artefacts), Zirda ({2} de moins pour toutes) ; jamais sous un mana.
    const n = partie.zones.champ.reduce((a, u) => { const t = texteDe(partie.cartes[u]); return a + (est(c, 'Artifact') && /Activated abilities of artifacts you control cost \{1\} less to activate/.test(t) ? 1 : 0) + (/Abilities you activate that aren't mana abilities cost \{2\} less to activate/.test(t) ? 2 : 0); }, 0);
    const total = valeurCout(cap.mana.replace(/\{X\}/g, '')) + sup;
    const red = Math.min(n, Math.max(0, total - 1));
    if (red) { sup -= red; journal(`${court(c.nom)} : capacité réduite de {${red}}.`); }
  }
  payerPuis(x !== null ? `${nom} (X = ${x})` : nom, cap.mana.replace(/\{X\}/g, ''), sup, () => {
    const c2 = partie.cartes[uid];
    if (cap.tap) c2.engage = true;
    if (cap.vie) partie.vie -= cap.vie;
    if (cap.energie) { payerEnergie(cap.energie, nom); journal(`${nom} : ${cap.energie} énergie payée (reste ${partie.energie}).`); }
    if (cap.vieCouleurs) partie.vie -= Math.max(1, partie.identite.length);
    if (cap.sacSoi && zoneDe(uid) === 'champ') quitterChamp(uid, 'cim');
    journal(`${nom} : ${cap.aff}`);
    if (cap.autre) toast(`${nom} : coût à régler toi-même : ${cap.autre}.`, [], 7000);
    const { fx, reste } = effets(c2, sansRappel(cap.effet), { x, capacite: true });
    if (fx.length) journal(`${nom} : ${fx.join(', ')}.`);
    if (reste) toast(`${nom} : ${cap.aff}`, [], 9000);
    else toast(`${nom} : ${fx.join(', ')}.`, [], 5000);
  }, { exclure: uid });
}
// Modes « Choose one — • … » (sorts modaux, arrivées modales).
function modesDe(c, entete = null, face = c.face || 0) {
  const f = info(c.nom)?.faces?.[face] || faceDe(c);
  const lignes = (f.texte || '').split('\n');
  const k = entete ? lignes.findIndex(l => l === entete) : lignes.findIndex(l => /[Cc]hoose (one|two|three|one or both|one or more|any number)[^—]*—\s*$/.test(l));
  if (k < 0) return null;
  const modes = [];
  for (let n = k + 1; n < lignes.length && /^[•●]/.test(lignes[n]); n++) modes.push(lignes[n].replace(/^[•●]\s*/, ''));
  if (modes.length < 2) return null;
  const h = lignes[k];
  const max = /one or more|any number/i.test(h) ? modes.length : /one or both|two/i.test(h) ? 2 : /three/i.test(h) ? 3 : 1;
  const min = /two(?! or)/i.test(h) && !/one or both/i.test(h) ? 2 : /any number/i.test(h) ? 0 : 1;
  const frL = texteAffiche(c, face).split('\n').filter(l => /^[•●]/.test(l.trim())).map(l => l.trim().replace(/^[•●]\s*/, ''));
  const t = sansRappel(f.texte || '');
  return {
    modes, fr: frL.length === modes.length ? frL : modes, min, max,
    escalade: (t.match(new RegExp('^Escalate ' + RC, 'm')) || [])[1] || '',
    enlacement: (t.match(new RegExp('^Entwine ' + RC, 'm')) || [])[1] || '',
  };
}
function feuilleModes(c, md, { titre, bouton = 'Lancer', cout = '' } = {}, cb) {
  const sel = new Set(md.min === md.modes.length ? md.modes.map((_, k) => k) : []);
  const coutTotal = () => (md.escalade && sel.size > 1 ? ` + ${md.escalade.repeat(sel.size - 1)}` : '');
  const corps = () => `<h2>${esc(titre || court(c.nom))}</h2><p class="sous">Choisis ${md.max === 1 ? 'un mode' : md.max >= md.modes.length ? 'un ou plusieurs modes' : `jusqu'à ${md.max} modes`}${md.min > 1 ? ` (au moins ${md.min})` : ''}.</p>
    <div class="colonne">${md.fr.map((t, k) => `<button class="${sel.has(k) ? 'principal' : ''}" data-a="m:${k}">${sel.has(k) ? '✓ ' : ''}${esc(t)}</button>`).join('')}</div>
    <div class="boutons">${md.enlacement ? `<button data-a="tous">Tous les modes (enlacement ${esc(md.enlacement)})</button>` : ''}<button class="principal" data-a="ok" ${sel.size < Math.max(1, md.min) ? 'disabled' : ''}>${esc(bouton)}${esc(cout)}${esc(coutTotal())}</button></div>`;
  ouvrir(corps(), a => {
    if (a.startsWith('m:')) {
      const k = +a.slice(2);
      if (sel.has(k)) sel.delete(k);
      else { if (md.max === 1) sel.clear(); if (sel.size < md.max) sel.add(k); }
      $('#feuille-corps').innerHTML = corps();
      return;
    }
    if (a === 'tous') { fermer(); return cb(md.modes.map((_, k) => k), md.enlacement); }
    if (a === 'ok') { fermer(); return cb([...sel].sort(), md.escalade && sel.size > 1 ? md.escalade.repeat(sel.size - 1) : ''); }
  });
}
function resoudreModes(c, md, sel, x = null) {
  const nom = court(c.nom);
  const restes = [];
  for (const k of sel) {
    const { fx, reste } = effets(c, sansRappel(md.modes[k]), { x, capacite: true });
    journal(`${nom} — ${md.fr[k]}${fx.length ? ` (${fx.join(', ')})` : ''}`);
    if (reste) restes.push(md.fr[k]);
  }
  if (restes.length) toast(`${nom} : ${restes.join(' • ')}`, [], 10000);
}
// Options de lancement selon la zone : coûts alternatifs et supplémentaires, recyclage, canalisation…
const MOTS_FR = { Kicker: 'kicker', Multikicker: 'kicker multiple', Buyback: 'rachat', Overload: 'surcharge', Evoke: 'évocation', Spectacle: 'spectacle', Warp: 'distorsion', Prototype: 'prototype', Flashback: 'flashback', Unearth: 'exhumation', Escape: 'évasion', Encore: 'rappel', Cycling: 'recyclage', Channel: 'canalisation', Ninjutsu: 'ninjutsu', Morph: 'mue', Disguise: 'déguisement', Suspend: 'suspension' };
function optionsSort(c, z) {
  if (c.jeton) return [];
  const f = faceDe(c), t = sansRappel(f.texte || ''), o = [];
  const mot = (k) => t.match(new RegExp(`^${k} ${RC}\\s*$`, 'm'));
  let m;
  if (z === 'main' || z === 'cmd') {
    if ((m = mot('Kicker'))) o.push({ label: `Lancer avec kicker ${m[1]}`, jouer: { coutPlus: m[1], kicke: 1 } });
    if ((m = mot('Multikicker'))) o.push({ label: `Lancer avec kicker multiple ${m[1]}…`, multi: m[1], quoi: 'kicker' });
    if ((m = t.match(new RegExp(`This spell costs ${RC} more to cast for each target beyond the first`)))) o.push({ label: `Lancer avec des cibles en plus (${m[1]} chacune)…`, multi: m[1], quoi: 'cible en plus' });
    if ((m = mot('Buyback'))) o.push({ label: `Lancer avec rachat ${m[1]}`, jouer: { coutPlus: m[1], apres: 'main' } });
    if ((m = mot('Overload'))) o.push({ label: `Lancer en surcharge ${m[1]}`, jouer: { coutAlt: m[1], note: 'surcharge' } });
    if ((m = mot('Evoke'))) o.push({ label: `Lancer par évocation ${m[1]}`, jouer: { coutAlt: m[1], apres: 'evoke' } });
    if ((m = mot('Spectacle'))) o.push({ label: `Lancer avec spectacle ${m[1]}`, jouer: { coutAlt: m[1], note: 'spectacle' } });
    if ((m = mot('Warp'))) o.push({ label: `Lancer en distorsion ${m[1]}`, jouer: { coutAlt: m[1], apres: 'warp' } });
    if ((m = t.match(new RegExp(`^Prototype ${RC} — (\\d+)\\/(\\d+)`, 'm')))) o.push({ label: `Lancer en prototype ${m[1]} (${m[2]}/${m[3]})`, jouer: { coutAlt: m[1], proto: [+m[2], +m[3]] } });
    const i = info(c.nom);
    if (i?.layout === 'split' && /\bFuse\b/.test(t + (i.faces?.[1]?.texte || ''))) o.push({ label: `Lancer les deux moitiés (fusion) ${i.faces[0].cout}${i.faces[1].cout}`, jouer: { coutAlt: i.faces[0].cout + i.faces[1].cout, fusion: true } });
  }
  if (z === 'main') {
    for (const k of t.matchAll(new RegExp(`^((?:Basic )?[A-Za-z]*[Cc]ycling) ${RC}`, 'gm'))) {
      const base = k[1].replace(/[Cc]ycling$/, '').trim();
      const type = !base ? null : base === 'Basic land' ? 'Basic land' : base;
      const FR = { 'Basic land': 'de terrain de base', Plains: 'de Plaine', Island: "d'Île", Swamp: 'de Marais', Mountain: 'de Montagne', Forest: 'de Forêt', Halfling: 'de Halfelin', Wizard: 'de Sorcier' };
      o.push({ label: `Recyclage ${type ? (FR[type] || type) + ' ' : ''}${k[2]}`, special: 'recyclage', cout: k[2], type });
    }
    if ((m = t.match(new RegExp(`^Channel — ${RC}, Discard [^:]+: (.+)$`, 'm')))) o.push({ label: `Canalisation ${m[1]}`, special: 'canalisation', cout: m[1], effet: m[2] });
    if ((m = mot('Ninjutsu'))) o.push({ label: `Ninjutsu ${m[1]}`, special: 'ninjutsu', cout: m[1] });
    if ((m = t.match(new RegExp(`^(Morph|Disguise) ${RC}`, 'm')))) o.push({ label: `Lancer face cachée {3} (${MOTS_FR[m[1]]} ${m[2]})`, special: 'cache', cout: '{3}', retour: m[2] });
    if ((m = t.match(new RegExp(`^Suspend (\\d+)—${RC}`, 'm')))) o.push({ label: `Suspendre (${m[1]} tours) ${m[2]}`, special: 'suspension', cout: m[2], n: +m[1] });
  }
  if (z === 'cim') {
    if ((m = mot('Flashback'))) o.push({ label: `Flashback ${m[1]}`, jouer: { coutAlt: m[1], apres: 'exil' } });
    if ((m = t.match(new RegExp(`^Escape—${RC}, Exile (\\w+) other cards? from your graveyard`, 'm')))) o.push({ label: `Évasion ${m[1]} (exiler ${NOMBRES[m[2]] || m[2]} cartes)`, jouer: { coutAlt: m[1], evasion: NOMBRES[m[2]] || +m[2] || 0 } });
    if ((m = mot('Unearth'))) o.push({ label: `Exhumation ${m[1]}`, special: 'exhumation', cout: m[1] });
    if ((m = mot('Encore'))) o.push({ label: `Rappel ${m[1]}`, special: 'rappel', cout: m[1] });
  }
  if (z === 'champ' && c.cache && c.retourCache) o.push({ label: `Retourner face visible ${c.retourCache}`, special: 'retourner', cout: c.retourCache });
  return o;
}
function lancerOption(uid, k) {
  const c = partie.cartes[uid];
  const o = optionsSort(c, zoneDe(uid))[k];
  if (!o) return;
  const nom = court(c.nom);
  if (o.jouer) return lancer(uid, o.jouer);
  if (o.multi) {
    let n = 1;
    return ouvrir(`<h2>${esc(nom)}</h2><p class="sous">Combien de fois (${esc(o.quoi)}, ${esc(o.multi)} chacun) ?</p><div class="compteur"><button data-a="-">−</button><b id="valx">${n}</b><button data-a="+">+</button></div><div class="boutons"><button class="principal" data-a="ok">Lancer</button></div>`, a => {
      if (a === '-') n = Math.max(0, n - 1); if (a === '+') n++;
      if (a === 'ok') { fermer(); return lancer(uid, { coutPlus: o.multi.repeat(n), kicke: n, note: n ? `${o.quoi} ×${n}` : '' }); }
      $('#valx').textContent = n;
    });
  }
  switch (o.special) {
    case 'recyclage': return payerPuis(`${nom} (recyclage)`, o.cout, 0, () => {
      deplacer(uid, 'cim');
      if (!o.type) { piocher(1); return; }
      const types = (o.type.match(/Plains|Island|Swamp|Mountain|Forest/g) || []);
      const basique = /Basic/.test(o.type), terrain = /land|Plains|Island|Swamp|Mountain|Forest/.test(o.type);
      setTimeout(() => feuilleBibliotheque(`Recyclage : ${o.type}`, x => terrain ? correspond(x, { terrain: true, basique, types }) : typeDe(x).includes(o.type)), 0);
    });
    case 'canalisation': {
      const red = /costs \{1\} less to activate for each legendary creature you control/.test(o.effet) ? partie.zones.champ.filter(u => estCreature(partie.cartes[u]) && est(partie.cartes[u], 'Legendary')).length : 0;
      return payerPuis(`${nom} (canalisation)`, o.cout, -red, () => {
        deplacer(uid, 'cim');
        const { fx, reste } = effets(c, o.effet.replace(/This ability costs.*$/, ''), { capacite: true });
        toast(`${nom} : ${reste ? o.effet.replace(/This ability costs.*$/, '') : fx.join(', ')}`, [], 9000);
      });
    }
    case 'ninjutsu': {
      const att = partie.zones.champ.map(u => partie.cartes[u]).filter(x => estCreature(x) && x.engage);
      if (!att.length) return toast('Ninjutsu : aucune créature engagée (attaquante) à renvoyer.');
      return ouvrir(`<h2>Ninjutsu : ${esc(nom)}</h2><p class="sous">Choisis la créature attaquante non bloquée à renvoyer en main.</p><div class="grille-cartes">${att.map(x => `<div data-a="t:${x.uid}">${carteHtml(x)}</div>`).join('')}</div>`, a => {
        if (!a.startsWith('t:')) return;
        fermer();
        payerPuis(`${nom} (ninjutsu)`, o.cout, 0, () => {
          deplacer(a.slice(2), 'main');
          entrer(uid, { engage: true });
          partie.cartes[uid].malade = false;
          const fo = force(partie.cartes[uid]);
          toast(`${nom} arrive engagé et attaquant.`, [[`Infliger ${fo} au poisson`, () => { memoriser(); partie.adv -= fo; journal(`${nom} inflige ${fo} au poisson.`); fin(); }, true]], 12000);
        });
      });
    }
    case 'cache': return payerPuis(`${nom} (face cachée)`, o.cout, 0, () => {
      c.cache = true; c.retourCache = o.retour;
      entrer(uid);
      journal(`${nom} lancé face cachée (2/2).`);
    });
    case 'retourner': return payerPuis(`${nom} (retourné)`, o.cout, 0, () => {
      delete c.cache; delete c.retourCache;
      journal(`${nom} retourné face visible.`);
      const etb = texteDe(c).split('\n').find(l => /When [^,]* is turned face up/.test(l));
      if (etb) toast(`${nom} : ${etb}`, [], 9000);
    });
    case 'suspension': return payerPuis(`${nom} (suspension)`, o.cout, 0, () => {
      deplacer(uid, 'exil'); c.temps = o.n;
      journal(`${nom} suspendu avec ${o.n} marqueurs de temps.`);
    });
    case 'exhumation': return payerPuis(`${nom} (exhumation)`, o.cout, 0, () => {
      entrer(uid); c.malade = false; c.finTour = 'exil';
      journal(`${nom} exhumé : célérité, exilé en fin de tour.`);
    });
    case 'rappel': return payerPuis(`${nom} (rappel)`, o.cout, 0, () => {
      deplacer(uid, 'exil');
      const u = nouvelleCarte(c.nom, { copie: true });
      entrer(u);
      partie.cartes[u].malade = false; partie.cartes[u].finTour = 'sac';
      journal(`${nom} : copie créée avec célérité, sacrifiée en fin de tour.`);
    });
  }
}
// Réductions de coût : « X spells you cast cost {1} less », affinité, « costs {1} less for each … ».
function reductionCout(c, f, opts = {}) {
  let red = 0;
  const type = f.type || '', t = sansRappel(f.texte || '');
  const pips = new Set(lireCout(f.cout).pips.flatMap(p => [...p.c]));
  const NC = { white: 'W', blue: 'U', black: 'B', red: 'R', green: 'G' };
  const champ = partie.zones.champ.map(u => partie.cartes[u]);
  for (const p of champ) {
    for (const m of sansRappel(texteDe(p)).matchAll(/(?:^|\n|\. )([A-Z][A-Za-z ,]*?) spells you cast cost \{(\d+)\} less to cast/g)) {
      const mots = m[1].split(/,\s*(?:and\s+|or\s+)?|\s+and\s+|\s+or\s+/).map(w => w.trim().toLowerCase()).filter(Boolean);
      const ok = mots.some(w => NC[w] ? pips.has(NC[w]) : w === 'colorless' ? ![...pips].some(x => COULEURS.includes(x)) : w === 'historic' ? /Artifact|Legendary|Saga/.test(type) : w === 'noncreature' ? !/Creature/.test(type) : type.toLowerCase().includes(w));
      if (ok) red += +m[2];
    }
  }
  const n = quoi => champ.filter(x => quoi(x)).length;
  if (/Affinity for artifacts/.test(t)) red += n(x => est(x, 'Artifact'));
  let m;
  if ((m = t.match(/This spell costs \{(\d+)\} less to cast for each (.+?)\./))) {
    const q = m[2];
    const k = /creature on the battlefield/.test(q) ? n(estCreature) : /artifact you control/.test(q) ? n(x => est(x, 'Artifact')) : /legendary creature you control/.test(q) ? n(x => estCreature(x) && est(x, 'Legendary')) : /creature you control/.test(q) ? n(estCreature) : /land you control/.test(q) ? n(estTerrain) : 0;
    red += +m[1] * k;
  }
  if (/This spell costs \{X\} less to cast, where X is the total mana value of noncreature artifacts you control/.test(t)) red += champ.filter(x => est(x, 'Artifact') && !estCreature(x) && !x.jeton).reduce((a, x) => a + valeurCout(faceDe(x).cout), 0);
  return Math.min(red, lireCout(f.cout).generique + (opts.sup || 0));
}
// Lancement avec modes éventuels, puis jouer().
function lancer(uid, opts = {}) {
  const c = partie.cartes[uid];
  const f = info(c.nom)?.faces?.[opts.face || 0] || faceDe(c);
  if (!opts.modes && !estPermanentType(f.type) && !opts.gratuitModes) {
    const md = modesDe(c, null, opts.face || 0);
    if (md) return feuilleModes(c, md, { titre: court(c.nom), cout: ` ${opts.coutAlt ?? f.cout}${opts.coutPlus || ''}` }, (sel, plus) => jouer(uid, { ...opts, modes: sel, coutPlus: (opts.coutPlus || '') + (plus || '') }));
  }
  return jouer(uid, opts);
}
// ---------- Effets d'arrivée automatisés ----------
// Lignes « When … enters, … » de la carte elle-même. Les effets reconnus s'appliquent seuls ;
// s'il reste un choix (cible, « you may », mode), un rappel s'affiche aussi.
function meuler(n, nom) {
  const us = partie.zones.bib.splice(0, n);
  partie.zones.cim.push(...us);
  if (us.length) journal(`${nom} : ${us.length} carte${us.length > 1 ? 's' : ''} meulée${us.length > 1 ? 's' : ''} (${us.map(u => court(partie.cartes[u].nom)).join(', ')}).`);
  return us;
}
function prolifererSans() {
  let n = 0;
  for (const u of partie.zones.champ) { const c = partie.cartes[u]; for (const k of ['p1', 'loy', 'autre']) if (c.m?.[k] > 0) { c.m[k]++; n++; } }
  n += prolifererJoueur();
  journal(`Prolifération : ${n} marqueur${n > 1 ? 's' : ''} ajouté${n > 1 ? 's' : ''}.`);
}
function devotion(col) {
  return partie.zones.champ.map(u => partie.cartes[u]).filter(c => !c.jeton).reduce((a, c) => a + (faceDe(c).cout.match(new RegExp(`\\{(${col}|[A-Z]/${col}|${col}/[A-Z])\\}`, 'g')) || []).length, 0);
}
function exilerDessus(nom) {
  const u = partie.zones.bib.shift();
  if (!u) return;
  partie.zones.exil.push(u);
  const n = court(partie.cartes[u].nom);
  journal(`${nom} : ${n} exilée, jouable ce tour-ci.`);
  toast(`${nom} : ${n} exilée, tu peux la jouer (Exil).`, [['Voir', () => feuilleZone('exil')]], 8000);
}
function arriveeAuto(c, ligne, opts = {}) {
  if (/^(?:[^—]*— )?Whenever (another|a|an|one or more) /.test(ligne)) return false; // déclencheur d'une autre arrivée
  const nom = court(c.nom);
  // « When … enters, choose one — » : feuille des modes.
  if (/choose (one|two|one or both|one or more) —\s*$/i.test(ligne)) {
    const md = modesDe(c, ligne);
    if (md) { setTimeout(() => feuilleModes(c, md, { titre: `${nom} arrive`, bouton: 'Appliquer' }, sel => { memoriser(); resoudreModes(c, md, sel); fin(); }), 0); return true; }
  }
  const l = sansRappel(ligne);
  const { fx, reste } = effets(c, l, { ligne, arrivee: true });
  if (!fx.length) return false;
  journal(`${nom} arrive : ${fx.join(', ')}.`);
  if (!reste) toast(`${nom} : ${fx.join(', ')}.`, [], 6000);
  return !reste;
}
// « Whenever you cast … » : applique ce qui est sûr (jetons, énergie, PV, enquête, Trésor de Rashmi).
// Renvoie true si toutes les lignes de déclenchement de p ont été traitées.
function sortCorrespond(desc, c, f) {
  const t = (f.type || '').toLowerCase();
  return desc.split(/ or /).some(d => {
    d = d.trim().toLowerCase();
    if (!d || d === 'a' || d === 'an') return true;
    if (d.startsWith('non')) return !t.includes(d.slice(3));
    return d.split(' ').every(w => t.includes(w));
  });
}
function declencheurLancement(p, c, f) {
  const lignes = sansRappel(texteDe(p)).split('\n').filter(l => /^Whenever you cast/.test(l));
  if (!lignes.length) return false;
  const np = p.jeton ? defJeton(p.jeton).nom_fr : court(p.nom);
  let tout = true;
  for (const l of lignes) {
    let m = l.match(/^Whenever you cast (your first spell during each of your turns|(?:an? )?[A-Za-z ]+? spell(?: from [^,]+)?), (.+)$/);
    if (m) m = [m[0], m[1].replace(/^an? /, '').replace(/ spell(?: from .*)?$/, ''), m[2]];
    if (!m) { tout = false; continue; }
    const [, desc, effet] = m;
    if (/first spell/.test(desc)) { if (partie.sortsTour !== 1) continue; }
    else if (!sortCorrespond(desc, c, f)) continue;
    const fx = [];
    if ((m = effet.match(/^you get ((?:\{E\})+)/))) { const e = gagnerEnergie(m[1].length / 3); fx.push(`+${e} énergie`); }
    else if ((m = effet.match(/^you gain (\d+) life\.?$/))) { gagnerVie(+m[1], np); fx.push(`+${m[1]} PV`); }
    else if (/^investigate/.test(effet)) { const j = jetonsDuDeck().find(j => /clue/.test(j.id)); if (j) { creerJeton(j.id, 1); fx.push('1 Indice'); } else tout = false; }
    else if (/^create /.test(effet) && !/you may/.test(effet.split('.')[0])) { const js = jetonsDuTexte(p, effet); if (js.length) { creerJeton(js[0].id, js[0].n); fx.push(`${js[0].n} ${defJeton(js[0].id).nom_fr}`); } else tout = false; }
    else if (/create a Treasure token/.test(effet)) {
      const j = jetonsDuDeck().find(j => /treasure/.test(j.id)) || { id: 'c_a_treasure_sac' };
      creerJeton(j.id, 1); fx.push('1 Trésor');
      if (/opponent's library/.test(effet)) fx.push('(carte de l\'adversaire : sans objet en goldfish)');
    } else tout = false;
    if (fx.length) journal(`${np} : ${fx.join(', ')}.`);
  }
  return tout;
}
// Applique les effets reconnus d'un texte (arrivée, capacité activée, mode, sort). Renvoie
// { fx : effets appliqués, reste : il reste une décision (cible, « you may », choix…) }.
function effets(c, l, opts = {}) {
  l = l.replace(/"[^"]*"/g, '""'); // capacités données entre guillemets : pas pour maintenant
  const nom = c.jeton ? defJeton(c.jeton).nom_fr : court(c.nom);
  const fx = [];
  const nb = s => s === 'X' ? (opts.x || 0) : NOMBRES[s.toLowerCase?.() ?? s] ?? (parseInt(s, 10) || 1);
  let m;
  if ((m = l.match(/[Yy]ou gain (\d+) life/)) && !/you may|for each/.test(l)) { gagnerVie(+m[1], nom); fx.push(`+${m[1]} PV`); }
  const conds = [...l.matchAll(/[Dd]raw a card if you control an? (\w+)/g)];
  if (conds.length) {
    const n = conds.filter(k => partie.zones.champ.some(u => typeDe(partie.cartes[u]).toLowerCase().includes(k[1]))).length;
    if (n) piocher(n);
    fx.push(`pioche ${n}`);
  } else if ((m = l.match(/[Dd]raw (a|two|three|X) cards?/)) && !/you may discard|if you do|for each|[Ss]cry \d+, then draw|[Ww]henever|at the beginning of/.test(l) && !/\bif\b/i.test(l.split(/[Dd]raw/)[0])) {
    piocher(nb(m[1])); fx.push(`pioche ${nb(m[1])}`);
    if (/then you lose life equal to the number of cards in your hand/.test(l)) { partie.vie -= partie.zones.main.length; fx.push(`−${partie.zones.main.length} PV`); }
  }
  if ((m = l.match(/[Ee]ach player loses (\d+) life/))) { partie.vie -= +m[1]; partie.adv -= +m[1]; fx.push(`chacun perd ${m[1]} PV`); }
  if (/each opponent loses X life, where X is your devotion to black/.test(l)) { const d = devotion('B'); partie.adv -= d; gagnerVie(d, nom); fx.push(`dévotion ${d} : poisson −${d}, toi +${d}`); }
  if ((m = l.match(/(?:^|[,.] |, then |enters, )[Mm]ill (\w+) cards?/))) { meuler(nb(m[1]), nom); fx.push(`meule ${nb(m[1])}`); }
  if (/return all land cards from your graveyard to the battlefield tapped/.test(l)) {
    const ts = partie.zones.cim.filter(u => estTerrain(partie.cartes[u]));
    for (const u of ts) entrer(u, { engage: true });
    fx.push(`${ts.length} terrain${ts.length > 1 ? 's' : ''} du cimetière en jeu`);
  }
  if (/[Pp]roliferate/.test(l)) { prolifererSans(); fx.push('prolifération'); }
  if (/untap all creatures you control/.test(l)) { partie.zones.champ.forEach(u => { if (estCreature(partie.cartes[u])) partie.cartes[u].engage = false; }); fx.push('créatures dégagées'); }
  if ((m = l.match(/[Pp]ut a \+1\/\+1 counter on each ((?:[A-Za-z]+ )*?)creature you control/))) {
    const mots = m[1].trim().toLowerCase().split(/\s+/).filter(Boolean);
    let n = 0;
    partie.zones.champ.forEach(u => { const x = partie.cartes[u]; const t = (typeDe(x) + ' ' + (x.jeton ? defJeton(x.jeton).nom : '')).toLowerCase(); if (estCreature(x) && mots.every(w => t.includes(w))) { x.m = x.m || {}; x.m.p1 = (x.m.p1 || 0) + 1; n++; } });
    fx.push(`+1/+1 sur ${n} créature${n > 1 ? 's' : ''}`);
  }
  if (new RegExp(`^[Uu]ntap (?:${escRe(faceDe(c).nom || c.nom)}|this [a-z]+)\\.?$`).test(l.trim())) { c.engage = false; fx.push('dégagé'); }
  if ((m = l.match(/^[Pp]ut (X|a|an|one|two|three) ([+\-\d\/]+|[a-z]+) counters? on (this|it\b|[A-Z])/))) {
    const n = nb(m[1]); c.m = c.m || {};
    if (m[2] === '+1/+1') c.m.p1 = (c.m.p1 || 0) + n; else c.m.autre = (c.m.autre || 0) + n;
    fx.push(`+${n} marqueur${n > 1 ? 's' : ''}`);
  }
  const nomC = faceDe(c).nom || c.nom;
  if ((m = l.match(new RegExp(`(?:${escRe(nomC)}|${escRe(nomC.split(',')[0])}|[Tt]his [a-z]+) becomes an? (\\d+|X)\\/(\\d+|X) [^.]*creature`))) && /until end of turn/i.test(l) && zoneDe(c.uid) === 'champ') {
    c.anime = partie.tour; c.animePT = [nb(m[1]), nb(m[2])];
    fx.push(`devient une créature ${c.animePT.join('/')} jusqu'à la fin du tour`);
  }
  if (/you become the monarch/.test(l)) { partie.monarque = true; fx.push('tu deviens le monarque (pioche en fin de tour)'); }
  if ((m = l.match(/you get ((?:\{E\})+)/))) { const e = gagnerEnergie(m[1].length / 3); fx.push(`+${e} énergie`); }
  if (/you get an experience counter/.test(l)) { gagnerExperience(1); fx.push(`+1 expérience (${partie.experience})`); }
  if (/[Ee]xile the top card of your library\. (?:Until end of turn, )?[Yy]ou may play (?:that card|it)(?: this turn)?/.test(l)) { exilerDessus(nom); fx.push('carte du dessus exilée'); }
  if ((m = l.match(/return a land you control to its owner's hand/))) { setTimeout(() => feuilleRenvoiTerrain(c.uid), 0); fx.push('renvoie un terrain en main'); }
  if ((m = l.match(/[Ff]abricate (\d+)/) || (opts.ligne || '').match(/^[Ff]abricate (\d+)/))) {
    const k = +m[1];
    toast(`${nom} — Fabrication ${k} :`, [[`${k} marqueur${k > 1 ? 's' : ''} +1/+1`, () => { memoriser(); c.m.p1 = (c.m.p1 || 0) + k; fin(); }, true], [`${k} Servo${k > 1 ? 's' : ''}`, () => { const j = jetonsDuDeck().find(j => /servo/.test(j.id)); if (!j) return toast('Jeton Servo introuvable.'); memoriser(); creerJeton(j.id, k); fin(); }, true]], 12000);
    c.jetonsAuto = true; fx.push('fabrication');
  }
  // Jetons créés sans condition : créés directement (« for each land you control » compté, X choisi).
  if ((!c.jetonsAuto || opts.capacite) && /[Cc]reate/.test(l) && !/you may|opponent creates|if you cast|[Ff]or each|equal to the number of opponents|attached to target/.test(l.replace('for each land you control', ''))) {
    const js = jetonsDuTexte(c, l);
    if (js.length) {
      let n = js[0].n;
      if (/[Cc]reate X /.test(l)) n = opts.x || 0;
      if (/for each land you control/.test(l)) n = partie.zones.champ.filter(u => estTerrain(partie.cartes[u])).length;
      if (n) creerJeton(js[0].id, n);
      c.jetonsAuto = true; fx.push(`${n} jeton${n > 1 ? 's' : ''} ${defJeton(js[0].id).nom_fr}`);
    }
  }
  if (!opts.arrivee && !opts.sansRecherche) {
    const r = analyseRecherche(l);
    if (r && r.terrain && r.champ) { chercherAuto(r, nom); fx.push('recherche de terrain'); }
    else if (r) { setTimeout(() => feuilleRecherche(r, nom), 0); fx.push('recherche'); }
  }
  // « Look at the top N » / « scry N » / « surveil N » : la feuille s'ouvre après le rendu.
  if ((m = l.match(/[Ll]ook at the top (\w+) cards of your library/))) { const k = nb(m[1]); setTimeout(() => feuilleDessus(Math.min(k, partie.zones.bib.length), 'voir', /on the bottom/.test(l) ? 'bibDessous' : 'bib', nom, texteAffiche(c)), 0); fx.push(`regarde ${k}`); }
  else if ((m = l.match(/[Ss]cry (\d+)/))) { const k = +m[1]; setTimeout(() => feuilleDessus(Math.min(k, partie.zones.bib.length), 'regard'), 0); fx.push(`regard ${k}`); }
  else if ((m = l.match(/[Ss]urveil (\d+)/))) { const k = +m[1]; setTimeout(() => feuilleDessus(Math.min(k, partie.zones.bib.length), 'surveil'), 0); fx.push(`surveillance ${k}`); }
  const reste = /target|you may|choose|then draw|[Ii]f an opponent|distribute|discard|airbend|earthbend|[Ss]earch(?![^.]*basic land)/.test(l.replace(/you may play that card/, ''));
  return { fx, reste: reste || !fx.length };
}
// Recherche de terrain(s) mis sur le champ : choisis automatiquement (couleur la plus utile).
function chercherAuto(r, source) {
  for (let k = 0; k < r.nombre; k++) {
    const candidats = partie.zones.bib.map(u => partie.cartes[u]).filter(x => correspond(x, r));
    if (!candidats.length) { journal(`${source} : aucun terrain correspondant.`); break; }
    poserRecherche(meilleurTerrain(candidats).uid, r, source);
  }
  melanger(partie.zones.bib);
}
// Bounce lands (Orzhov Basilica…) : choisir le terrain à renvoyer en main.
function feuilleRenvoiTerrain(uid) {
  const terres = partie.zones.champ.map(u => partie.cartes[u]).filter(estTerrain);
  ouvrir(`<h2>Renvoyer un terrain en main</h2><p class="sous">${esc(court(partie.cartes[uid].nom))} : choisis le terrain à reprendre (souvent un terrain de base déjà engagé).</p>
    <div class="grille-cartes">${terres.map(x => `<div data-a="t:${x.uid}">${carteHtml(x)}</div>`).join('')}</div>`, a => {
    if (!a.startsWith('t:')) return;
    fermer(); memoriser();
    const u = a.slice(2);
    deplacer(u, 'main');
    journal(`${court(partie.cartes[u].nom)} renvoyé en main.`);
    fin();
  });
}
// Permanents qui réagissent à l'arrivée d'un autre (« Whenever another creature you control enters… »).
let profondeurArrivee = 0;
function observateursArrivee(c) {
  if (profondeurArrivee > 3) return;
  profondeurArrivee++;
  try { observer(c); } finally { profondeurArrivee--; }
}
function observer(c) {
  const rappels = [];
  for (const u of [...partie.zones.champ]) {
    const x = partie.cartes[u];
    if (!x || x.uid === c.uid) continue;
    for (const ligne of texteDe(x).split('\n')) {
      const l = sansRappel(ligne);
      const m = l.match(/^(?:[^—]*— )?Whenever (another |a |an )?(nontoken )?([A-Za-z ]+?) (?:you control )?enters(?: or [^,]*)?, (.*)$/);
      if (!m || /an opponent controls|^land$|Swamp/.test(m[3])) continue;
      if (/land/.test(m[3])) continue; // atterrissage : géré à part
      if (m[2] && c.jeton) continue;
      const type = m[3].replace(/ you control.*$/, '').trim();
      const types = type.split(/ or | and\/or /).map(t => t.trim());
      const tc = (typeDe(c) + ' ' + (c.jeton ? (defJeton(c.jeton).type || '') + ' ' + defJeton(c.jeton).nom : '')).toLowerCase();
      const ok = types.some(t => t.toLowerCase().split(' ').every(mot => tc.includes(mot)));
      if (!ok) continue;
      if (/creature you control with power 4 or greater/.test(l) && !(force(c) >= 4)) continue;
      const e = m[4], nx = x.jeton ? defJeton(x.jeton).nom_fr : court(x.nom);
      let k;
      if ((k = e.match(/^each opponent loses (\d+) life/))) { partie.adv -= +k[1]; journal(`${nx} : poisson −${k[1]} PV.`); }
      else if ((k = e.match(/deals (\d+) damage to (?:each|target) opponent/))) { partie.adv -= +k[1]; journal(`${nx} : ${k[1]} dégât${+k[1] > 1 ? 's' : ''} au poisson.`); }
      else if ((k = e.match(/^(?:you may )?gain (\d+) life|^you (?:may )?gain (\d+) life/))) {
        gagnerVie(+(k[1] || k[2]), nx);
        if (/first time this ability has resolved this turn, put a \+1\/\+1 counter on/.test(e) && x.premierTour !== partie.tour) { x.premierTour = partie.tour; x.m.p1 = (x.m.p1 || 0) + 1; }
      }
      else if (/^you gain life equal to that creature's toughness/.test(e)) gagnerVie(endurance(c), nx);
      else if (/^put a \+1\/\+1 counter on/.test(e)) { x.m.p1 = (x.m.p1 || 0) + 1; journal(`${nx} : +1/+1.`); }
      else if (/^put a \w+ counter on (this|it)/.test(e)) { x.m.autre = (x.m.autre || 0) + 1; journal(`${nx} : +1 marqueur (${x.m.autre}).`); }
      else if (/^draw a card/.test(e) && !/\bif\b/.test(e)) { piocher(1); journal(`${nx} : pioche 1.`); }
      else if (/^proliferate/.test(e)) prolifererSans();
      else if ((k = e.match(/^you get ((?:\{E\})+)/))) gagnerEnergie(k[1].length / 3);
      else if (/^you get an experience counter/.test(e)) gagnerExperience(1);
      else if (/^create /.test(e) && !/you may/.test(e)) { const js = jetonsDuTexte(x, e); if (js.length) creerJeton(js[0].id, js[0].n); else rappels.push(x); }
      else rappels.push(x);
    }
  }
  if (rappels.length) rappel(`Arrivée de ${c.jeton ? defJeton(c.jeton).nom_fr : court(c.nom)}`, rappels);
}
// Atterrissage : effets simples appliqués seuls ; renvoie false s'il faut un rappel.
function atterrissageAuto(x) {
  const brute = texteDe(x).split('\n').find(l => /Landfall|Whenever a land (you control )?enters/.test(l)) || '';
  if (/choose one —\s*$/.test(brute)) {
    const md = modesDe(x, brute);
    if (md) { setTimeout(() => feuilleModes(x, md, { titre: `Atterrissage : ${court(x.nom)}`, bouton: 'Appliquer' }, sel => { memoriser(); resoudreModes(x, md, sel); fin(); }), 0); return true; }
  }
  const ligne = sansRappel(brute);
  const e = (ligne.split(/enters, /)[1] || '').trim();
  const nx = x.jeton ? defJeton(x.jeton).nom_fr : court(x.nom);
  let k;
  if ((k = e.match(/^\S+ deals (\d+) damage to each opponent\. If this is the second time this ability has resolved this turn, draw a card/))) {
    partie.adv -= +k[1];
    x.atterTour = x.atterTour === partie.tour ? x.atterTour : partie.tour;
    x.atterN = x.atterTour === partie.tour ? (x.atterN || 0) + 1 : 1;
    if (x.atterN === 2) piocher(1);
    journal(`${nx} : ${k[1]} dégât au poisson${x.atterN === 2 ? ', pioche 1' : ''}.`);
    return true;
  }
  if (/^mill a card\.?$/.test(e)) { meuler(1, nx); return true; }
  if (/^you get an experience counter\.?$/.test(e)) { gagnerExperience(1); journal(`${nx} : +1 expérience (${partie.experience}).`); return true; }
  if ((k = e.match(/^you may put a \+1\/\+1 counter on each (\w+) creature you control/))) {
    const t = k[1]; let n = 0;
    for (const u of partie.zones.champ) { const c = partie.cartes[u]; if (estCreature(c) && (typeDe(c).includes(t) || (c.jeton && (defJeton(c.jeton).type || defJeton(c.jeton).nom || '').includes(t)))) { c.m.p1 = (c.m.p1 || 0) + 1; n++; } }
    journal(`${nx} : +1/+1 sur ${n} ${t}.`);
    return true;
  }
  if (/^investigate/.test(e)) { const j = jetonsDuDeck().find(j => /clue/.test(j.id)); if (j) { creerJeton(j.id, 1); return true; } return false; }
  if ((k = e.match(/^create an? (\w+) token or an? (\w+) token/))) {
    // Approvisionneuse infatigable : Nourriture ou Trésor au choix (Trésor proposé en premier).
    const js = jetonsDuDeck();
    const trouve = mot => js.find(j => defJeton(j.id).nom.toLowerCase() === mot.toLowerCase());
    const choix = [k[2], k[1]].map(trouve).filter(Boolean);
    if (choix.length) {
      toast(`${nx} : quel jeton ?`, choix.map(j => [`+ ${defJeton(j.id).nom_fr}`, () => { memoriser(); creerJeton(j.id, 1); fin(); }, true]), 12000);
      return true;
    }
  }
  if (/^create a [^.]*token\.?$/.test(e)) { const js = jetonsDuTexte(x, e); if (js.length) { creerJeton(js[0].id, js[0].n); return true; } }
  if (/^exile the top card of your library\. You may play that card/.test(e)) { exilerDessus(nx); return true; }
  return false;
}
// « Reveal cards from the top of your library until you reveal N land cards. Put those land cards
// onto the battlefield tapped and the rest on the bottom in a random order » (U.S.S. Voyager…).
function revelerJusqua(c, texte) {
  const m = texte.match(/reveal cards from the top of your library until you reveal (\w+) (land|creature|nonland|artifact)? ?cards?\. Put (?:those|that) [^.]*?onto the battlefield( tapped)?/i);
  if (!m) return false;
  const n = NOMBRES[m[1].toLowerCase()] || parseInt(m[1], 10) || 1;
  const ok = x => m[2] === 'land' ? estTerrain(x) : m[2] === 'creature' ? estCreature(x) : m[2] === 'nonland' ? !estTerrain(x) : m[2] === 'artifact' ? est(x, 'Artifact') : true;
  const trouves = [], reste = [];
  while (trouves.length < n && partie.zones.bib.length) {
    const u = partie.zones.bib[0], x = partie.cartes[u];
    (ok(x) ? trouves : reste).push(u);
    retirer(u);
  }
  for (const u of trouves) entrer(u, { engage: !!m[3] });
  melanger(reste);
  partie.zones.bib.push(...reste);
  const noms = trouves.map(u => court(partie.cartes[u].nom)).join(', ') || 'rien';
  const msg = `${court(c.nom)} : ${reste.length + trouves.length} carte${reste.length + trouves.length > 1 ? 's' : ''} révélée${reste.length + trouves.length > 1 ? 's' : ''}, en jeu${m[3] ? ' engagé' : ''} : ${noms} ; ${reste.length} dessous.`;
  journal(msg); toast(msg, [], 7000);
  return true;
}
function quitterChamp(uid, vers, opts = {}) {
  const c = partie.cartes[uid];
  retirer(uid);
  c.engage = false; c.m = {}; c.mod = 0; c.face = 0;
  for (const k of ['typePlus', 'proto', 'anime', 'animePT', 'cache', 'retourCache', 'finTour', 'kicke', 'jetonsAuto']) delete c[k];
  if (c.jeton || c.copie) { delete partie.cartes[uid]; return 'disparu'; }
  if (c.estCmd && ['cim', 'exil', 'main', 'bib', 'bibDessous'].includes(vers) && reglages.auto && !opts.forcer) {
    partie.zones.cmd.push(uid);
    return 'cmd';
  }
  if (vers === 'bib') partie.zones.bib.unshift(uid);
  else if (vers === 'bibDessous') partie.zones.bib.push(uid);
  else partie.zones[vers].push(uid);
  return vers;
}
const NOMS_ZONES = { main: 'main', champ: 'champ de bataille', cim: 'cimetière', exil: 'exil', bib: 'dessus de la bibliothèque', bibDessous: 'dessous de la bibliothèque', cmd: 'zone de commandement', compagnon: 'zone du compagnon' };
function deplacer(uid, vers, opts = {}) {
  const c = partie.cartes[uid];
  const de = zoneDe(uid);
  if (vers === 'champ') { entrer(uid, opts); journal(`${court(c.nom)} → champ de bataille${partie.cartes[uid]?.engage ? ' (engagé)' : ''}.`); return; }
  let arrivee;
  if (de === 'champ') arrivee = quitterChamp(uid, vers, opts);
  else {
    retirer(uid);
    if (c.estCmd && ['cim', 'exil'].includes(vers) && reglages.auto && !opts.forcer) arrivee = 'cmd';
    else arrivee = vers;
    if (arrivee === 'bib') partie.zones.bib.unshift(uid);
    else if (arrivee === 'bibDessous') partie.zones.bib.push(uid);
    else partie.zones[arrivee].push(uid);
  }
  journal(`${court(c.nom)} → ${arrivee === 'disparu' ? 'disparaît (jeton)' : NOMS_ZONES[arrivee]}${arrivee === 'cmd' && vers !== 'cmd' ? ' (commandant renvoyé automatiquement)' : ''}.`);
}

// Jouer une carte depuis la main, la zone de commandement ou une autre zone.
function jouer(uid, opts = {}) {
  const { gratuit = false, face = 0, x = null } = opts;
  const c = partie.cartes[uid];
  const de = zoneDe(uid);
  const f = info(c.nom)?.faces?.[face] || faceDe(c);
  const terrain = /Land/.test(f.type) && !/\/\//.test(f.type);
  memoriser();
  if (terrain) {
    if (partie.terrains >= terrainsMax() && !gratuit) toast(`C'est ton ${partie.terrains + 1}e terrain ce tour-ci (${terrainsMax()} permis).`);
    c.face = face;
    partie.terrains++;
    entrer(uid);
    journal(`Terrain : ${court(c.nom)}${partie.cartes[uid].engage ? ' (engagé)' : ''}.`);
    return fin();
  }
  if (info(c.nom)?.absente && !gratuit) {
    pile.pop();
    toast(`${court(c.nom)} : carte introuvable sur Scryfall, coût inconnu.`, [['Jouer sans payer', () => jouer(uid, { gratuit: true, face })]]);
    return;
  }
  const taxe = de === 'cmd' ? 2 * partie.lancesCmd : 0;
  const cout = (opts.coutAlt ?? f.cout ?? '') + (opts.coutPlus || '');
  const aX = lireCout(cout).x > 0;
  if (aX && x === null && !gratuit) {
    pile.pop();
    return choisirX(uid, face, cout, taxe, opts);
  }
  const red = reductionCout({ ...c }, { ...f, cout }, { sup: taxe + (x || 0) * lireCout(cout).x });
  const txt = f.texte || '';
  const extra = extrasSort(c, f);
  if (!gratuit) {
    const r = payer(cout.replace(/\{X\}/g, ''), taxe + (x || 0) * lireCout(cout).x - red, f.type, extra);
    if (!r.ok) {
      pile.pop();
      toast(`Impossible de payer ${court(c.nom)} : ${r.raison}.`, [['Jouer quand même', () => jouer(uid, { ...opts, gratuit: true })]]);
      return;
    }
    appliquerPaiement(r);
    if (red) journal(`${court(c.nom)} : coût réduit de {${red}}.`);
    if (r.exil?.length) journal(`${court(c.nom)} : ${r.exil.length} carte${r.exil.length > 1 ? 's' : ''} du cimetière exilée${r.exil.length > 1 ? 's' : ''} (fouille).`);
    const noms = r.uids.map(u => court(partie.cartes[u]?.nom || 'Trésor'));
    journal(`${court(c.nom)} lancé${x !== null ? ` (X = ${x})` : ''}${taxe ? ` avec ${taxe} de taxe` : ''} : ${noms.length ? 'engagé ' + noms.join(', ') : 'gratuit'}${r.sac.length ? ` (${r.sac.length} sacrifié${r.sac.length > 1 ? 's' : ''})` : ''}${r.vie ? `, ${r.vie} PV payés` : ''}.`);
  } else journal(`${court(c.nom)} lancé sans payer.`);
  const notes = [opts.kicke && !opts.note ? 'kicker payé' : '', opts.note || '', opts.apres === 'evoke' ? 'évocation' : '', opts.apres === 'warp' ? 'distorsion' : '', opts.apres === 'exil' ? 'flashback' : '', opts.apres === 'main' ? 'rachat' : '', opts.proto ? 'prototype' : '', opts.fusion ? 'fusion' : '', opts.evasion ? 'évasion' : ''].filter(Boolean);
  if (notes.length) journal(`${court(c.nom)} : ${notes.join(', ')}.`);
  if (opts.evasion) {
    const autres = partie.zones.cim.filter(u => u !== uid).slice(0, opts.evasion);
    for (const u of autres) { retirer(u); partie.zones.exil.push(u); }
    journal(`Évasion : ${autres.length} carte${autres.length > 1 ? 's' : ''} du cimetière exilée${autres.length > 1 ? 's' : ''}.`);
  }
  if (opts.kicke) c.kicke = opts.kicke;
  if (de === 'cmd') { partie.lancesCmd++; if (partie.stats.cmdTour === null) partie.stats.cmdTour = partie.tour; }
  for (const e of emblemes()) {
    const d = e.texte.match(/Whenever you cast a spell, this emblem deals (\d+) damage/);
    if (d) { partie.adv -= +d[1]; journal(`Emblème (${e.source}) : ${d[1]} dégâts au poisson.`); toast(`Emblème (${e.source}) : ${d[1]} dégâts au poisson.`); }
  }
  c.face = face;
  // Déclencheurs « Whenever you cast »
  const surLancement = partie.zones.champ.map(u => partie.cartes[u]).filter(p => /Whenever you cast|Whenever a player casts|Whenever you (cast|copy)/.test(texteDe(p)));
  partie.sortsTour = (partie.sortsTour || 0) + 1;
  const restants = surLancement.filter(p => p.uid !== uid && !declencheurLancement(p, c, f));
  if (restants.length) rappel('Lancement', restants);
  if (c.aventure && de === 'exil') delete c.aventure;
  if (info(c.nom)?.layout === 'adventure' && face === 1) {
    retirer(uid); partie.zones.exil.push(uid); c.aventure = true; c.face = 0;
    journal(`${court(c.nom)} : aventure résolue, carte en exil (lançable plus tard).`);
    rappel('Sort', [c], 1);
  } else if (estPermanentType(f.type)) {
    if (opts.proto) c.proto = opts.proto;
    entrer(uid);
    if (opts.kicke) c.kicke = opts.kicke;
    if (opts.apres === 'evoke') { quitterChamp(uid, 'cim'); journal(`${court(c.nom)} : évoqué, sacrifié après son arrivée.`); }
    if (opts.apres === 'warp') c.finTour = 'warp';
    if (opts.kicke) toast(`${court(c.nom)} : kicker payé${opts.kicke > 1 ? ` ×${opts.kicke}` : ''}, pense aux effets « if it was kicked ».`, [], 7000);
  } else {
    retirer(uid);
    partie.zones[opts.apres === 'exil' ? 'exil' : opts.apres === 'main' ? 'main' : 'cim'].push(uid);
    delete c.jetonsAuto;
    const md = modesDe(c, null, face);
    if (md && opts.modes) resoudreModes(c, md, opts.modes, x);
    else if (md) rappel('Sort', [c], face);
    else {
      const textes = opts.fusion ? (info(c.nom)?.faces || []).map(x2 => x2.texte) : [f.texte || ''];
      let tout = true;
      for (const t of textes) {
        const { fx, reste } = effets(c, sansRappel(t).split('\n').filter(l => !/^(Kicker|Multikicker|Buyback|Overload|Flashback|Escape|Fuse|Convoke|Delve|Improvise|Affinity|Cycling|Spectacle|Strive|Entwine|Escalate)\b/.test(l)).join('\n'), { x, sansRecherche: true });
        if (fx.length) journal(`${court(c.nom)} : ${fx.join(', ')}.`);
        if (reste) tout = false;
      }
      if (!tout || opts.kicke || opts.note) rappel(opts.note === 'surcharge' ? 'Sort (surcharge : « each » au lieu de « target »)' : opts.kicke ? 'Sort (kicker payé)' : 'Sort', [c], face);
      if (!c.jetonsAuto) proposerJetons(c);
      const r = analyseRecherche(f.texte);
      if (r) toast(`${court(c.nom)} : chercher dans la bibliothèque ?`, [['Chercher', () => feuilleRecherche(r, court(c.nom))]]);
    }
  }
  fin();
}
function choisirX(uid, face, cout, taxe, opts = {}) {
  const c = partie.cartes[uid];
  const max = maxX(cout, taxe);
  let x = max;
  ouvrir(`<h2>${esc(court(c.nom))}</h2><p class="sous">Valeur de X (au plus ${max} avec le mana disponible)</p>
    <div class="compteur"><button data-a="-">−</button><b id="valx">${x}</b><button data-a="+">+</button></div>
    <div class="boutons"><button class="principal" data-a="ok">Lancer avec X = <span id="valx2">${x}</span></button></div>`, (a) => {
    if (a === '-') x = Math.max(0, x - 1);
    if (a === '+') x++;
    if (a === 'ok') { fermer(); jouer(uid, { ...opts, face, x }); return; }
    $('#valx').textContent = x; $('#valx2').textContent = x;
  });
}

// ---------- Tours ----------
function tourSuivant() {
  memoriser();
  if (partie.tour > 0) {
    // Fin du tour précédent : rappels de fin de tour.
    const fins = partie.zones.champ.map(u => partie.cartes[u]).filter(c => /At the beginning of (your|each) end step|at the beginning of the next end step/i.test(texteDe(c)));
    if (fins.length) rappel('Fin de tour (précédent)', fins);
    if (partie.monarque) { piocher(1, true); journal('Monarque : pioche 1 carte en fin de tour.'); }
    for (const u of [...partie.zones.champ]) {
      const c = partie.cartes[u];
      if (!c?.finTour) continue;
      const quoi = c.finTour;
      if (quoi === 'sac') { quitterChamp(u, 'cim'); journal(`${court(c.nom)} : sacrifié en fin de tour.`); }
      else if (quoi === 'exil') { quitterChamp(u, 'exil'); journal(`${court(c.nom)} : exilé en fin de tour.`); }
      else if (quoi === 'warp') { quitterChamp(u, 'exil'); c.warpExil = true; journal(`${court(c.nom)} : distorsion terminée, exilé (relançable plus tard).`); }
    }
    partie.stats.terrainsTour[partie.tour] = partie.zones.champ.filter(u => estTerrain(partie.cartes[u])).length;
  }
  partie.tour++;
  partie.terrains = 0;
  partie.sortsTour = 0;
  for (const u of partie.zones.champ) { const c = partie.cartes[u]; if (!/doesn't untap/.test(texteDe(c)) || !c.engage) c.engage = false; c.malade = false; }
  const entretien = partie.zones.champ.map(u => partie.cartes[u]).filter(c => /At the beginning of (your|each) upkeep|At the beginning of your draw step|At the beginning of (combat on )?your (precombat main phase|combat)/i.test(texteDe(c)));
  if (partie.tour > 1 || reglages.piocheT1) piocher(1, true);
  journal(`— Tour ${partie.tour} — dégagement${partie.tour > 1 || reglages.piocheT1 ? ', pioche' : ''}.`);
  if (entretien.length) rappel('Début de tour', entretien);
  chatsLoyaute();
  copieSaheeli();
  for (const u of [...partie.zones.exil]) {
    const c = partie.cartes[u];
    if (!c.temps) continue;
    c.temps--;
    journal(`${court(c.nom)} : un marqueur de temps retiré (${c.temps}).`);
    if (!c.temps) toast(`${court(c.nom)} : dernier marqueur de temps retiré, lance-le sans payer.`, [['Lancer', () => { jouer(u, { gratuit: true }); const x = partie.cartes[u]; if (x && zoneDe(u) === 'champ') { x.malade = false; fin(); } }, true]], 15000);
  }
  for (const e of emblemes()) if (/At the beginning of/.test(e.texte)) toast(`Emblème (${e.source}) : ${e.aff}`, [], 9000);
  partie.stats.manaTour[partie.tour] = resumeMana().total;
  fin();
}

// ---------- Combat ----------
function force(c) {
  let f = 0;
  if (c.jeton) f = parseInt((defJeton(c.jeton).pt || '0').split('/')[0], 10) || 0;
  else if (c.cache) f = 2;
  else if (c.proto) f = c.proto[0];
  else if (c.anime === partie.tour && c.animePT) f = c.animePT[0];
  else f = parseInt(faceDe(c).f, 10) || 0;
  return f + (c.m?.p1 || 0) - (c.m?.m1 || 0) + (c.mod || 0) + bonusEmblemes(c)[0];
}
function endurance(c) {
  let e = 0;
  if (c.jeton) e = parseInt((defJeton(c.jeton).pt || '0/0').split('/')[1], 10) || 0;
  else if (c.cache) e = 2;
  else if (c.proto) e = c.proto[1];
  else if (c.anime === partie.tour && c.animePT) e = c.animePT[1];
  else e = parseInt(faceDe(c).e, 10) || 0;
  return e + (c.m?.p1 || 0) - (c.m?.m1 || 0) + (c.modE || 0) + bonusEmblemes(c)[1];
}
function attaquants() {
  return partie.zones.champ.map(u => partie.cartes[u]).filter(c => estCreature(c) && !c.engage && peutAgir(c) && !aLeMot(c, 'Defender') && !/can't attack/.test(texteDe(c)));
}
function feuilleAttaque() {
  const liste = attaquants();
  if (!liste.length) return toast('Aucune créature ne peut attaquer.');
  const exclus = new Set(liste.filter(c => force(c) <= 0).map(c => c.uid));
  const total = () => liste.filter(c => !exclus.has(c.uid)).reduce((a, c) => a + Math.max(0, force(c)), 0);
  const corps = () => `<h2>Attaquer le poisson</h2><p class="sous">Touche une créature pour l'ajouter ou la retirer. Adversaire à ${partie.adv} PV.</p>
    <div class="grille-cartes">${liste.map(c => `<div class="attaquant ${exclus.has(c.uid) ? 'non' : ''}" data-a="t:${c.uid}">${carteHtml(c)}</div>`).join('')}</div>
    <div class="boutons"><button class="principal" data-a="ok">Attaquer : ${total()} dégât${total() > 1 ? 's' : ''}</button></div>`;
  ouvrir(corps(), a => {
    if (a.startsWith('t:')) { const u = a.slice(2); exclus.has(u) ? exclus.delete(u) : exclus.add(u); $('#feuille-corps').innerHTML = corps(); return; }
    if (a === 'ok') {
      fermer(); memoriser();
      const att = liste.filter(c => !exclus.has(c.uid));
      let deg = 0, degCmd = 0;
      for (const c of att) {
        if (!aLeMot(c, 'Vigilance')) c.engage = true;
        deg += Math.max(0, force(c));
        if (c.estCmd) degCmd += Math.max(0, force(c));
        if (aLeMot(c, 'Double strike')) { deg += Math.max(0, force(c)); if (c.estCmd) degCmd += Math.max(0, force(c)); }
      }
      partie.adv -= deg; partie.degatsCmd += degCmd;
      journal(`Attaque avec ${att.map(c => c.jeton ? defJeton(c.jeton).nom_fr : court(c.nom)).join(', ')} : ${deg} dégâts (adversaire à ${partie.adv}).`);
      // Lien de vie : un gain de vie par créature (chacun déclenche « à chaque fois que vous gagnez des points de vie »).
      for (const c of att) if (aLeMot(c, 'Lifelink') && force(c) > 0) gagnerVie(force(c) * (aLeMot(c, 'Double strike') ? 2 : 1), `lien de vie de ${c.jeton ? defJeton(c.jeton).nom_fr : court(c.nom)}`);
      const traites = new Set(att.filter(c => attaqueAuto(c)).map(c => c.uid));
      const declenche = partie.zones.champ.map(u => partie.cartes[u]).filter(c => !traites.has(c.uid) && /Whenever (a creature you control|one or more creatures you control|this creature|you attack|.{0,40}?) attacks?/.test(texteDe(c)));
      if (declenche.length) rappel('Attaque', declenche);
      fin();
    }
  });
}
// « Whenever ~ attacks, you get an experience counter. Then create a 2/2 … token that's tapped and attacking for each experience counter you have » (Otharri).
function attaqueAuto(c) {
  const l = sansRappel(texteDe(c)).split('\n').find(x => /^Whenever .{0,60}? attacks, you get an experience counter/.test(x));
  if (!l) return false;
  gagnerExperience(1);
  const nom = court(c.nom);
  let txt = `${nom} : +1 expérience (${partie.experience})`;
  if (/create [^.]*tokens? that's tapped and attacking for each experience counter you have/.test(l)) {
    const js = jetonsDuTexte(c, l.split('Then ')[1] || l);
    const n = partie.experience;
    if (js.length && n) {
      creerJeton(js[0].id, n);
      const pt = parseInt((defJeton(js[0].id).pt || '0').split('/')[0], 10) || 0;
      const nouveaux = partie.zones.champ.slice(-n).map(u => partie.cartes[u]);
      nouveaux.forEach(x => { x.engage = true; });
      partie.adv -= pt * n;
      txt += `, ${n} ${defJeton(js[0].id).nom_fr} ${defJeton(js[0].id).pt} engagés et attaquants (+${pt * n} dégâts, adversaire à ${partie.adv})`;
    } else if (n) { toast(`${nom} : crée ${n} jetons attaquants (jeton introuvable, à créer toi-même).`); }
  }
  journal(txt + '.');
  toast(txt + '.', [], 8000);
  return true;
}
function verifierVictoire() {
  if (partie.fini || !partie.garde) return;
  if (partie.adv <= 0 || partie.degatsCmd >= 21) {
    partie.fini = true;
    partie.stats.victoire = partie.tour;
    enregistrerHistorique();
    const raison = partie.degatsCmd >= 21 && partie.adv > 0 ? ' (21 blessures de commandant)' : '';
    ouvrir(`<div class="victoire"><h2>Poisson éliminé au tour ${partie.tour}${raison}</h2>
      <p>${esc(court(partie.cmd))} sur le champ au tour ${partie.stats.cmdTour ?? '—'} · ${partie.mulligans} mulligan${partie.mulligans > 1 ? 's' : ''}.</p>
      <div class="boutons"><button class="principal" data-a="rejouer">Rejouer</button><button data-a="continuer">Continuer la partie</button><button data-a="stats">Statistiques</button></div></div>`, a => {
      fermer();
      if (a === 'rejouer') demarrer(projet(partie.projet), partie.iCmd);
      if (a === 'stats') feuilleStats();
    });
  }
}
function enregistrerHistorique(abandon = false) {
  try {
    const h = JSON.parse(localStorage.getItem(CLE_HISTO) || '[]');
    h.push({ projet: partie.projet, version: partie.version, cmd: partie.cmd, date: Date.now(), victoire: abandon ? null : partie.stats.victoire, tours: partie.tour, cmdTour: partie.stats.cmdTour, mulligans: partie.mulligans, terrainsT4: partie.stats.terrainsTour[4] ?? null, manaT4: partie.stats.manaTour[4] ?? null });
    localStorage.setItem(CLE_HISTO, JSON.stringify(h.slice(-500)));
  } catch { /* */ }
}

// ---------- Jetons ----------
function jetonsDuDeck() { const p = projet(partie.projet); return (versionActive(p).jetons || []); }
function proposerJetons(c) {
  if (c.jeton) return;
  const js = jetonsDuDeck().filter(j => j.sources.some(s => cle(s) === cle(c.nom)));
  if (!js.length) return;
  toast(`${court(c.nom)} crée des jetons :`, js.slice(0, 4).map(j => [`+ ${defJeton(j.id).nom_fr}${defJeton(j.id).pt ? ' ' + defJeton(j.id).pt : ''}`, () => { memoriser(); creerJeton(j.id, 1); fin(); }, true]));
}
function creerJeton(id, n = 1) {
  const d = defJeton(id);
  for (let k = 0; k < n; k++) {
    const uid = nouvelleCarte(d.nom, { jeton: id });
    entrer(uid);
  }
  journal(`${n} jeton${n > 1 ? 's' : ''} ${d.nom_fr}${d.pt ? ' ' + d.pt : ''} créé${n > 1 ? 's' : ''}.`);
}
function feuilleJetons() {
  const js = jetonsDuDeck();
  let n = 1;
  const corps = () => `<h2>Créer des jetons</h2>
    <div class="ligne"><span>Nombre</span><div class="compteur"><button data-a="-">−</button><b>${n}</b><button data-a="+">+</button></div></div>
    <div class="grille-cartes">${js.map(j => `<div data-a="j:${esc(j.id)}">${carteHtml({ uid: 'x', nom: defJeton(j.id).nom, jeton: j.id, m: {} })}<small class="discret">${esc(j.sources.map(court).slice(0, 2).join(', '))}</small></div>`).join('')}</div>
    ${js.length ? '' : '<p class="discret">Aucun jeton recensé pour ce deck.</p>'}
    <p class="sous">Copie d'une carte : bouton « Copier » sur la carte du champ de bataille.</p>`;
  ouvrir(corps(), a => {
    if (a === '-') n = Math.max(1, n - 1);
    else if (a === '+') n++;
    else if (a.startsWith('j:')) { fermer(); memoriser(); creerJeton(a.slice(2), n); return fin(); }
    $('#feuille-corps').innerHTML = corps();
  });
}

// ---------- Rappels ----------
function rappel(titre, cartes, face) {
  const noms = cartes.map(c => c.jeton ? defJeton(c.jeton).nom_fr : court(c.nom));
  toast(`${titre} : ${noms.join(', ')}`, [['Voir', () => {
    ouvrir(`<h2>${esc(titre)}</h2>${cartes.map(c => `<div class="apercu" style="margin-bottom:10px">${carteHtml(c, face)}<div><b>${esc(c.jeton ? defJeton(c.jeton).nom_fr : nomFr(c.nom))}</b><p class="oracle">${esc(texteAffiche(c, face ?? c.face ?? 0))}</p></div></div>`).join('')}`, () => {});
  }]], 9000);
}

// ---------- Rendu ----------
function imageDe(c, face = c.face || 0) {
  const p = projet(partie?.projet || choix.projet);
  if (c.jeton) return p?.proxies?.[`Jeton/${c.jeton}`]?.[0] || '';
  const prox = p?.proxies?.[c.nom];
  if (prox) return prox[face] || prox[0];
  const i = info(c.nom);
  const l = (i?.imgFr?.length ? i.imgFr : i?.img) || [];
  return l[face] || l[0] || '';
}
function carteHtml(c, face, extra = '') {
  face = face ?? c.face ?? 0;
  const src = imageDe(c, face);
  const b = [];
  if (c.m?.p1) b.push(`<span class="badge fp">+${c.m.p1}</span>`);
  if (c.m?.m1) b.push(`<span class="badge">−${c.m.m1}</span>`);
  if (c.m?.loy != null && (c.m.loy || est(c, 'Planeswalker'))) b.push(`<span class="badge loy">${c.m.loy}</span>`);
  if (c.m?.autre) b.push(`<span class="badge">●${c.m.autre}</span>`);
  if (c.cache) b.push('<span class="badge">face cachée</span>');
  if (partie && zoneDe(c.uid) === 'champ' && estCreature(c)) b.push(`<span class="badge pt">${force(c)}/${endurance(c)}</span>`);
  if (partie && zoneDe(c.uid) === 'champ' && c.malade && estCreature(c) && !aLeMot(c, 'Haste')) b.push('<span class="badge zz">zZ</span>');
  if (partie && zoneDe(c.uid) === 'champ' && est(c, 'Planeswalker') && c.pwTour !== partie.tour && capacitesLoyaute(c).length) extra += ' vu';
  if (c.estCmd && partie && zoneDe(c.uid) === 'cmd' && partie.lancesCmd) b.push(`<span class="badge taxe">+${2 * partie.lancesCmd}</span>`);
  let contenu;
  if (src) contenu = `<img alt="${esc(c.jeton ? defJeton(c.jeton).nom_fr : nomFr(c.nom))}" src="${esc(src)}" loading="lazy" decoding="async">`;
  else if (c.jeton) {
    const d = defJeton(c.jeton);
    contenu = `<span class="texte"><b>${esc(d.nom_fr)}</b><small>${esc(d.type_fr)}</small><span>${esc(d.texte_fr ?? d.texte ?? '')}</span>${d.pt && !(partie && zoneDe(c.uid) === 'champ') ? `<i>${esc(d.pt)}</i>` : ''}</span>`;
  } else {
    const f = info(c.nom)?.faces?.[face] || {};
    contenu = `<span class="texte"><b>${esc(nomFr(c.nom))}</b><small>${esc(f.cout || '')}</small><small>${esc(typeAffiche(c, face))}</small>${f.f != null && !(partie && zoneDe(c.uid) === 'champ') ? `<i>${esc(f.f)}/${esc(f.e)}</i>` : ''}</span>`;
  }
  return `<span class="c${c.engage && partie && zoneDe(c.uid) === 'champ' ? ' engagee' : ''}${c.jeton ? ' jeton' : ''} ${extra}">${contenu}${b.length ? `<span class="badges">${b.join('')}</span>` : ''}</span>`;
}
const bouton = (c, extra = '') => `<button class="c-bouton" style="all:unset;cursor:pointer;display:block" data-carte="${c.uid}" aria-label="${esc(c.jeton ? defJeton(c.jeton).nom_fr : nomFr(c.nom))}">${carteHtml(c, undefined, extra)}</button>`;

function trierMain() {
  partie.zones.main.sort((a, b) => {
    const A = partie.cartes[a], B = partie.cartes[b];
    const ta = estTerrain(A) ? 0 : 1, tb = estTerrain(B) ? 0 : 1;
    if (ta !== tb) return ta - tb;
    return (info(A.nom)?.cmc ?? 0) - (info(B.nom)?.cmc ?? 0);
  });
}
function jouable(c) {
  if (estTerrain(c)) return partie.terrains < terrainsMax();
  return essaiPaiement(c, zoneDe(c.uid)).ok;
}
// Paiement « à blanc » d'un sort avec taxe, réductions, convocation, improvisation et fouille.
function extrasSort(c, f) {
  const t = f.texte || '';
  return { convoke: /\bConvoke\b/.test(t), improvise: /\bImprovise\b/.test(t), delve: /\bDelve\b/.test(t) ? c.uid : null };
}
function essaiPaiement(c, z, face = c.face || 0) {
  const f = info(c.nom)?.faces?.[face] || faceDe(c);
  const taxe = z === 'cmd' ? 2 * partie.lancesCmd : 0;
  const red = reductionCout(c, f, { sup: taxe });
  return { ...payer((f.cout || '').replace(/\{X\}/g, ''), taxe - red, f.type, extrasSort(c, f)), red };
}

function rendre() {
  if (!partie) return accueil();
  if (!partie.garde) return ecranMulligan();
  const p = projet(partie.projet);
  const champ = partie.zones.champ.map(u => partie.cartes[u]);
  const creatures = champ.filter(c => estCreature(c));
  const terrains = champ.filter(c => estTerrain(c) && !estCreature(c));
  const autres = champ.filter(c => !estCreature(c) && !estTerrain(c));
  const m = resumeMana();
  trierMain();
  const rang = (titre, l) => l.length ? `<div class="rang"><h3>${titre} <span>${l.length}</span></h3><div class="rang-cartes">${l.map(c => bouton(c)).join('')}</div></div>` : '';
  const forceTotale = attaquants().reduce((a, c) => a + Math.max(0, force(c)), 0);
  $('#app').innerHTML = `<div class="table">
    <div class="bandeau">
      <button data-a="menu" aria-label="Menu">☰</button>
      <span class="tour">Tour ${partie.tour}</span>
      <button data-a="annuler" aria-label="Annuler la dernière action" ${pile.length ? '' : 'disabled'}>↶</button>
      <div class="vies">
        <button class="vie" data-a="vies"><b>${partie.vie}</b><small>Moi</small></button>
        <button class="vie adv" data-a="vies"><b>${partie.adv}</b><small>Poisson</small></button>
      </div>
    </div>
    <div class="plateau">
      <div class="zones">
        <div class="commandement">${[...partie.zones.cmd, ...partie.zones.compagnon].map(u => bouton(partie.cartes[u])).join('') || '<span class="discret" style="font-size:12px">Commandant en jeu</span>'}</div>
        <div class="piles">
          <button class="pile" data-a="bib"><b>${partie.zones.bib.length}</b>Biblio.</button>
          <button class="pile" data-a="cim"><b>${partie.zones.cim.length}</b>Cimetière</button>
          <button class="pile" data-a="exil"><b>${partie.zones.exil.length}</b>Exil</button>
        </div>
      </div>
      <div class="mana"><span>Mana dispo</span><b>${m.total}</b>${m.couleurs.map(c => `<span class="pip ${c}">${c}</span>`).join('')}
        <span class="discret" style="margin-left:auto">${terrainsMax() > 1 ? `Terrains ${partie.terrains}/${terrainsMax()}` : `Terrain ${partie.terrains ? 'joué' : 'à jouer'}`}${partie.degatsCmd ? ` · ${partie.degatsCmd} blessures cmd` : ''}</span></div>
      ${jetonsJoueur() ? `<div class="jetons-joueur">${jetonsJoueur()}</div>` : ''}
      ${emblemes().length ? `<div class="emblemes">${emblemes().map((e, i) => `<button class="embleme" data-a="emb:${i}"><b>✦</b> <i>${esc(e.source)}</i> <span>${esc(e.aff)}</span></button>`).join('')}</div>` : ''}
      ${rang('Créatures', creatures)}${rang('Autres permanents', autres)}${rang('Terrains', terrains)}
      ${champ.length ? '' : '<p class="discret" style="text-align:center;margin-top:24px">Touche une carte de ta main pour la jouer.<br>Le mana est payé automatiquement.</p>'}
    </div>
    <div class="main"><h3>Main <span>${partie.zones.main.length}</span><span style="margin-left:auto">${esc(court(partie.cmd))} · ${esc(p.nom)}</span></h3>
      <div class="main-cartes">${partie.zones.main.map(u => { const c = partie.cartes[u]; return bouton(c, jouable(c) ? 'jouable' : ''); }).join('') || '<span class="discret">Main vide</span>'}</div></div>
    <div class="actions">
      <button data-a="piocher">Piocher</button>
      <button data-a="jetons">Jetons</button>
      <button data-a="attaquer" ${forceTotale ? '' : 'disabled'}>Attaquer${forceTotale ? `<br><small>${forceTotale}</small>` : ''}</button>
      <button data-a="biblio">Biblio.</button>
      <button class="principal" data-a="tour">Tour ${partie.tour + 1} ›</button>
    </div>
  </div>`;
}
function fin() { sauver(); rendre(); verifierVictoire(); }

// ---------- Mulligan ----------
function verdictMain(uids) {
  const cs = uids.map(u => partie.cartes[u]);
  const t = cs.filter(estTerrain).length;
  const sorts = cs.filter(c => !estTerrain(c));
  const moy = sorts.length ? sorts.reduce((a, c) => a + (info(c.nom)?.cmc ?? 0), 0) / sorts.length : 0;
  const rampe = sorts.filter(c => capacitesMana(c, partie.identite).length || /Search your library for [^.]*land/.test(texteDe(c))).length;
  const classe = t >= 3 && t <= 5 ? 'bon' : (t === 2 && rampe) || t === 6 ? 'moyen' : 'mauvais';
  const mot = { bon: 'Main jouable', moyen: 'À risque', mauvais: 'À mulliganer' }[classe];
  return { t, moy, rampe, classe, mot };
}
function ecranMulligan() {
  const v = verdictMain(partie.zones.main);
  const gratuit = reglages.mullGratuit ? 1 : 0;
  const aMettre = Math.max(0, partie.mulligans - gratuit);
  $('#app').innerHTML = `<div class="mulligan">
    <header><h1>Main de départ${partie.mulligans ? ` · mulligan ${partie.mulligans}` : ''}</h1>
      <p style="margin:0"><span class="verdict ${v.classe}">${v.mot}</span> ${v.t} terrain${v.t > 1 ? 's' : ''} · ${7 - v.t} sort${7 - v.t > 1 ? 's' : ''} · coût moyen ${v.moy.toFixed(1)}${v.rampe ? ` · ${v.rampe} accélération${v.rampe > 1 ? 's' : ''}` : ''}</p>
      <p class="discret" style="margin:2px 0 0;font-size:13px">${aMettre ? `En gardant, tu choisiras ${aMettre} carte${aMettre > 1 ? 's' : ''} à mettre en dessous.` : partie.mulligans === 0 && gratuit ? 'Premier mulligan gratuit (Commander).' : ''}</p></header>
    <div class="grille-cartes">${partie.zones.main.map(u => bouton(partie.cartes[u])).join('')}</div>
    <footer><button data-a="mull">Mulligan</button><button class="principal" data-a="garder">Garder</button></footer></div>`;
}
function garder() {
  const gratuit = reglages.mullGratuit ? 1 : 0;
  const aMettre = Math.max(0, partie.mulligans - gratuit);
  if (!aMettre) return commencer();
  // Suggestion : garder 3-4 terrains, mettre dessous les sorts les plus chers.
  const cs = partie.zones.main.map(u => partie.cartes[u]);
  const terr = cs.filter(estTerrain), sorts = cs.filter(c => !estTerrain(c)).sort((a, b) => (info(b.nom)?.cmc ?? 0) - (info(a.nom)?.cmc ?? 0));
  const sel = new Set();
  const cible = 7 - aMettre;
  const terrGarde = Math.min(terr.length, Math.max(3, Math.round(cible * 0.45)));
  terr.slice(terrGarde).forEach(c => sel.size < aMettre && sel.add(c.uid));
  sorts.forEach(c => sel.size < aMettre && sel.add(c.uid));
  terr.slice(0, terrGarde).reverse().forEach(c => sel.size < aMettre && sel.add(c.uid));
  const corps = () => `<h2>Mettre ${aMettre} carte${aMettre > 1 ? 's' : ''} en dessous</h2><p class="sous">Suggestion présélectionnée : touche pour changer.</p>
    <div class="grille-cartes">${cs.map(c => `<div class="choix-carte ${sel.has(c.uid) ? 'choisie' : ''}" data-a="t:${c.uid}">${carteHtml(c)}${sel.has(c.uid) ? '<span class="etiquette">Dessous</span>' : ''}</div>`).join('')}</div>
    <div class="boutons"><button class="principal" data-a="ok" ${sel.size === aMettre ? '' : 'disabled'}>Valider (${sel.size}/${aMettre})</button></div>`;
  ouvrir(corps(), a => {
    if (a.startsWith('t:')) { const u = a.slice(2); sel.has(u) ? sel.delete(u) : sel.size < aMettre && sel.add(u); $('#feuille-corps').innerHTML = corps(); return; }
    if (a === 'ok') {
      fermer();
      for (const u of sel) { retirer(u); partie.zones.bib.push(u); }
      commencer();
    }
  });
}
function commencer() {
  partie.garde = true;
  journal(`Main gardée (${partie.zones.main.length} cartes, ${partie.mulligans} mulligan${partie.mulligans > 1 ? 's' : ''}).`);
  pile = [];
  tourSuivant();
  pile = [];
  fin();
}

// ---------- Feuilles ----------
let surAction = null;
function ouvrir(html, gestion) {
  $('#feuille-corps').innerHTML = html;
  surAction = gestion;
  const d = $('#feuille');
  if (!d.open) d.showModal();
}
function fermer() { const d = $('#feuille'); if (d.open) d.close(); surAction = null; }
$('#feuille').addEventListener('click', e => {
  if (e.target === $('#feuille')) return fermer();
  const el = e.target.closest('[data-a]');
  if (el && surAction && !el.disabled) surAction(el.dataset.a, el);
});

function feuilleCarte(uid) {
  const c = partie.cartes[uid];
  const z = zoneDe(uid);
  const i = info(c.nom);
  const f = faceDe(c);
  const nom = c.jeton ? defJeton(c.jeton).nom_fr : nomFr(c.nom);
  const faces = i?.faces || [];
  const a = [];
  if (!partie.garde) { ouvrir(`<div class="apercu">${carteHtml(c)}<div><h2>${esc(nom)}</h2><p class="oracle">${esc(texteAffiche(c))}</p></div></div>`, () => {}); return; }
  if (z === 'main') {
    const terrain = estTerrain(c);
    const cout = f.cout || '';
    const r = terrain ? null : essaiPaiement(c, z);
    a.push(['jouer', terrain ? 'Jouer le terrain' : `Lancer ${cout ? esc(cout) : ''}${r?.red > 0 ? ` (−{${r.red}})` : ''}${r && !r.ok ? ' (mana insuffisant)' : ''}`, 'principal']);
    optionsSort(c, z).forEach((o, k) => a.push([`opt:${k}`, esc(o.label)]));
    if (faces.length > 1 && ['modal_dfc', 'adventure', 'split'].includes(i.layout)) a.push(['jouer1', `${/Land/.test(faces[1].type) ? 'Jouer' : 'Lancer'} ${esc(faces[1].nom)} ${esc(faces[1].cout || '')}`]);
    a.push(['gratuit', 'Jouer sans payer'], ['cim', 'Défausser'], ['exil', 'Exiler'], ['bib', 'Dessus de la bibliothèque'], ['bibDessous', 'Dessous de la bibliothèque'], ['champEngage', 'Mettre sur le champ engagé']);
  } else if (z === 'champ') {
    const caps = capacitesLoyaute(c);
    if (est(c, 'Planeswalker') && caps.length) {
      const deja = c.pwTour === partie.tour;
      caps.forEach((cap, k) => a.push([`loyaute:${k}`, `<b>${cap.signe}${cap.brut}</b> · ${esc(cap.aff.length > 60 ? cap.aff.slice(0, 58) + '…' : cap.aff)}`, (k === 0 && !deja ? 'principal' : '') + (cap.cout !== null && (c.m?.loy || 0) + cap.cout < 0 ? '" disabled data-x="' : '')]));
      if (deja) a.unshift(['info', 'Déjà activé ce tour (tu peux quand même)']);
    }
    if (/(^|\n)\{T\}: Put a loyalty counter on each planeswalker you control/.test(texteDe(c)) && !c.engage && peutAgir(c)) a.push(['loyauteChacun', 'Engager : +1 loyauté à chaque planeswalker', caps.length ? '' : 'principal']);
    else if (/(^|\n)\{T\}: Put a loyalty counter/.test(texteDe(c)) && !c.engage) a.push(['info', 'Mal d\'invocation : +1 loyauté utilisable au prochain tour']);
    capacitesActivees(c).forEach((k, n) => a.push([`cap:${n}`, `<b>${esc(k.coutAff)}</b> · ${esc(k.aff.length > 70 ? k.aff.slice(0, 68) + '…' : k.aff)}`, (k.tap && c.engage) || (k.tap && !peutAgir(c) && estCreature(c)) ? '" disabled data-x="' : '']));
    optionsSort(c, z).forEach((o, k) => a.push([`opt:${k}`, esc(o.label), 'principal']));
    if (seuilStation(c)) a.push(['station', `Stationner (${c.m?.autre || 0}/${seuilStation(c)} charges)`, 'principal']);
    if (/[Pp]roliferate/.test(texteDe(c)) && !capacitesActivees(c).some(k => /[Pp]roliferate/.test(k.effet))) a.push(['proliferer', 'Proliférer']);
    a.push(['engager', c.engage ? 'Dégager' : 'Engager', a.length ? '' : 'principal']);
    const r = analyseRecherche(texteDe(c));
    if (r && r.terrain) a.push(['recherche', estTerrain(c) && /Sacrifice/.test(texteDe(c)) ? 'Sacrifier : chercher un terrain' : 'Chercher (capacité)']);
    if (estCreature(c) && force(c) > 0) a.push(['frapper', `Infliger ${force(c)} au poisson`]);
    a.push(['p1+', '+1/+1'], ['p1-', '−(+1/+1)'], ['loy+', 'Loyauté +1'], ['loy-', 'Loyauté −1'], ['autre+', 'Marqueur +'], ['autre-', 'Marqueur −'], ['mod+', 'Force +1 (ce tour)'], ['mod-', 'Force −1']);
    if (faces.length > 1 && ['transform', 'modal_dfc', 'flip', 'meld'].includes(i.layout)) a.push(['retourner', 'Transformer / retourner']);
    a.push(['copier', 'Copier (jeton)']);
    const js = jetonsDuDeck().filter(j => j.sources.some(s => cle(s) === cle(c.nom)));
    for (const j of js.slice(0, 3)) a.push([`jeton:${j.id}`, `Créer : ${esc(defJeton(j.id).nom_fr)}${defJeton(j.id).pt ? ' ' + defJeton(j.id).pt : ''}`]);
    a.push(['main', 'Renvoyer en main'], ['cim', c.jeton ? 'Détruire' : 'Au cimetière (détruire / sacrifier)'], ['exil', 'Exiler'], ['bib', 'Dessus de la bibliothèque']);
    if (c.estCmd) a.push(['cmdZone', 'Zone de commandement']);
  } else if (z === 'cmd' || z === 'compagnon') {
    if (c.compagnon) a.push(['compagnonMain', 'Mettre en main (payer {3})', 'principal']);
    else a.push(['jouer', `Lancer ${esc(f.cout || '')}${partie.lancesCmd ? ` + taxe ${2 * partie.lancesCmd}` : ''}`, 'principal'], ['gratuit', 'Lancer sans payer']);
    if (!c.compagnon) optionsSort(c, z).forEach((o, k) => a.push([`opt:${k}`, esc(o.label)]));
  } else {
    if (c.aventure && z === 'exil') a.push(['jouer', `Lancer ${esc(f.cout)} (depuis l'aventure)`, 'principal']);
    if (c.warpExil && z === 'exil') a.push(['jouer', `Lancer ${esc(f.cout)} (après distorsion)`, 'principal']);
    if (c.temps && z === 'exil') a.push(['info', `Suspendu : ${c.temps} marqueur${c.temps > 1 ? 's' : ''} de temps`]);
    optionsSort(c, z).forEach((o, k) => a.push([`opt:${k}`, esc(o.label), 'principal']));
    a.push(['main', 'En main'], ['champ', 'Sur le champ de bataille'], ['jouer', 'Lancer (payer)'], ['bib', 'Dessus de la bibliothèque'], ['bibDessous', 'Dessous de la bibliothèque']);
    if (z !== 'cim') a.push(['cim', 'Au cimetière']);
    if (z !== 'exil') a.push(['exil', 'Exiler']);
  }
  const enTete = k => k.startsWith('loyaute:') || k === 'info' || k.startsWith('cap:');
  a.splice(0, a.length, ...a.filter(([k]) => enTete(k)), ...a.filter(([k]) => !enTete(k)));
  const nTete = Math.max(1, a.filter(([k]) => enTete(k)).length);
  ouvrir(`<div class="apercu">${carteHtml(c)}<div><h2>${esc(nom)}</h2>
      <p class="sous">${esc(typeAffiche(c))}</p>
      <div class="colonne">${a.slice(0, nTete).map(([k, t, cl]) => `<button class="${cl || ''}" data-a="${k}">${t}</button>`).join('')}</div></div></div>
    <div class="boutons">${a.slice(nTete).map(([k, t, cl]) => `<button class="${cl || ''}" data-a="${k}">${t}</button>`).join('')}</div>
    <details><summary class="discret">Texte de la carte</summary><p class="oracle">${esc(faces.length > 1 && !c.jeton ? faces.map((x, k) => (i.fr?.split(' // ')[k] || x.nom) + '\n' + texteAffiche(c, k)).join('\n\n') : texteAffiche(c))}</p></details>`, act => actionCarte(uid, act));
}
function actionCarte(uid, act) {
  const c = partie.cartes[uid];
  fermer();
  if (act === 'jouer') return lancer(uid);
  if (act === 'jouer1') return lancer(uid, { face: 1 });
  if (act.startsWith('cap:')) return activerCapacite(uid, +act.slice(4));
  if (act.startsWith('opt:')) return lancerOption(uid, +act.slice(4));
  if (act === 'gratuit') return jouer(uid, { gratuit: true });
  if (act === 'info') return;
  if (act.startsWith('loyaute:')) {
    const k = +act.slice(8), cap = capacitesLoyaute(c)[k];
    if (cap.cout === null) {
      let x = cap.signe === '−' ? Math.max(0, c.m?.loy || 0) : 1;
      return ouvrir(`<h2>${esc(court(c.nom))} ${cap.signe}X</h2><p class="sous">${esc(cap.aff)}</p><div class="compteur"><button data-a="-">−</button><b id="valx">${x}</b><button data-a="+">+</button></div><div class="boutons"><button class="principal" data-a="ok">Valider</button></div>`, b => {
        if (b === '-') x = Math.max(0, x - 1); if (b === '+') x++;
        if (b === 'ok') { fermer(); return activerLoyaute(uid, k, x); }
        $('#valx').textContent = x;
      });
    }
    return activerLoyaute(uid, k);
  }
  if (act === 'loyauteChacun') return loyauteChacun(uid);
  if (act === 'station') return feuilleStation(uid);
  if (act === 'proliferer') return proliferer();
  memoriser();
  const m = c.m || (c.m = {});
  switch (act) {
    case 'engager': c.engage = !c.engage; break;
    case 'p1+': m.p1 = (m.p1 || 0) + 1; break;
    case 'p1-': m.p1 = Math.max(0, (m.p1 || 0) - 1); break;
    case 'loy+': m.loy = (m.loy || 0) + 1; break;
    case 'loy-': m.loy = (m.loy || 0) - 1; if (m.loy <= 0 && est(c, 'Planeswalker')) { deplacer(uid, 'cim'); } break;
    case 'autre+': m.autre = (m.autre || 0) + 1; break;
    case 'autre-': m.autre = Math.max(0, (m.autre || 0) - 1); break;
    case 'mod+': c.mod = (c.mod || 0) + 1; break;
    case 'mod-': c.mod = (c.mod || 0) - 1; break;
    case 'retourner': c.face = c.face ? 0 : 1; journal(`${court(c.nom)} retourné.`); break;
    case 'frapper': partie.adv -= force(c); if (c.estCmd) partie.degatsCmd += force(c); journal(`${court(c.nom)} inflige ${force(c)} au poisson.`); break;
    case 'copier': {
      const u = nouvelleCarte(c.nom, { copie: true, jeton: c.jeton, face: c.face });
      entrer(u); journal(`Copie de ${court(c.nom)} créée.`); break;
    }
    case 'recherche': pile.pop(); return activerRecherche(uid);
    case 'champEngage': deplacer(uid, 'champ', { engage: true }); break;
    case 'cmdZone': deplacer(uid, 'cmd', { forcer: true }); break;
    case 'compagnonMain': {
      const r = payer('{3}');
      if (!r.ok) { pile.pop(); toast(`Impossible de payer {3} : ${r.raison}.`, [['Quand même', () => { memoriser(); retirer(uid); partie.zones.main.push(uid); journal(`${court(c.nom)} mis en main.`); fin(); }]]); return; }
      r.uids.forEach(u => { partie.cartes[u].engage = true; });
      r.sac.forEach(u => quitterChamp(u, 'cim'));
      retirer(uid); partie.zones.main.push(uid); journal(`${court(c.nom)} mis en main pour {3}.`); break;
    }
    default:
      if (act.startsWith('jeton:')) creerJeton(act.slice(6), 1);
      else if (NOMS_ZONES[act]) deplacer(uid, act);
  }
  fin();
}

// Fetchland / effet de recherche : choix automatique du meilleur terrain.
function activerRecherche(uid, sacrifierAvant = false) {
  const c = partie.cartes[uid];
  const r = analyseRecherche(texteDe(c));
  if (!r) return;
  memoriser();
  if (/Pay 1 life/.test(texteDe(c))) partie.vie -= 1;
  const gainHideout = texteDe(c).match(/then shuffle and you gain (\d+) life/);
  if (gainHideout) gagnerVie(+gainHideout[1], court(c.nom));
  if (estTerrain(c) && (/Sacrifice/.test(texteDe(c)) || sacrifierAvant)) deplacer(uid, 'cim');
  else c.engage = true;
  const candidats = partie.zones.bib.map(u => partie.cartes[u]).filter(x => correspond(x, r));
  if (!candidats.length) { journal(`${court(c.nom)} : aucun terrain correspondant.`); toast('Aucune carte correspondante dans la bibliothèque.'); melanger(partie.zones.bib); return fin(); }
  const meilleur = meilleurTerrain(candidats);
  if (reglages.auto && r.nombre === 1) {
    poserRecherche(meilleur.uid, r, court(c.nom));
    toast(`${court(c.nom)} → ${court(meilleur.nom)}`, [['Changer', () => { annuler(); feuilleRechercheTerrain(uid, r); }]]);
    return fin();
  }
  pile.pop();
  annulerSansRendu();
  feuilleRechercheTerrain(uid, r);
}
function annulerSansRendu() { if (pile.length) partie = JSON.parse(pile.pop()); }
function feuilleRechercheTerrain(uid, r) {
  const c = partie.cartes[uid];
  const candidats = partie.zones.bib.map(u => partie.cartes[u]).filter(x => correspond(x, r));
  const vus = new Map();
  for (const x of candidats) if (!vus.has(x.nom)) vus.set(x.nom, x);
  ouvrir(`<h2>${esc(court(c.nom))}</h2><p class="sous">Choisis la carte (${esc(r.desc)})</p>
    <div class="grille-cartes">${[...vus.values()].map(x => `<div data-a="p:${x.uid}">${carteHtml(x)}</div>`).join('')}</div>`, a => {
    if (!a.startsWith('p:')) return;
    fermer(); memoriser();
    if (/Pay 1 life/.test(texteDe(c))) partie.vie -= 1;
    if (zoneDe(uid) === 'champ' && estTerrain(c)) deplacer(uid, 'cim');
    poserRecherche(a.slice(2), r, court(c.nom));
    fin();
  });
}
function poserRecherche(cible, r, source) {
  const x = partie.cartes[cible];
  if (r.champ || r.terrain && !/hand/.test(r.desc)) entrer(cible, { engage: r.engage });
  else { retirer(cible); partie.zones.main.push(cible); }
  melanger(partie.zones.bib);
  journal(`${source} : ${court(x.nom)} cherché${zoneDe(cible) === 'champ' ? (x.engage ? ' (engagé)' : '') : ' (en main)'}, bibliothèque mélangée.`);
}
// Terrain qui apporte la couleur la plus demandée par la main et absente du champ.
function meilleurTerrain(candidats) {
  const besoin = {};
  for (const u of partie.zones.main) for (const p of lireCout(faceDe(partie.cartes[u]).cout).pips) for (const c of p.c) besoin[c] = (besoin[c] || 0) + 1;
  for (const u of partie.zones.cmd) for (const p of lireCout(faceDe(partie.cartes[u]).cout).pips) for (const c of p.c) besoin[c] = (besoin[c] || 0) + 2;
  const dispo = new Set(partie.zones.champ.map(u => source(partie.cartes[u], partie.identite)).filter(Boolean).flatMap(s => [...s.c]));
  const score = x => {
    const s = source(x, partie.identite);
    const cs = s ? [...s.c] : [];
    return cs.reduce((a, c) => a + (besoin[c] || 0) * (dispo.has(c) ? 1 : 3) + 0.5, 0) - (arriveEngage(x).engage ? 0.3 : 0);
  };
  return candidats.slice().sort((a, b) => score(b) - score(a))[0];
}
function feuilleRecherche(r, titre) {
  const filtre = r ? (x => correspond(x, r)) : () => true;
  feuilleBibliotheque(titre, filtre);
}

function feuilleBibliotheque(titre = 'Chercher dans la bibliothèque', filtre = () => true) {
  let q = '';
  const corps = () => {
    const vus = new Map();
    for (const u of partie.zones.bib) {
      const x = partie.cartes[u];
      if (!filtre(x)) continue;
      const n = (nomFr(x.nom) + ' ' + x.nom + ' ' + typeDe(x)).toLowerCase();
      if (q && !n.includes(q.toLowerCase())) continue;
      if (!vus.has(x.nom)) vus.set(x.nom, x);
    }
    return `<h2>${esc(titre)}</h2><input class="recherche" id="q" placeholder="Nom ou type (Forest, Creature…)" value="${esc(q)}">
      <p class="sous" style="margin-top:6px">${vus.size} carte${vus.size > 1 ? 's' : ''} · touche une carte pour la prendre (la bibliothèque est mélangée ensuite)</p>
      <div class="grille-cartes">${[...vus.values()].sort((a, b) => nomFr(a.nom).localeCompare(nomFr(b.nom))).map(x => `<div data-a="p:${x.uid}">${carteHtml(x)}</div>`).join('')}</div>`;
  };
  ouvrir(corps(), a => {
    if (!a.startsWith('p:')) return;
    const u = a.slice(2), x = partie.cartes[u];
    ouvrir(`<div class="apercu">${carteHtml(x)}<div><h2>${esc(nomFr(x.nom))}</h2><div class="colonne">
      <button class="principal" data-a="main">En main</button><button data-a="champ">Sur le champ</button><button data-a="champEngage">Sur le champ engagé</button>
      <button data-a="bib">Dessus de la bibliothèque</button><button data-a="cim">Au cimetière</button><button data-a="exil">En exil</button></div></div></div>`, dest => {
      fermer(); memoriser();
      if (dest === 'bib') { retirer(u); melanger(partie.zones.bib); partie.zones.bib.unshift(u); journal(`${court(x.nom)} cherché et placé au-dessus.`); }
      else { deplacer(u, dest === 'champEngage' ? 'champ' : dest, { engage: dest === 'champEngage' }); melanger(partie.zones.bib); journal('Bibliothèque mélangée.'); }
      fin();
    });
  });
  const brancher = () => {
    const champ = $('#q');
    champ?.addEventListener('input', () => {
      q = champ.value; const pos = champ.selectionStart;
      $('#feuille-corps').innerHTML = corps();
      const n = $('#q'); n.focus(); n.setSelectionRange(pos, pos); brancher();
    });
  };
  brancher();
}

// Regard / Surveillance / Meule
function feuilleDessus(n, mode, defaut = 'bib', titre = null, consigne = null) {
  const dessus = partie.zones.bib.slice(0, n);
  const dest = Object.fromEntries(dessus.map(u => [u, defaut]));
  if (defaut === 'bibDessous') melanger(dessus);
  const options = mode === 'surveil' ? [['bib', 'Dessus'], ['cim', 'Cimetière']] : mode === 'regard' ? [['bib', 'Dessus'], ['bibDessous', 'Dessous']] : [['bib', 'Dessus'], ['bibDessous', 'Dessous'], ['main', 'Main'], ['cim', 'Cimetière'], ['exil', 'Exil']];
  const titres = { regard: `Regard ${n}`, surveil: `Surveillance ${n}`, voir: `Regarder les ${n} du dessus` };
  const corps = () => `<h2>${esc(titre || titres[mode])}</h2>${consigne ? `<p class="oracle">${esc(consigne)}</p>` : ''}<p class="sous">Touche une carte pour changer sa destination (${options.map(o => o[1].toLowerCase()).join(', ')}). Ordre conservé de gauche à droite.</p>
    <div class="grille-cartes">${dessus.map(u => `<div class="choix-carte" data-a="t:${u}">${carteHtml(partie.cartes[u])}<span class="etiquette">${options.find(o => o[0] === dest[u])[1]}</span></div>`).join('')}</div>
    <div class="boutons"><button class="principal" data-a="ok">Valider</button></div>`;
  ouvrir(corps(), a => {
    if (a.startsWith('t:')) { const u = a.slice(2); const i = options.findIndex(o => o[0] === dest[u]); dest[u] = options[(i + 1) % options.length][0]; $('#feuille-corps').innerHTML = corps(); return; }
    if (a !== 'ok') return;
    fermer(); memoriser();
    partie.zones.bib = partie.zones.bib.slice(n);
    const haut = dessus.filter(u => dest[u] === 'bib');
    partie.zones.bib.unshift(...haut);
    for (const u of dessus) if (dest[u] === 'bibDessous') partie.zones.bib.push(u);
    for (const u of dessus) if (!['bib', 'bibDessous'].includes(dest[u])) partie.zones[dest[u]].push(u);
    const r = {}; for (const u of dessus) r[dest[u]] = (r[dest[u]] || 0) + 1;
    journal(`${titre || titres[mode]} : ${Object.entries(r).map(([k, v]) => `${v} ${options.find(o => o[0] === k)[1].toLowerCase()}`).join(', ')}.`);
    fin();
  });
}
function feuilleBiblio() {
  let n = 1;
  const corps = () => `<h2>Bibliothèque <small class="discret">${partie.zones.bib.length} cartes</small></h2>
    <div class="ligne"><span>Nombre</span><div class="compteur"><button data-a="-">−</button><b>${n}</b><button data-a="+">+</button></div></div>
    <div class="boutons"><button data-a="piocher">Piocher ${n}</button><button data-a="regard">Regard ${n}</button><button data-a="surveil">Surveillance ${n}</button>
    <button data-a="voir">Regarder ${n}</button><button data-a="meule">Meuler ${n}</button><button data-a="exil">Exiler ${n} du dessus</button><button data-a="reveler">Révéler jusqu'à un terrain</button></div>
    <div class="boutons"><button class="principal" data-a="chercher">Chercher une carte</button><button data-a="chercherTerrain">Chercher un terrain de base</button><button data-a="melanger">Mélanger</button></div>`;
  ouvrir(corps(), a => {
    if (a === '-') { n = Math.max(1, n - 1); $('#feuille-corps').innerHTML = corps(); return; }
    if (a === '+') { n++; $('#feuille-corps').innerHTML = corps(); return; }
    if (['regard', 'surveil', 'voir'].includes(a)) return feuilleDessus(Math.min(n, partie.zones.bib.length), a);
    if (a === 'chercher') return feuilleBibliotheque();
    if (a === 'chercherTerrain') return feuilleBibliotheque('Chercher un terrain de base', x => typeDe(x).includes('Basic'));
    fermer(); memoriser();
    if (a === 'piocher') piocher(n);
    if (a === 'meule') { const l = partie.zones.bib.splice(0, n); partie.zones.cim.push(...l); journal(`Meule ${l.length} : ${l.map(u => court(partie.cartes[u].nom)).join(', ')}.`); }
    if (a === 'exil') { const l = partie.zones.bib.splice(0, n); partie.zones.exil.push(...l); journal(`Exil du dessus : ${l.map(u => court(partie.cartes[u].nom)).join(', ')}.`); }
    if (a === 'melanger') { melanger(partie.zones.bib); journal('Bibliothèque mélangée.'); }
    if (a === 'reveler') {
      const i = partie.zones.bib.findIndex(u => estTerrain(partie.cartes[u]));
      if (i < 0) toast('Aucun terrain dans la bibliothèque.');
      else { const rev = partie.zones.bib.splice(0, i + 1); const t = rev.pop(); partie.zones.main.push(t); partie.zones.bib.push(...rev); journal(`Révélé ${rev.length + 1} carte(s) : ${court(partie.cartes[t].nom)} en main, le reste dessous.`); }
    }
    fin();
  });
}
function feuilleZone(z) {
  const titres = { cim: 'Cimetière', exil: 'Exil' };
  const l = partie.zones[z].slice().reverse();
  ouvrir(`<h2>${titres[z]} <small class="discret">${l.length}</small></h2>
    <div class="grille-cartes">${l.map(u => `<div data-a="c:${u}">${carteHtml(partie.cartes[u])}</div>`).join('') || '<p class="discret">Vide</p>'}</div>`, a => {
    if (a.startsWith('c:')) feuilleCarte(a.slice(2));
  });
}
function feuilleVies() {
  const corps = () => `<h2>Points de vie</h2>
    <div class="ligne"><span style="width:6em">Moi</span><div class="compteur"><button data-a="v-5">−5</button><button data-a="v-1">−1</button><b>${partie.vie}</b><button data-a="v+1">+1</button><button data-a="v+5">+5</button></div></div>
    <div class="ligne"><span style="width:6em">Poisson</span><div class="compteur"><button data-a="a-5">−5</button><button data-a="a-1">−1</button><b>${partie.adv}</b><button data-a="a+1">+1</button><button data-a="a+5">+5</button></div></div>
    <div class="ligne"><span style="width:6em">Blessures cmd</span><div class="compteur"><button data-a="c-1">−1</button><b>${partie.degatsCmd}</b><button data-a="c+1">+1</button></div></div>
    <p class="sous">Les pertes de vie du poisson (drain, brûlure…) se notent ici ; l'attaque les compte toute seule.</p>`;
  let modifie = false;
  ouvrir(corps(), a => {
    const m = a.match(/^([vac])([+-]\d+)$/);
    if (!m) return;
    if (!modifie) { memoriser(); modifie = true; }
    const d = +m[2];
    if (m[1] === 'v') { if (d > 0) gagnerVie(d, 'ajout manuel'); else partie.vie += d; }
    if (m[1] === 'a') partie.adv += d;
    if (m[1] === 'c') partie.degatsCmd = Math.max(0, partie.degatsCmd + d);
    sauver(); $('#feuille-corps').innerHTML = corps();
    $('#feuille').addEventListener('close', () => { rendre(); verifierVictoire(); }, { once: true });
  });
}
function feuilleMenu() {
  ouvrir(`<h2>Partie</h2><div class="colonne">
    <button data-a="journal">Journal de la partie</button>
    <button data-a="stats">Statistiques du deck</button>
    <button data-a="rejouer">Nouvelle partie (même deck)</button>
    <button data-a="accueil">Changer de deck</button>
    <label class="coche"><input type="checkbox" data-r="auto" ${reglages.auto ? 'checked' : ''}> Choix automatiques (fetchlands, commandant renvoyé, vies)</label>
    <label class="coche"><input type="checkbox" data-r="piocheT1" ${reglages.piocheT1 ? 'checked' : ''}> Piocher au tour 1 (règle multijoueur)</label>
    <a href="./" style="padding:8px 0">← Visualiseur de decks</a></div>`, a => {
    if (a === 'journal') return feuilleJournal();
    if (a === 'stats') return feuilleStats();
    fermer();
    if (a === 'rejouer') { if (!partie.fini && partie.garde && partie.tour > 1) enregistrerHistorique(true); demarrer(projet(partie.projet), partie.iCmd); }
    if (a === 'accueil') { if (!partie.fini && partie.garde && partie.tour > 1) enregistrerHistorique(true); choix = { projet: partie.projet, cmd: partie.iCmd }; partie = null; localStorage.removeItem(CLE_PARTIE); accueil(); }
  });
  $('#feuille-corps').querySelectorAll('[data-r]').forEach(el => el.addEventListener('change', () => { reglages[el.dataset.r] = el.checked; sauverReglages(); }));
}
function feuilleJournal() {
  ouvrir(`<h2>Journal</h2><ul class="journal">${partie.journal.map(j => `<li><b>T${j.t}</b>${esc(j.texte)}</li>`).join('')}</ul>`, () => {});
}

// ---------- Statistiques ----------
function historique(pid, cmd) {
  try { return JSON.parse(localStorage.getItem(CLE_HISTO) || '[]').filter(h => h.projet === pid && (!cmd || h.cmd === cmd)); } catch { return []; }
}
const moyenne = l => l.length ? (l.reduce((a, b) => a + b, 0) / l.length) : null;
function statsHtml(pid, cmd) {
  const h = historique(pid, cmd);
  if (!h.length) return '<p class="discret">Aucune partie terminée avec ce commandant pour l\'instant.</p>';
  const vict = h.filter(x => x.victoire);
  const tours = {};
  vict.forEach(x => { tours[x.victoire] = (tours[x.victoire] || 0) + 1; });
  const maxT = Math.max(1, ...Object.values(tours));
  const f = (x, d = 1) => x == null ? '—' : x.toFixed(d).replace('.', ',');
  return `<div class="chiffres">
    <div><b>${h.length}</b><span>parties</span></div>
    <div><b>${f(moyenne(vict.map(x => x.victoire)))}</b><span>tour moyen de victoire</span></div>
    <div><b>${f(moyenne(h.filter(x => x.cmdTour != null).map(x => x.cmdTour)))}</b><span>tour moyen du commandant</span></div>
    <div><b>${f(moyenne(h.filter(x => x.manaT4 != null).map(x => x.manaT4)))}</b><span>mana au tour 4</span></div>
    <div><b>${f(moyenne(h.map(x => x.mulligans)), 2)}</b><span>mulligans par partie</span></div></div>
    ${vict.length ? `<h3 style="font-size:15px;margin:14px 0 6px">Tour de victoire</h3><div class="barres">${Object.keys(tours).sort((a, b) => a - b).map(t => `<div><span>Tour ${t}</span><i style="width:${(tours[t] / maxT) * 100}%"></i><b>${tours[t]}</b></div>`).join('')}</div>` : ''}`;
}
function feuilleStats() {
  ouvrir(`<h2>Statistiques · ${esc(court(partie.cmd))}</h2>${statsHtml(partie.projet, partie.cmd)}
    <h3 style="font-size:15px;margin:14px 0 6px">Cette partie</h3>
    <div class="barres">${partie.stats.manaTour.map((m, t) => m == null ? '' : `<div><span>Tour ${t}</span><i style="width:${Math.min(100, m * 8)}%"></i><b>${m}</b></div>`).join('')}</div>
    <p class="sous">Mana disponible au début de chaque tour.</p>`, () => {});
}

// Simulation de mains de départ : 10 000 tirages, terrains en main.
function analyseMains(p, iCmd) {
  const { cartes } = listeDeck(p, iCmd);
  const terr = cartes.map(n => /Land/.test(info(n)?.faces?.[0]?.type || '') ? 1 : 0);
  const N = 10000, dist = Array(8).fill(0);
  for (let k = 0; k < N; k++) {
    const t = terr.slice(); let s = 0;
    for (let i = 0; i < 7; i++) { const j = i + Math.floor(Math.random() * (t.length - i)); [t[i], t[j]] = [t[j], t[i]]; s += t[i]; }
    dist[s]++;
  }
  const ok = (dist[3] + dist[4] + dist[5]) / N;
  const max = Math.max(...dist);
  return `<p>${terr.reduce((a, b) => a + b, 0)} terrains sur ${cartes.length} cartes · <b>${Math.round(ok * 100)} %</b> de mains à 3-5 terrains (10 000 tirages).</p>
    <div class="barres">${dist.map((d, i) => `<div><span>${i} terrain${i > 1 ? 's' : ''}</span><i style="width:${(d / max) * 100}%"></i><b>${Math.round(d / N * 100)} %</b></div>`).join('')}</div>`;
}

// ---------- Accueil ----------
async function accueil() {
  if (!choix.projet) choix.projet = donnees.projets[0].id;
  const p = projet(choix.projet);
  const v = versionActive(p);
  const cfg = v.configurations[choix.cmd] || v.configurations[0];
  const img = (pr, nom) => { const x = pr.proxies?.[nom]?.[0] || (info(nom)?.imgFr || info(nom)?.img || [])[0]; return x ? `<img alt="" src="${esc(x)}" loading="lazy">` : '<span class="sans-img"></span>'; };
  $('#app').innerHTML = `<div class="accueil">
    <header><h1>Goldfish</h1><a href="./">← Visualiseur</a><a href="simulations.html">Simulations</a></header>
    <p class="discret" style="margin-top:0">Teste un deck seul avec tes proxies. Mulligan, pioche, terrains engagés, fetchlands, paiement du mana, taxe et attaques sont gérés pour toi.</p>
    <div class="decks">${donnees.projets.map(x => { const cs = versionActive(x).configurations; return `<button class="deck-choix ${cs.length < 2 ? 'seul' : ''}" data-p="${x.id}" aria-pressed="${x.id === p.id}">${cs.slice(0, 2).map(c => img(x, c.nom)).join('')}<span>${esc(x.nom)}</span></button>`; }).join('')}</div>
    <div class="reglages" id="reglages">
      <h2>${esc(p.nom)} <small class="discret">${esc(v.version)}</small></h2>
      <div class="cmds">${v.configurations.map((c, i) => `<button data-cmd="${i}" aria-pressed="${c === cfg}">${esc(court(c.nom))}</button>`).join('')}</div>
      <label class="coche"><input type="checkbox" data-r="mullGratuit" ${reglages.mullGratuit ? 'checked' : ''}> Premier mulligan gratuit</label>
      <label class="coche"><input type="checkbox" data-r="piocheT1" ${reglages.piocheT1 ? 'checked' : ''}> Piocher au tour 1 (règle multijoueur)</label>
      <label class="coche"><input type="checkbox" data-r="auto" ${reglages.auto ? 'checked' : ''}> Choix automatiques</label>
      <p id="etat" class="discret" style="margin:0"></p>
      <button class="principal lancer" id="lancer" disabled>Préparation…</button>
      <details><summary>Statistiques de ce deck</summary><div style="margin-top:8px">${statsHtml(p.id, cfg.nom)}</div><div id="mains" style="margin-top:12px"></div></details>
    </div></div>`;
  $('#app').querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { choix = { projet: b.dataset.p, cmd: 0 }; history.replaceState(null, '', '#' + b.dataset.p); accueil(); $('#reglages').scrollIntoView({ behavior: 'smooth' }); }));
  $('#app').querySelectorAll('[data-cmd]').forEach(b => b.addEventListener('click', () => { choix.cmd = +b.dataset.cmd; history.replaceState(null, '', `#${choix.projet}/${choix.cmd}`); accueil(); }));
  $('#app').querySelectorAll('[data-r]').forEach(el => el.addEventListener('change', () => { reglages[el.dataset.r] = el.checked; sauverReglages(); }));
  const { cartes } = listeDeck(p, choix.cmd);
  const noms = [...cartes, ...v.configurations.map(c => c.nom), p.compagnon].filter(Boolean);
  const pid = p.id;
  try {
    await charger(noms, m => { if (choix.projet === pid) $('#etat').textContent = m; });
  } catch (e) {
    if (choix.projet === pid) $('#etat').textContent = `Scryfall injoignable (${e.message}). Il faut une connexion pour lire les cartes la première fois.`;
    return;
  }
  if (choix.projet !== pid || !$('#lancer')) return;
  const absentes = [...new Set(noms.filter(n => info(n)?.absente))];
  $('#etat').textContent = `${cartes.length + 1} cartes prêtes${absentes.length ? ` · introuvables : ${absentes.join(', ')}` : ''}.`;
  const b = $('#lancer');
  b.disabled = false; b.textContent = 'Lancer une partie';
  b.addEventListener('click', () => demarrer(p, choix.cmd));
  $('#mains').innerHTML = '<h3 style="font-size:15px;margin:0 0 6px">Mains de départ</h3>' + analyseMains(p, choix.cmd);
  // Commandants des autres decks pour les vignettes.
  const vign = donnees.projets.flatMap(x => versionActive(x).configurations.slice(0, 2).map(c => c.nom)).filter(n => !info(n));
  if (vign.length) charger(vign).then(() => { if (!partie) $('#app').querySelectorAll('.deck-choix').forEach((el, i) => { const x = donnees.projets[i]; el.innerHTML = versionActive(x).configurations.slice(0, 2).map(c => img(x, c.nom)).join('') + `<span>${esc(x.nom)}</span>`; }); }).catch(() => {});
}

// ---------- Notifications ----------
function toast(texte, actions = [], duree = 5000) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span>${esc(texte)}</span>`;
  for (const [t, f, garder] of actions) {
    const b = document.createElement('button');
    b.textContent = t;
    b.addEventListener('click', () => { if (!garder) el.remove(); f(); });
    el.append(b);
  }
  const x = document.createElement('button');
  x.className = 'fermer'; x.textContent = '✕'; x.setAttribute('aria-label', 'Fermer');
  x.addEventListener('click', () => el.remove());
  el.append(x);
  const zone = $('#toasts');
  for (const t of zone.children) if (t.firstChild.textContent === texte) t.remove();
  zone.append(el);
  while (zone.children.length > 2) zone.firstChild.remove();
  setTimeout(() => el.remove(), actions.length ? Math.max(duree, 9000) : duree);
}

// ---------- Événements ----------
document.addEventListener('click', e => {
  if (e.target.closest('dialog') || e.target.closest('.toast')) return;
  const carte = e.target.closest('[data-carte]');
  if (carte && partie) return feuilleCarte(carte.dataset.carte);
  const el = e.target.closest('[data-a]');
  if (!el || !partie || el.disabled) return;
  const a = el.dataset.a;
  if (a === 'mull') { partie.mulligans++; piocherMain(7); sauver(); return rendre(); }
  if (a === 'garder') return garder();
  if (a === 'menu') return feuilleMenu();
  if (a === 'annuler') return annuler();
  if (a === 'vies') return feuilleVies();
  if (a.startsWith('emb:')) return feuilleEmbleme(+a.slice(4));
  if (a.startsWith('marq:')) return feuilleMarqueur(a.slice(5));
  if (a === 'bib' || a === 'biblio') return feuilleBiblio();
  if (a === 'cim' || a === 'exil') return feuilleZone(a);
  if (a === 'jetons') return feuilleJetons();
  if (a === 'attaquer') return feuilleAttaque();
  if (a === 'piocher') { memoriser(); piocher(1); return fin(); }
  if (a === 'tour') return tourSuivant();
});
// Double-toucher une carte du champ l'engage ou la dégage directement.
let dernierTap = { uid: null, t: 0 };
document.addEventListener('dblclick', e => {
  const carte = e.target.closest('[data-carte]');
  if (!carte || !partie || zoneDe(carte.dataset.carte) !== 'champ') return;
  e.preventDefault();
  fermer();
  memoriser();
  const c = partie.cartes[carte.dataset.carte];
  c.engage = !c.engage;
  fin();
});

// ---------- Démarrage ----------
(async () => {
  try {
    donnees = await (await fetch('donnees.json?v=gf1', { cache: 'no-cache' })).json();
    textesFr = await fetch('textes-fr.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({}));
    const [direct, fv] = await Promise.all([Direct.proxies(), Direct.fichiers().catch(() => null)]);
    if (direct && fv) Direct.appliquerDonnees(donnees, direct, fv.m);
  } catch {
    $('#app').innerHTML = '<p class="attente">Impossible de lire donnees.json. Ouvre la page par son adresse GitHub Pages.</p>';
    return;
  }
  const [h, c] = location.hash.slice(1).split('/');
  if (h && projet(h)) choix = { projet: h, cmd: +c || 0 };
  try {
    const sauvee = JSON.parse(localStorage.getItem(CLE_PARTIE) || 'null');
    if (sauvee && projet(sauvee.projet) && !h) {
      partie = sauvee;
      choix = { projet: partie.projet, cmd: partie.iCmd };
      const p = projet(partie.projet);
      const noms = Object.values(partie.cartes).filter(x => !x.jeton).map(x => x.nom);
      if (noms.some(n => !info(n))) { $('#app').innerHTML = '<p class="attente">Reprise de la partie…</p>'; await charger(noms); }
      rendre();
      toast(`Partie reprise : ${p.nom}, tour ${partie.tour}.`, [['Nouvelle partie', () => { partie = null; localStorage.removeItem(CLE_PARTIE); accueil(); }]]);
      return;
    }
  } catch { partie = null; }
  accueil();
})();
