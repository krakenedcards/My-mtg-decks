// Duels de proxies : deux proxies tirés au hasard, on garde le préféré, la tier list se construit.
// Les duels sont stockés dans ce navigateur (localStorage). Chaque duel retient l'empreinte des
// deux images : quand un proxy est régénéré, sa nouvelle version repart de zéro. Rien n'est effacé :
// l'ancienne version reste un joueur à part dans le calcul, ce qui garde la valeur des duels gagnés
// ou perdus contre elle par les autres proxies.
'use strict';

const CLE = 'duels-proxies-v1';
const AVIS = [
  ['bravo', 'Bravo', 'Le design me plaît, on tient quelque chose'],
  ['chemin', 'Chemin', 'Le design me plaît, on est sur la bonne voie'],
  ['mouais', 'Mouais', 'Pas horrible mais à revoir'],
  ['non', 'Non', "C'est clairement pas possible"],
];
const TIERS = [['S', .10], ['A', .30], ['B', .70], ['C', .90], ['D', 1]];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let proxies = [];       // depuis duels.json
let parId = new Map();
let duels = [];         // { a, ea, b, eb, r, t } ; r = 1 si a gagne, 0 si b gagne, 0.5 égalité
let avis = {};          // id → { c: catégorie, e: empreinte, t } ; ne compte que si e = empreinte actuelle
let vus = {};           // id → empreinte vue à la dernière visite, pour signaler les proxies régénérés
let scores = new Map(); // id → { note, n, v, d, e }
let enCours = null;     // [proxyGauche, proxyDroite]
let dernierePaire = '';

function lire() {
  try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; }
}
function enregistrer() {
  localStorage.setItem(CLE, JSON.stringify({ version: 1, duels, avis, vus }));
}

const noeud = (id, e) => `${id}#${e}`;
const actuel = p => noeud(p.id, p.empreinte);
// Catégorie du proxy, seulement si elle a été donnée à son image actuelle.
const avisDe = p => (avis[p.id]?.e === p.empreinte ? avis[p.id].c : undefined);

// Garde les duels et catégories bien formés, sans rien retirer d'autre : un proxy absent un
// moment de duels.json (envoi partiel, carte retirée puis remise) retrouve ses duels ensuite.
const duelValide = d => d && typeof d.a === 'string' && typeof d.b === 'string' && typeof d.ea === 'string' &&
  typeof d.eb === 'string' && [0, 0.5, 1].includes(d.r) && typeof d.t === 'number';
function avisValides(liste) {
  const garde = {};
  for (const [id, a] of Object.entries(liste || {})) if (a && typeof a.e === 'string' && AVIS.some(([c]) => c === a.c)) garde[id] = a;
  return garde;
}

function choixAvisHTML(p) {
  const actuel = avisDe(p);
  return AVIS.map(([c, nom, desc]) => `<button type="button" data-c="${c}" data-id="${esc(p.id)}" title="${esc(desc)}" aria-pressed="${actuel === c}">${nom}</button>`).join('');
}

function classer(id, c) {
  const p = parId.get(id);
  if (!p) return;
  if (avisDe(p) === c) delete avis[id];  // second clic : retire la catégorie
  else avis[id] = { c, e: p.empreinte, t: Date.now() };
  enregistrer();
  document.querySelectorAll(`.avis-choix button[data-id="${CSS.escape(id)}"]`).forEach(b => b.setAttribute('aria-pressed', avisDe(p) === b.dataset.c));
  afficherTiers();
}

// Modèle de Bradley-Terry (algorithme MM), avec un adversaire fictif de force 1 contre lequel
// chaque proxy a fait une victoire et une défaite : évite les notes infinies après 1 ou 2 duels.
// Chaque version d'image (id + empreinte) est un joueur : les anciennes versions et les proxies
// retirés restent dans le calcul sans être affichés.
function calculer() {
  const s = new Map();
  const joueur = k => {
    if (!s.has(k)) s.set(k, { force: 1, n: 0, v: 0, d: 0, e: 0, gains: 1, adv: new Map() });
    return s.get(k);
  };
  for (const p of proxies) joueur(actuel(p));
  for (const d of duels) {
    const ka = noeud(d.a, d.ea), kb = noeud(d.b, d.eb);
    if (ka === kb) continue;
    const A = joueur(ka), B = joueur(kb);
    A.n++; B.n++;
    A.gains += d.r; B.gains += 1 - d.r;
    if (d.r === 1) { A.v++; B.d++; } else if (d.r === 0) { B.v++; A.d++; } else { A.e++; B.e++; }
    A.adv.set(kb, (A.adv.get(kb) || 0) + 1);
    B.adv.set(ka, (B.adv.get(ka) || 0) + 1);
  }
  const actifs = [...s.values()].filter(x => x.n);
  for (let it = 0; it < 200; it++) {
    let ecart = 0;
    const nouv = actifs.map(x => {
      let den = 2 / (x.force + 1);
      for (const [id, k] of x.adv) den += k / (x.force + s.get(id).force);
      return x.gains / den;
    });
    actifs.forEach((x, i) => { ecart = Math.max(ecart, Math.abs(nouv[i] - x.force) / x.force); x.force = nouv[i]; });
    if (ecart < 1e-7) break;
  }
  scores = new Map();
  for (const p of proxies) {
    const x = s.get(actuel(p));
    scores.set(p.id, { note: x.n ? 1500 + 400 * Math.log10(x.force) : null, n: x.n, v: x.v, d: x.d, e: x.e });
  }
}

function filtre() {
  const portee = $('#portee').value;
  return proxies.filter(p => !portee || p.projet === portee);
}

function tirage(poids) {
  const total = poids.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < poids.length; i++) if ((r -= poids[i]) < 0) return i;
  return poids.length - 1;
}

// Premier proxy : plus il a peu de duels, plus il a de chances. Second : peu de duels et note proche.
function nouveauDuel() {
  const pool = filtre();
  if (pool.length < 2) { alerte('Il faut au moins deux proxies pour un duel.'); return; }
  const sc = p => scores.get(p.id);
  const i = tirage(pool.map(p => 1 / (1 + sc(p).n) ** 2));
  const a = pool[i];
  const autres = pool.filter(p => p !== a);
  const na = sc(a).note ?? 1500;
  let b = autres[tirage(autres.map(p => {
    const nb = sc(p).note ?? 1500;
    const deja = cle(a.id, p.id) === dernierePaire ? 0.01 : 1;
    return deja / (1 + sc(p).n) * Math.exp(-Math.abs(na - nb) / 200);
  }))];
  enCours = Math.random() < .5 ? [a, b] : [b, a];
  afficherDuel();
}

const cle = (x, y) => [x, y].sort().join('§');

function carteHTML(p) {
  const deux = p.images.length > 1;
  return `<div class="faces${deux ? ' deux' : ''}">${p.images.map((src, i) =>
    `<img src="${esc(src)}" alt="${esc(p.cartes[0])}${deux ? (i ? ' (verso)' : ' (recto)') : ''}" loading="eager">`).join('')}</div>
    <b>${esc(p.cartes.join(' / '))}</b><span>${esc(p.deck)}</span>`;
}

function afficherDuel() {
  const arene = $('#arene');
  arene.hidden = !enCours;
  if (!enCours) return;
  arene.querySelectorAll('.avis-choix').forEach((el, i) => { el.innerHTML = choixAvisHTML(enCours[i]); });
  arene.querySelectorAll('.combattant').forEach((el, i) => {
    el.classList.remove('gagne');
    el.innerHTML = carteHTML(enCours[i]);
    el.setAttribute('aria-label', `Choisir ${enCours[i].cartes.join(' / ')}`);
  });
}

function voter(r) { // r = 1 : gauche gagne ; 0 : droite ; 0.5 : égalité
  if (!enCours) return;
  const [a, b] = enCours;
  duels.push({ a: a.id, ea: a.empreinte, b: b.id, eb: b.empreinte, r, t: Date.now() });
  dernierePaire = cle(a.id, b.id);
  enregistrer();
  calculer();
  afficherTiers();
  const cotes = $('#arene').querySelectorAll('.combattant');
  if (r !== 0.5) cotes[r === 1 ? 0 : 1].classList.add('gagne');
  enCours = null;
  setTimeout(nouveauDuel, 260);
}

function annuler() {
  const d = duels.pop();
  if (!d) return;
  enregistrer();
  calculer();
  afficherTiers();
  const a = parId.get(d.a), b = parId.get(d.b);
  if (a && b && a.empreinte === d.ea && b.empreinte === d.eb) { enCours = [a, b]; afficherDuel(); }
}

function afficherTiers() {
  const pool = filtre();
  const classes = pool.filter(p => scores.get(p.id).n).sort((x, y) => scores.get(y.id).note - scores.get(x.id).note);
  const sans = pool.filter(p => !scores.get(p.id).n);
  const rangs = Object.fromEntries(TIERS.map(([t]) => [t, []]));
  classes.forEach((p, i) => {
    const f = (i + .5) / classes.length;
    rangs[TIERS.find(([, lim]) => f < lim)[0]].push(p);
  });
  const mini = p => {
    const s = scores.get(p.id);
    const titre = `${p.cartes.join(' / ')} — ${p.deck}` + (s.n ? ` — score ${Math.round(s.note)}, ${s.v} V / ${s.d} D${s.e ? ` / ${s.e} N` : ''}` : ' — aucun duel');
    const a = AVIS.find(([c]) => c === avisDe(p));
    return `<button type="button" class="mini" data-id="${esc(p.id)}" title="${esc(titre + (a ? ` — ${a[1]}` : ''))}"><img src="${esc(p.images[0])}" alt="${esc(p.cartes[0])}" loading="lazy">${a ? `<i class="pastille" data-c="${a[0]}"></i>` : ''}${s.n ? `<small>${Math.round(s.note)}</small>` : ''}</button>`;
  };
  const sansAvis = pool.filter(p => !avisDe(p));
  $('#avis').innerHTML = AVIS.map(([c, nom, desc]) => {
    const liste = pool.filter(p => avisDe(p) === c);
    return `<div class="rang" data-a="${c}"><b>${nom}<small>${esc(desc)}</small></b><div class="ligne">${liste.map(mini).join('') || '<span class="vide">—</span>'}</div></div>`;
  }).join('') + (sansAvis.length ? `<details class="attente-rang"><summary>Sans catégorie : ${sansAvis.length} proxie${sansAvis.length > 1 ? 's' : ''}</summary>
      <div class="rang" data-a="?"><b>À classer</b><div class="ligne">${sansAvis.map(mini).join('')}</div></div></details>` : '');
  $('#tiers').innerHTML = TIERS.map(([t]) => `<div class="rang" data-t="${t}"><b>${t}</b><div class="ligne">${
    rangs[t].map(mini).join('') || '<span class="vide">—</span>'}</div></div>`).join('') +
    (sans.length ? `<details class="attente-rang"${classes.length ? '' : ' open'}><summary>Sans duel pour l'instant : ${sans.length} proxie${sans.length > 1 ? 's' : ''}</summary>
      <div class="rang" data-t="?"><b>0 duel</b><div class="ligne">${sans.map(mini).join('')}</div></div></details>` : '');
  const dansPool = new Set(pool.map(actuel));
  const nb = duels.filter(d => dansPool.has(noeud(d.a, d.ea)) || dansPool.has(noeud(d.b, d.eb))).length;
  $('#annuler').disabled = !duels.length;
  $('#compteur').textContent = `${nb} duel${nb > 1 ? 's' : ''} · ${classes.length} / ${pool.length} proxies classés`;
}

function alerte(texte) {
  const el = $('#alerte');
  el.textContent = texte;
  el.hidden = !texte;
}

function ouvrirFiche(id) {
  const p = parId.get(id), s = scores.get(id);
  let face = 0;
  const montrer = () => { $('#fiche-img').src = p.images[face]; $('#fiche-lien').href = p.grandes[face]; };
  $('#fiche-nom').textContent = p.cartes.join(' / ');
  $('#fiche-deck').textContent = `${p.deck} · ${p.fichiers.join(' + ')}`;
  $('#fiche-stats').textContent = s.n
    ? `Score ${Math.round(s.note)} · ${s.n} duel${s.n > 1 ? 's' : ''} : ${s.v} victoire${s.v > 1 ? 's' : ''}, ${s.d} défaite${s.d > 1 ? 's' : ''}${s.e ? `, ${s.e} égalité${s.e > 1 ? 's' : ''}` : ''}`
    : 'Aucun duel pour l\'instant.';
  $('#fiche-img').alt = p.cartes[0];
  $('#fiche-avis').innerHTML = choixAvisHTML(p);
  const ret = $('#fiche-retourner');
  ret.hidden = p.images.length < 2;
  ret.onclick = () => { face = 1 - face; montrer(); };
  montrer();
  $('#fiche').showModal();
}

function exporter() {
  const blob = new Blob([JSON.stringify({ version: 1, exporte: new Date().toISOString(), duels, avis }, null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `duels-proxies-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function importer(fichier) {
  try {
    const data = JSON.parse(await fichier.text());
    const vus = new Set(duels.map(d => `${d.t}|${d.a}|${d.b}`));
    const nouveaux = (data.duels || []).filter(d => duelValide(d) && !vus.has(`${d.t}|${d.a}|${d.b}`));
    duels = [...duels, ...nouveaux].sort((x, y) => x.t - y.t);
    const anciens = nouveaux.filter(d => parId.get(d.a)?.empreinte !== d.ea || parId.get(d.b)?.empreinte !== d.eb).length;
    const recus = avisValides(data.avis);
    let nbAvis = 0;
    for (const [id, a] of Object.entries(recus)) if (!avis[id] || avis[id].t < a.t) { avis[id] = a; nbAvis++; }
    enregistrer();
    if (enCours) afficherDuel();
    calculer();
    afficherTiers();
    const n = nouveaux.length;
    alerte(`${n} duel${n > 1 ? 's' : ''} importé${n > 1 ? 's' : ''}` +
      (anciens ? `, dont ${anciens} avec une ancienne version d'un proxy (gardé${anciens > 1 ? 's' : ''} comme référence)` : '') +
      `, ${nbAvis} catégorie${nbAvis > 1 ? 's' : ''} mise${nbAvis > 1 ? 's' : ''} à jour.`);
  } catch {
    alerte('Fichier illisible : choisis un fichier exporté depuis cette page.');
  }
}

async function demarrer() {
  const rep = await fetch('duels.json', { cache: 'no-cache' });
  proxies = (await rep.json()).proxies;
  // Choix des proxies lu en direct sur GitHub : pris en compte sans attendre la republication.
  const [direct, fv] = await Promise.all([Direct.proxies(), Direct.fichiers().catch(() => null)]);
  if (direct && fv) proxies = Direct.catalogueDuels(direct, fv.m, new Map(fv.data.projets.map(p => [p.projet, p.deck]))) || proxies;
  parId = new Map(proxies.map(p => [p.id, p]));
  const stock = lire();
  duels = (stock.duels || []).filter(duelValide);
  avis = avisValides(stock.avis);
  vus = stock.vus && typeof stock.vus === 'object' ? stock.vus : {};
  // Proxies régénérés depuis la dernière visite qui avaient déjà des duels ou une catégorie.
  const anciennes = new Set(duels.flatMap(d => [noeud(d.a, d.ea), noeud(d.b, d.eb)]));
  for (const [id, a] of Object.entries(avis)) anciennes.add(noeud(id, a.e));
  const regeneres = proxies.filter(p => {
    const avant = vus[p.id] ?? [...anciennes].find(k => k.startsWith(p.id + '#'))?.slice(p.id.length + 1);
    return avant && avant !== p.empreinte && anciennes.has(noeud(p.id, avant));
  });
  for (const p of proxies) vus[p.id] = p.empreinte;
  enregistrer();
  if (regeneres.length) alerte(`Proxy régénéré, sa nouvelle version repart de zéro : ${regeneres.map(p => p.cartes.join(' / ')).join(', ')}. ` +
    'Les duels de l\'ancienne version restent comme référence pour classer ses adversaires.');
  const decks = [...new Map(proxies.map(p => [p.projet, p.deck])).entries()];
  $('#portee').insertAdjacentHTML('beforeend', decks.map(([id, nom]) =>
    `<option value="${esc(id)}">${esc(nom)} (${proxies.filter(p => p.projet === id).length})</option>`).join(''));
  $('#portee').options[0].textContent = `Tous les decks (${proxies.length})`;
  calculer();
  afficherTiers();
}

$('#tirer').addEventListener('click', nouveauDuel);
$('#portee').addEventListener('change', () => { afficherTiers(); if (enCours) nouveauDuel(); });
$('#arene').addEventListener('click', e => {
  const c = e.target.closest('.combattant');
  if (c) voter(c.dataset.cote === '0' ? 1 : 0);
});
$('#egalite').addEventListener('click', () => voter(0.5));
$('#passer').addEventListener('click', nouveauDuel);
$('#annuler').addEventListener('click', annuler);
$('#tiers').addEventListener('click', e => { const m = e.target.closest('.mini'); if (m) ouvrirFiche(m.dataset.id); });
$('#avis').addEventListener('click', e => { const m = e.target.closest('.mini'); if (m) ouvrirFiche(m.dataset.id); });
document.addEventListener('click', e => { const b = e.target.closest('.avis-choix button'); if (b) classer(b.dataset.id, b.dataset.c); });
$('#fiche-fermer').addEventListener('click', () => $('#fiche').close());
$('#fiche').addEventListener('click', e => { if (e.target.id === 'fiche') $('#fiche').close(); });
$('#exporter').addEventListener('click', exporter);
$('#importer').addEventListener('change', e => { if (e.target.files[0]) importer(e.target.files[0]); e.target.value = ''; });
$('#effacer').addEventListener('click', () => {
  const nb = Object.keys(avis).length;
  if ((!duels.length && !nb) || !confirm(`Effacer les ${duels.length} duels et les ${nb} catégories enregistrés dans ce navigateur ?`)) return;
  duels = []; avis = {}; if (enCours) afficherDuel(); enregistrer(); calculer(); afficherTiers(); alerte('');
});
document.addEventListener('keydown', e => {
  if (!enCours || $('#fiche').open || e.target.closest('input, select, textarea')) return;
  if (e.key === 'ArrowLeft') { e.preventDefault(); voter(1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); voter(0); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); voter(0.5); }
  else if (e.key === ' ') { e.preventDefault(); nouveauDuel(); }
});

demarrer().catch(() => alerte('Impossible de lire duels.json.'));
