{
'use strict';

const API = 'https://api.scryfall.com';
const CLE = 'mtg-visualiseur-cartes-v1';
const DUREE = 30 * 24 * 3600 * 1000;
const COULEURS = { W: 'Blanc', U: 'Bleu', B: 'Noir', R: 'Rouge', G: 'Vert', C: 'Incolore' };
const TYPES = [['Creature', 'Créatures'], ['Instant', 'Éphémères'], ['Sorcery', 'Rituels'], ['Artifact', 'Artefacts'],
  ['Enchantment', 'Enchantements'], ['Planeswalker', 'Planeswalkers'], ['Battle', 'Batailles'], ['Land', 'Terrains']];

const $ = s => document.querySelector(s);
const DEPOT = 'https://github.com/krakenedcards/My-mtg-decks';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const cle = n => n.toLowerCase().split(' // ')[0].trim();
const pause = ms => new Promise(r => setTimeout(r, ms));

let donnees, forge = null, cache = {};
const etat = { projet: null, version: null, comparer: null, recherche: '', onglet: 'cartes' };

try {
  const brut = JSON.parse(localStorage.getItem(CLE) || '{}');
  if (brut.t && Date.now() - brut.t < DUREE) cache = brut.cartes || {};
} catch (e) { /* stockage indisponible */ }
function sauver() {
  try { localStorage.setItem(CLE, JSON.stringify({ t: Date.now(), cartes: cache })); } catch (e) { /* plein ou refusé */ }
}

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

const imgs = (c, champ = 'normal') => c.image_uris ? [c.image_uris[champ]]
  : (c.card_faces || []).map(f => f.image_uris?.[champ]).filter(Boolean);

function resume(c) {
  const faces = c.card_faces || [c];
  return {
    en: c.name, oracle: c.oracle_id, cmc: c.cmc ?? 0,
    type: c.type_line || faces.map(f => f.type_line).join(' // '),
    cout: c.mana_cost ?? faces.map(f => f.mana_cost || '').join(''),
    ci: c.color_identity || [], img: imgs(c), art: imgs(c, 'art_crop')[0] || '',
    uri: c.scryfall_uri, fr: null, frType: null, imgFr: null, frCherche: false,
  };
}

function nomOracle(nom) { return nom?.startsWith('Panorama/') ? nom.split('/')[1] : nom; }
function trouver(nom) { return cache[cle(nomOracle(nom))]; }

async function charger(noms, progression) {
  const manquants = [...new Set(noms.filter(n => !trouver(n)))];
  for (let i = 0; i < manquants.length; i += 75) {
    progression?.(`Données Scryfall… ${i}/${manquants.length}`);
    const lot = manquants.slice(i, i + 75);
    const rep = await appel(`${API}/cards/collection`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifiers: lot.map(name => ({ name })) }),
    });
    for (const c of rep?.data || []) {
      const r = resume(c);
      cache[cle(c.name)] = r;
      for (const f of c.card_faces || []) cache[cle(f.name)] ??= r;
    }
    for (const n of rep?.not_found || []) cache[cle(n.name)] = { en: n.name, absente: true, img: [], ci: [], cmc: 0, type: '', frCherche: true };
  }
  // Impressions françaises, par lots de requêtes de recherche.
  const sansFr = [...new Set(noms.map(trouver).filter(c => c && !c.frCherche))];
  for (let i = 0; i < sansFr.length; i += 18) {
    progression?.(`Images françaises… ${i}/${sansFr.length}`);
    const lot = sansFr.slice(i, i + 18);
    const q = 'lang:fr (' + lot.map(c => `!"${cle(c.en).replace(/"/g, '')}"`).join(' or ') + ')';
    let url = `${API}/cards/search?unique=cards&order=released&dir=desc&q=${encodeURIComponent(q)}`;
    while (url) {
      let rep = null;
      try { rep = await appel(url); } catch (e) { /* lot ignoré : images anglaises */ }
      for (const fr of rep?.data || []) {
        const c = lot.find(x => x.oracle === fr.oracle_id);
        if (!c || c.imgFr) continue;
        const faces = fr.card_faces || [fr];
        c.fr = fr.printed_name || faces.map(f => f.printed_name).filter(Boolean).join(' // ') || null;
        c.frType = fr.printed_type_line || faces.map(f => f.printed_type_line).filter(Boolean).join(' // ') || null;
        c.imgFr = imgs(fr);
        c.uri = fr.scryfall_uri;
      }
      url = rep?.has_more ? rep.next_page : null;
    }
    lot.forEach(c => { c.frCherche = true; });
  }
  sauver();
}

// ---------- Markdown simple (texte échappé) ----------
function enLigne(t, dossier) {
  return esc(t)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, txt, url) => {
      const lien = /^https?:/.test(url) ? url : `${DEPOT}/blob/main/${dossier}/${url}`;
      return `<a href="${lien}" target="_blank" rel="noopener">${txt}</a>`;
    })
    .replace(/(^|[\s(])(https?:\/\/[^\s<);]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}
function markdown(md, chemin) {
  const dossier = chemin.split('/').slice(0, -1).join('/');
  const lignes = md.split('\n'), html = [];
  let liste = null, code = null, table = null;
  const fermer = () => {
    if (liste) { html.push(`<ul>${liste.join('')}</ul>`); liste = null; }
    if (table) { html.push(`<div class="scroll"><table>${table.join('')}</table></div>`); table = null; }
  };
  for (const l of lignes) {
    if (code) {
      if (l.startsWith('```')) { html.push(`<ul class="code">${code.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`); code = null; }
      else if (l.trim()) code.push(l);
      continue;
    }
    if (l.startsWith('```')) { fermer(); code = []; continue; }
    if (/^\|/.test(l)) {
      if (/^\|[\s:|-]+\|$/.test(l.trim())) continue;
      const cellules = l.trim().replace(/^\||\|$/g, '').split('|').map(c => enLigne(c.trim(), dossier));
      const tag = table ? 'td' : 'th';
      if (!table) { if (liste) fermer(); table = []; }
      table.push(`<tr>${cellules.map(c => `<${tag}>${c}</${tag}>`).join('')}</tr>`);
      continue;
    }
    if (/^\s*[-*] /.test(l)) { if (table) fermer(); (liste ||= []).push(`<li>${enLigne(l.replace(/^\s*[-*] /, ''), dossier)}</li>`); continue; }
    fermer();
    const h = l.match(/^(#{2,4}) (.*)/);
    if (h) html.push(`<h${h[1].length + 1}>${enLigne(h[2], dossier)}</h${h[1].length + 1}>`);
    else if (l.trim()) html.push(`<p>${enLigne(l, dossier)}</p>`);
  }
  fermer();
  return html.join('\n');
}

// ---------- Données de deck ----------
const projet = () => donnees.projets.find(p => p.id === etat.projet);
const version = (p, v) => p.versions.find(x => x.version === v);

function liste(v, config) {
  const cartes = v.sections.flatMap(s => s.cartes);
  const ajouts = (config?.ajouts || []).map(nom => ({ n: 1, nom }));
  return [...cartes, ...ajouts];
}
function compte(cartes) {
  const m = new Map();
  for (const c of cartes) m.set(c.nom, (m.get(c.nom) || 0) + c.n);
  return m;
}

const nomFr = n => trouver(n)?.fr || n;
function image(p, nom, face = 0, officielle = false) {
  const prox = p.proxies?.[nom];
  if (prox && !officielle) return prox[face] || prox[0];
  const c = trouver(nom);
  const l = (c?.imgFr?.length ? c.imgFr : c?.img) || [];
  return l[face] || l[0] || '';
}

// ---------- Rendu ----------
// Vignette d'un deck : ses commandants côte à côte (ou commandant + compagnon), proxy en priorité.
function vignette(p) {
  const noms = version(p, p.actif).configurations.map(c => c.nom);
  if (noms.length < 2 && p.compagnon) noms.push(p.compagnon);
  return `<span class="vignette">${noms.map(nom => {
    const prox = p.proxies?.[nom]?.[0];
    const src = prox || trouver(nom)?.art || '';
    return `<i class="${prox ? 'px' : ''}" title="${esc(nomFr(nom))}" style="background-image:url(${esc(JSON.stringify(src))})"></i>`;
  }).join('')}</span>`;
}

function bandeau() {
  $('#bandeau').innerHTML = donnees.projets.map(p => {
    return `<a href="#${esc(p.dossier)}" ${p.id === etat.projet ? 'aria-current="page"' : ''}>
      ${vignette(p)}${esc(p.nom)}</a>`;
  }).join('');
  $('#bandeau [aria-current]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
}

function accueil() {
  $('#vue').innerHTML = `<h1>Mes decks Commander</h1>
    <p class="intro">${donnees.projets.length} projets. Choisis un deck pour voir ses cartes, ses statistiques et l'évolution de ses versions.</p>
    <div class="accueil">${donnees.projets.map(p => {
      const cfg = version(p, p.actif).configurations;
      return `<a class="tuile" href="#${esc(p.dossier)}">${vignette(p)}
        <div><h2>${esc(p.nom)}</h2><p>${esc(cfg.map(c => nomFr(c.nom)).join(' · '))} · ${esc(p.actif)}</p></div></a>`;
    }).join('')}</div>`;
}

function forgeHtml(cle) {
  const f = forge?.resume?.[cle]?.forge, e = f?.actuel ?? f?.exploration;
  if (!e) return '';
  const ligne = (lib, r) => r?.parties ? `<div><b>${r.victoires}<small>/${r.parties}</small></b><span>${lib} (${Math.round(100 * r.victoires / r.parties)} %)</span></div>` : '';
  return `<p class="discret">Parties Forge (IA)${e.titre ? ` · ${esc(e.titre)}` : ''}, victoires sur parties retenues${e.ancienne ? `, jouées avec la ${esc(e.version)} : la liste a changé depuis` : ''}</p>
    <div class="chiffres">${ligne('en duel', e.duel)}${ligne('à quatre', e.quatre)}</div>`;
}

function simulation(p, v) {
  const sim = donnees.simulation;
  const cmds = v.configurations.map(c => c.nom).filter(n => sim?.configs[n]?.rang);
  if (!cmds.length) return '';
  const court = n => nomFr(n).split(/,| \/\/ /)[0];
  const duels = l => l.map(([n, x]) => `${esc(court(n))} <b>${Math.round(x)}</b>`).join(' · ');
  return `<div class="simulation">
    <h3>Simulation</h3>
    <p class="discret">${esc(sim.titre)}. Estimations d'un modèle heuristique non calibré, pas des parties jouées.</p>
    <div class="sim-grille">${cmds.map(n => { const c = sim.configs[n]; return `<div class="sim">
      <h4>${esc(court(n))}${p.compagnon && v.configurations.length === 1 ? ' + ' + esc(court(p.compagnon)) : ''}</h4>
      <div class="chiffres">
        <div><b>${c.rang}<small>/${sim.total}</small></b><span>rang à quatre joueurs</span></div>
        <div><b>${String(c.part).replace('.', ',')} %</b><span>part estimée à quatre</span></div>
        <div><b>${String(c.indiceDuel).replace('.', ',')} %</b><span>indice moyen en duel</span></div>
      </div>
      <p><span class="discret">Meilleurs duels</span><br>${duels(c.meilleurs)}</p>
      <p><span class="discret">Duels difficiles</span><br>${duels(c.pires)}</p>
      ${c.version !== v.version ? `<p class="discret">Calculé sur la ${esc(c.version)}.</p>` : ''}
      ${forgeHtml(c.cle)}
    </div>`; }).join('')}</div>
    <p><a href="simulations.html#modele">Voir la matrice complète</a> · <a href="simulations.html#forge">Voir les parties Forge</a></p>
  </div>`;
}

function stats(cartes) {
  const courbe = Array(8).fill(0), couleurs = {}, types = {};
  let somme = 0, sorts = 0, terrains = 0;
  for (const { nom, n } of cartes) {
    const c = trouver(nom);
    if (!c || c.absente) continue;
    const face = c.type.split(' // ')[0];
    if (/\bLand\b/.test(face)) terrains += n;
    else { courbe[Math.min(7, Math.floor(c.cmc))] += n; somme += c.cmc * n; sorts += n; }
    for (const [t] of TYPES) if (c.type.includes(t)) types[t] = (types[t] || 0) + n;
    for (const s of c.cout.match(/\{[^}]+\}/g) || []) {
      for (const k of 'WUBRGC') if (s.includes(k)) couleurs[k] = (couleurs[k] || 0) + n;
    }
  }
  return { courbe, couleurs, types, terrains, moyenne: sorts ? somme / sorts : 0 };
}

function barres(entrees) {
  const max = Math.max(1, ...entrees.map(e => e[2]));
  return entrees.map(([lib, coul, v]) => `<div><span>${esc(lib)}</span><i style="width:${(v / max) * 100}%;${coul ? `background:${coul}` : ''}"></i><b>${v}</b></div>`).join('');
}

function carteHtml(p, nom, n, nouveau, libelle = nomFr(nom)) {
  const src = image(p, nom);
  return `<button class="carte" type="button" data-nom="${esc(nom)}" title="${esc(libelle)}">
    <img loading="lazy" alt="${esc(libelle)}" ${src ? `src="${esc(src)}"` : ''} onload="this.dataset.ok=1">
    <span class="nom">${esc(libelle)}</span>
    ${n > 1 ? `<span class="marque-q">×${n}</span>` : ''}
    ${p.proxies?.[nom] ? '<span class="marque-p">Proxy</span>' : ''}
    ${nouveau ? '<span class="marque-n">Nouveau</span>' : ''}</button>`;
}

// ---------- Jetons ----------
// Un jeton est associé au deck dès qu'une carte de la liste peut le créer (visualiseur/jetons.py).
const CLE_JETON = id => `Jeton/${id}`;
const COUL_FR = { W: 'blanc', U: 'bleu', B: 'noir', R: 'rouge', G: 'vert' };
const defJeton = id => donnees.jetons?.[id] || { nom: id, nom_fr: id, type_fr: '', couleurs: [], pt: null, texte: '' };
function imageJeton(p, id) {
  const prox = p.proxies?.[CLE_JETON(id)];
  return prox ? prox[0] : cache[`jeton2:${id}`]?.img || '';
}
// Deux jetons de même nom, couleur et force/endurance (Rat, Rat qui ne peut pas bloquer) :
// on affiche ce qui les distingue sous la carte.
const capacites = d => (d.texte_fr ?? d.texte ?? '').replace(/\s*\(.*?\)/g, '').replace(/\n/g, ', ').trim();
function jetonHtml(p, j, jetons = []) {
  const d = defJeton(j.id), src = imageJeton(p, j.id), prox = p.proxies?.[CLE_JETON(j.id)];
  const memeAllure = jetons.some(x => x.id !== j.id && (y => y.nom_fr === d.nom_fr && y.pt === d.pt && y.couleurs.join() === d.couleurs.join())(defJeton(x.id)));
  const libelle = d.nom_fr + (d.pt ? ` ${d.pt}` : '') + (memeAllure ? ` · ${capacites(d) || 'sans capacité'}` : '');
  const texte = (d.texte_fr ?? d.texte ?? '').split('\n').filter(Boolean).slice(0, 3).map(esc).join('<br>');
  return `<button class="carte jeton" type="button" data-jeton="${esc(j.id)}" data-nom="${esc(d.nom_fr + ' ' + d.nom + ' ' + j.sources.join(' '))}" title="${esc(libelle)}">
    ${src ? `<img loading="lazy" alt="${esc(libelle)}" src="${esc(src)}" onload="this.dataset.ok=1">`
      : `<span class="jeton-texte"><b>${esc(d.nom_fr)}</b><small>${esc(d.type_fr)}</small><span>${texte}</span>${d.pt ? `<i>${esc(d.pt)}</i>` : ''}</span>`}
    <span class="nom">${esc(libelle)}</span>
    ${memeAllure ? `<span class="marque-c">${esc(capacites(d) || 'sans capacité')}</span>` : ''}
    ${prox ? '<span class="marque-p">Proxy</span>' : ''}</button>`;
}
// Marqueurs du joueur (énergie, expérience) : ceux que les cartes utilisent (jetons.py) et ceux qui ont un proxy.
// Clé de proxy = nom du marqueur, sans « Jeton/ ».
const MARQUEURS = { 'Emblème de Daretti': { sym: '◇', lib: 'Emblème de Daretti' }, 'Emblème de Chandra': { sym: '◇', lib: 'Emblème de Chandra' }, 'Énergie': { sym: '⚡', lib: 'Marqueur énergie' }, 'Expérience': { sym: '★', lib: 'Marqueur expérience' } };
function marqueursDe(p, v) {
  const l = (v.marqueurs || []).filter(m => MARQUEURS[m.id]);
  for (const id of Object.keys(MARQUEURS)) if (p.proxies?.[id] && !l.some(m => m.id === id)) l.push({ id, sources: [] });
  return l;
}
function marqueurHtml(p, m) {
  const d = MARQUEURS[m.id];
  if (p.proxies?.[m.id]) return carteHtml(p, m.id, 1, false, d.lib);
  return `<button class="carte jeton" type="button" data-marqueur="${esc(m.id)}" data-nom="${esc(d.lib + ' ' + m.id + ' ' + m.sources.join(' '))}" title="${esc(d.lib)}">
    <span class="jeton-texte"><b>${esc(d.lib)}</b><small>Proxy à illustrer</small><span style="font-size:42px">${d.sym}</span><span>Utilisé par ${esc(m.sources.map(nomFr).join(', '))}</span></span>
    <span class="nom">${esc(d.lib)}</span></button>`;
}

// Image officielle du jeton sur Scryfall (même type, couleur et force/endurance), en attendant le proxy.
async function chargerJetons(p, jetons) {
  const manquants = jetons.filter(j => !p.proxies?.[CLE_JETON(j.id)] && !(`jeton2:${j.id}` in cache));
  for (const j of manquants) {
    const d = defJeton(j.id);
    const mots = (d.type || '').split(/\s+/).filter(Boolean).map(t => `t:${t.toLowerCase()}`);
    const q = ['t:token', ...mots, `c=${d.couleurs.length ? d.couleurs.join('').toLowerCase() : 'c'}`];
    const m = /^(\d+)\/(\d+)$/.exec(d.pt || '');
    if (m) q.push(`pow=${m[1]}`, `tou=${m[2]}`);
    // Capacités : mots-clés et phrase du texte, pour ne pas montrer la même image pour deux jetons différents.
    const texte = (d.texte || '').replace(/\s*\(.*?\)/g, '').trim();
    if (!texte) q.push('is:vanilla');
    for (const ligne of texte.split('\n').filter(Boolean)) {
      const mots = ligne.split(',').map(x => x.trim().replace(/\.$/, ''));
      if (mots.every(x => /^[A-Za-z ]+$/.test(x) && x.split(' ').length <= 3)) mots.forEach(x => q.push(`keyword:"${x.toLowerCase()}"`));
      else q.push(`o:"${ligne.replace(/^This (creature|token) /, '').replace(/[."]/g, '').slice(0, 40).trim()}"`);
    }
    let rep = null;
    try { rep = await appel(`${API}/cards/search?order=released&dir=desc&q=${encodeURIComponent(q.join(' '))}`); } catch (e) { /* sans image */ }
    const c = rep?.data?.[0];
    cache[`jeton2:${j.id}`] = c ? { img: imgs(c)[0] || '', uri: c.scryfall_uri } : { img: '', uri: '' };
    const img = c && imgs(c)[0];
    const el = document.querySelector(`.carte[data-jeton="${CSS.escape(j.id)}"]`);
    if (el && img && !el.querySelector('img')) {
      el.querySelector('.jeton-texte')?.remove();
      el.insertAdjacentHTML('afterbegin', `<img loading="lazy" alt="" src="${esc(img)}" onload="this.dataset.ok=1">`);
    }
  }
  sauver();
}

function deck() {
  const p = projet();
  const v = version(p, etat.version) || version(p, p.actif);
  etat.version = v.version;
  const cfg = v.configurations[0];
  const cartes = liste(v, cfg);
  const s = stats([...cartes, { nom: cfg.nom, n: 1 }]);
  const total = cartes.reduce((a, c) => a + c.n, 0);
  const avecProxy = p.proxies ? [...cartes, { nom: cfg.nom, n: 1 }].filter(c => p.proxies[c.nom]).reduce((a, c) => a + c.n, 0) : 0;
  const jetons = v.jetons || [];
  const jetonsProxy = jetons.filter(j => p.proxies?.[CLE_JETON(j.id)]).length;
  const marqueurs = marqueursDe(p, v);
  const marqueursProxy = marqueurs.filter(m => p.proxies?.[m.id]).length;

  let diff = '<p class="discret">Cette version est la seule de ce deck.</p>';
  const autre = etat.comparer && version(p, etat.comparer);
  if (autre) {
    const a = compte(liste(autre, autre.configurations[0])), b = compte(liste(v, v.configurations[0]));
    const entre = [...b].filter(([k, n]) => n > (a.get(k) || 0)).map(([k, n]) => [k, n - (a.get(k) || 0)]);
    const sort = [...a].filter(([k, n]) => n > (b.get(k) || 0)).map(([k, n]) => [k, n - (b.get(k) || 0)]);
    const grille = l => l.length ? `<div class="grille">${l.map(([k, n]) => carteHtml(p, k, n, false)).join('')}</div>` : '<p class="discret">Aucune</p>';
    const somme = l => l.reduce((x, e) => x + e[1], 0);
    diff = `<section class="entre"><h2>Entrées <small>${somme(entre)}</small></h2>${grille(entre)}</section>
      <section class="sort"><h2>Sorties <small>${somme(sort)}</small></h2>${grille(sort)}</section>`;
  } else if (p.versions.length > 1) diff = '<p class="discret">Choisis une version à comparer.</p>';

  const etiquetteCmd = c => nomFr(c.nom).split(',')[0];
  // Carte propre à une configuration (Plaine ou Marais) : rangée avec les terrains de base.
  // Si toutes les configurations partagent le même proxy, une seule carte « Plaine / Marais ».
  const sections = v.sections.map(sec => ({ ...sec, cartes: [...sec.cartes] }));
  // Un exemplaire par panneau, sans modifier la liste ni les statistiques.
  for (const sec of sections) {
    sec.cartes = sec.cartes.flatMap(c => {
      if (c.n < 2 || !p.proxies?.['Panorama/' + c.nom + '/2']) return [c];
      return Array.from({ length: c.n }, (_, i) => {
        const cle = 'Panorama/' + c.nom + '/' + (i + 1);
        return { ...c, n: 1, nom: p.proxies[cle] ? cle : c.nom, libelle: nomFr(c.nom) + ' ' + (i + 1) };
      });
    });
  }
  etat.impression = { p, v, sections };
  const tousAjouts = v.configurations.flatMap(c => c.ajouts);
  if (tousAjouts.length) {
    const base = /^(Plains|Island|Swamp|Mountain|Forest|Wastes)$/;
    const cible = sections.find(sec => sec.cartes.some(c => base.test(c.nom))) || sections[0];
    const tous = v.configurations.flatMap(c => c.ajouts);
    const partage = tous.length > 1 && p.proxies && new Set(tous.map(n => p.proxies[n]?.[0])).size === 1 && p.proxies[tous[0]];
    if (partage) cible.cartes.push({ n: 1, nom: tous[0], libelle: tous.map(nomFr).join(' / '), partage: true });
    else tous.forEach(nom => cible.cartes.push({ n: 1, nom }));
  }
  $('#vue').innerHTML = `
  <div class="heros">
    <div>
      <h1>${esc(p.nom)}</h1>
      <div class="selecteurs">
        <label>Version
          <select id="version">${p.versions.map(x =>
            `<option value="${esc(x.version)}" ${x === v ? 'selected' : ''}>${esc(x.version)}${x.actif ? ' (active)' : x.proposition ? ' (proposition)' : ''}</option>`).join('')}</select></label>
      </div>
    </div>
  </div>
  <div class="onglets" role="tablist" aria-label="Affichage">
    <button type="button" role="tab" data-onglet="cartes" aria-selected="${etat.onglet === 'cartes'}">Cartes</button>
    <button type="button" role="tab" data-onglet="stats" aria-selected="${etat.onglet === 'stats'}">Statistiques</button>
    <button type="button" role="tab" data-onglet="comparaison" aria-selected="${etat.onglet === 'comparaison'}">Comparaison</button>
    <button type="button" role="tab" data-onglet="presentation" aria-selected="${etat.onglet === 'presentation'}">Présentation</button>
  </div>
  <div id="panneau-comparaison" role="tabpanel" ${etat.onglet === 'comparaison' ? '' : 'hidden'}>
    ${p.versions.length > 1 ? `<div class="selecteurs">
      <label>Version ${esc(v.version)} comparée à
        <select id="comparer"><option value="">aucune version</option>${p.versions.filter(x => x !== v).map(x =>
          `<option value="${esc(x.version)}" ${x === autre ? 'selected' : ''}>${esc(x.version)}</option>`).join('')}</select></label>
    </div>` : ''}
    ${diff}
  </div>
  <div id="panneau-presentation" role="tabpanel" class="texte" ${etat.onglet === 'presentation' ? '' : 'hidden'}>
    ${markdown(v.presentation || v.intro, v.chemin)}
    <p><a href="${DEPOT}/blob/main/${esc(v.chemin)}" target="_blank" rel="noopener">Ouvrir la liste ${esc(v.version)} sur GitHub</a></p>
  </div>
  <div id="panneau-stats" role="tabpanel" ${etat.onglet === 'stats' ? '' : 'hidden'}>
      <div class="chiffres">
      <div><b>${total + 1}</b><span>cartes avec le commandant</span></div>
      <div><b>${s.terrains}</b><span>terrains</span></div>
      <div><b>${s.moyenne.toFixed(2).replace('.', ',')}</b><span>coût moyen hors terrains</span></div>
      ${p.proxies ? `<div><b>${avecProxy}</b><span>cartes avec proxy français</span></div>` : ''}
      ${jetons.length ? `<div><b>${jetonsProxy}<small>/${jetons.length}</small></b><span>jetons avec proxy</span></div>` : ''}
      ${marqueurs.length ? `<div><b>${marqueursProxy}<small>/${marqueurs.length}</small></b><span>marqueurs avec proxy</span></div>` : ''}
    </div>
  <div class="stats">
    <div><h3>Courbe de mana</h3><div class="courbe">${s.courbe.map((n, i) => {
      const max = Math.max(1, ...s.courbe);
      return `<div><b>${n}</b><i style="height:${(n / max) * 100}%"></i><span>${i === 7 ? '7+' : i}</span></div>`;
    }).join('')}</div></div>
    <div><h3>Symboles de mana</h3><div class="barres">${barres(Object.entries(COULEURS).filter(([k]) => s.couleurs[k]).map(([k, l]) => [l, `var(--${k})`, s.couleurs[k]]))}</div></div>
    <div><h3>Types</h3><div class="barres">${barres(TYPES.filter(([t]) => s.types[t]).map(([t, l]) => [l, '', s.types[t]]))}</div></div>
  </div>
  ${simulation(p, v)}
  </div>
  <div id="panneau-cartes" role="tabpanel" ${etat.onglet === 'cartes' ? '' : 'hidden'}>
  <div class="outils">
    <input id="recherche" type="search" placeholder="Chercher une carte (français ou anglais)" value="${esc(etat.recherche)}" aria-label="Chercher une carte">
    ${p.impression ? '<button type="button" data-export="1">Export impression</button>' : ''}
    <a class="bouton-lien" href="goldfish.html#${esc(p.id)}">Tester (goldfish)</a>
    ${v.configurations.map((c, i) => `<button type="button" data-copier="${i}">Copier${v.configurations.length > 1 ? ' pour ' + esc(etiquetteCmd(c)) : ' la liste'}</button>`).join('')}
  </div>
  <section><h2>${v.configurations.length > 1 ? 'Commandants' : 'Commandant'}${p.compagnon ? ' et compagnon' : ''} <small>${v.configurations.length + (p.compagnon ? 1 : 0)}</small></h2>
    <div class="grille">${v.configurations.map(c => carteHtml(p, c.nom, 1, false)).join('')}${p.compagnon ? carteHtml(p, p.compagnon, 1, false) : ''}</div></section>
  ${sections.map(sec => `<section><h2>${esc(sec.titre)} <small>${sec.cartes.reduce((a, c) => a + c.n, 0)}</small></h2>
    <div class="grille">${sec.cartes.map(c => carteHtml(p, c.nom, c.n, false, c.libelle)).join('')}</div></section>`).join('')}
  ${jetons.length || marqueurs.length ? `<section class="jetons"><h2>Jetons et marqueurs <small>${jetons.length + marqueurs.length}</small></h2>
    <p class="discret">Jetons créés par au moins une carte de la liste${marqueurs.length ? ', et marqueurs du joueur (énergie, expérience) que le deck utilise' : ''}. ${jetonsProxy + marqueursProxy ? `${jetonsProxy + marqueursProxy} avec proxy.` : 'Aucun proxy pour l\'instant : image officielle ou description.'}
    <a href="${DEPOT}/blob/main/cartes/${esc(p.dossier)}/JETONS.md" target="_blank" rel="noopener">Fiche des jetons à illustrer</a></p>
    <div class="grille">${jetons.map(j => jetonHtml(p, j, jetons)).join('')}${p.proxies?.Copie ? carteHtml(p, 'Copie', 1, false, 'Marqueur de copie') : ''}${marqueurs.map(m => marqueurHtml(p, m)).join('')}</div>
    ${v.copies?.length ? `<p class="discret">Copies-jetons de cartes (proxy de la carte copiée) : ${esc(v.copies.map(nomFr).join(', '))}.</p>` : ''}</section>` : ''}
  </div>`;
  filtrer();
  if (jetons.length) chargerJetons(p, jetons).catch(() => {});
}

function filtrer() {
  const q = etat.recherche.trim().toLowerCase();
  for (const el of document.querySelectorAll('.grille .carte')) {
    const n = el.dataset.nom;
    el.classList.toggle('cachee', !!q && !n.toLowerCase().includes(q) && !nomFr(n).toLowerCase().includes(q));
  }
  for (const sec of document.querySelectorAll('section')) sec.hidden = !!q && !sec.querySelector('.carte:not(.cachee)');
}

// ---------- Fiche ----------
const fiche = { nom: '', face: 0, officielle: false };
function ouvrir(nom) {
  Object.assign(fiche, { nom, face: 0, officielle: false });
  majFiche();
  $('#fiche').showModal();
}
function majFiche() {
  const p = projet(), c = trouver(fiche.nom) || {};
  const prox = p?.proxies?.[fiche.nom];
  const faces = Math.max(prox && !fiche.officielle ? prox.length : 0, (c.imgFr?.length ? c.imgFr : c.img || []).length);
  $('#fiche-img').src = image(p || {}, fiche.nom, fiche.face, fiche.officielle);
  $('#fiche-img').alt = nomFr(fiche.nom);
  $('#fiche-nom').textContent = nomFr(fiche.nom);
  $('#fiche-en').textContent = c.fr ? nomOracle(fiche.nom) : '';
  $('#fiche-type').textContent = c.frType || c.type || '';
  $('#fiche-retourner').hidden = faces < 2;
  fiche.nombreFaces = faces;
  document.getElementById("fiche-retourner").textContent = fiche.nom === 'Swamp' && !fiche.officielle ? 'Illustration suivante' : 'Retourner';
  $('#fiche-source').hidden = !prox || ['Copie', 'Énergie', 'Expérience', 'Emblème de Chandra', 'Emblème de Daretti'].includes(fiche.nom);
  $('#fiche-lien').hidden = ['Copie', 'Énergie', 'Expérience', 'Emblème de Chandra', 'Emblème de Daretti'].includes(fiche.nom);
  $('#fiche-source').textContent = fiche.officielle ? 'Mon proxy' : 'Image officielle';
  $('#fiche-lien').href = c.uri || `https://scryfall.com/search?q=${encodeURIComponent('!"' + fiche.nom + '"')}`;
}
function ouvrirJeton(id) {
  const p = projet(), v = version(p, etat.version), d = defJeton(id);
  const j = (v.jetons || []).find(x => x.id === id) || { sources: [] };
  Object.assign(fiche, { nom: '', face: 0, officielle: false, nombreFaces: 1 });
  const src = imageJeton(p, id);
  $('#fiche-img').src = src;
  $('#fiche-img').alt = d.nom_fr;
  $('#fiche-img').hidden = !src;
  $('#fiche-nom').textContent = d.nom_fr + (d.pt ? ` ${d.pt}` : '');
  $('#fiche-en').textContent = `${d.type_fr} · ${d.couleurs.map(c => COUL_FR[c]).join(', ') || 'incolore'}${d.texte_fr ?? d.texte ? ' — ' + (d.texte_fr ?? d.texte).replace(/\n/g, ' · ') : ''}`;
  $('#fiche-type').textContent = `Créé par : ${j.sources.map(nomFr).join(', ')}`;
  $('#fiche-retourner').hidden = true;
  $('#fiche-source').hidden = true;
  const uri = cache[`jeton2:${id}`]?.uri;
  $('#fiche-lien').hidden = false;
  $('#fiche-lien').href = uri || `https://scryfall.com/search?q=${encodeURIComponent('t:token t:' + (d.type || '').split(' ').at(-1))}`;
  $('#fiche').showModal();
}
function ouvrirMarqueur(id) {
  const p = projet(), v = version(p, etat.version), m = marqueursDe(p, v).find(x => x.id === id) || { sources: [] };
  Object.assign(fiche, { nom: '', face: 0, officielle: false, nombreFaces: 1 });
  $('#fiche-img').src = '';
  $('#fiche-img').hidden = true;
  $('#fiche-nom').textContent = MARQUEURS[id].lib;
  $('#fiche-en').textContent = 'Pas encore de proxy : voir la fiche des jetons à illustrer du deck.';
  $('#fiche-type').textContent = m.sources.length ? `Utilisé par : ${m.sources.map(nomFr).join(', ')}` : '';
  $('#fiche-retourner').hidden = true;
  $('#fiche-source').hidden = true;
  $('#fiche-lien').hidden = true;
  $('#fiche').showModal();
}
$('#fiche').addEventListener('close', () => { $('#fiche-img').hidden = false; });
$('#fiche-retourner').addEventListener('click', () => { fiche.face = (fiche.face + 1) % fiche.nombreFaces; majFiche(); });
$('#fiche-source').addEventListener('click', () => { fiche.officielle = !fiche.officielle; fiche.face = 0; majFiche(); });
$('#fiche-fermer').addEventListener('click', () => $('#fiche').close());
$('#fiche').addEventListener('click', e => { if (e.target === $('#fiche')) $('#fiche').close(); });

// ---------- Export impression ----------
// L'aperçu se calcule à l'ouverture, dans la page ; le ZIP n'est assemblé que sur demande.
const exportEtat = { rendu: null, jeton: 0 };
function ouvrirExport() {
  const { p, v } = etat.impression;
  $('#export-titre').textContent = `Export impression · ${p.nom} ${v.version}`;
  $('#export').showModal();
  lancerApercu();
}
$('#export-fermer').addEventListener('click', () => $('#export').close());
$('#export').addEventListener('close', () => { exportEtat.jeton++; });
$('#export-format').addEventListener('change', lancerApercu);
$('#export-type').addEventListener('change', lancerApercu);
$('#export-securite').addEventListener('change', lancerApercu);
$('#export-jetons').addEventListener('change', lancerApercu);
let urlsApercu = [];
function viderApercu() {
  urlsApercu.forEach(u => URL.revokeObjectURL(u));
  urlsApercu = [];
  $('#export-apercu').replaceChildren();
  const lien = $('#export-lien');
  if (lien.href) URL.revokeObjectURL(lien.href);
  lien.removeAttribute('href');
  lien.hidden = true;
}
$('#export-reperes').addEventListener('change', e => $('#export-apercu').classList.toggle('sans-reperes', !e.target.checked));
$('#export-apercu').addEventListener('click', e => {
  const fig = e.target.closest('figure');
  if (!fig) return;
  const ouvert = fig.classList.toggle('agrandi');
  if (ouvert) fig.scrollIntoView({ block: 'nearest' });
});
function ajouterApercu({ blob, fichier, carte, n, face }) {
  const url = URL.createObjectURL(blob);
  urlsApercu.push(url);
  const fig = document.createElement('figure');
  if (face === 'verso') fig.className = 'verso';
  const cadre = document.createElement('button');
  cadre.type = 'button';
  cadre.className = 'planche';
  cadre.title = 'Agrandir ou réduire';
  const img = document.createElement('img');
  img.src = url;
  img.alt = carte;
  cadre.append(img);
  const legende = document.createElement('figcaption');
  legende.textContent = `${n} × ${carte}${face ? ` (${face})` : ''}`;
  legende.title = fichier;
  fig.append(cadre, legende);
  $('#export-apercu').append(fig);
}
async function lancerApercu() {
  const { p, v, sections } = etat.impression;
  const jeton = ++exportEtat.jeton;
  exportEtat.rendu = null;
  const cartes = [
    ...v.configurations.map(c => ({ nom: c.nom, n: 1 })),
    ...(p.compagnon ? [{ nom: p.compagnon, n: 1 }] : []),
    ...sections.flatMap(s => s.cartes),
  ].map(c => ({ ...c, libelle: c.libelle || nomFr(c.nom) }));
  // Jetons : un exemplaire de chaque jeton qui a un proxy (les autres ne sont pas listés comme manquants).
  if ($('#export-jetons').checked) {
    if (p.impression['Énergie']) cartes.push({ nom: 'Énergie', n: 1, libelle: 'Marqueur énergie' });
    if (p.impression['Expérience']) cartes.push({ nom: 'Expérience', n: 1, libelle: 'Marqueur expérience' });
    if (p.impression['Emblème de Chandra']) cartes.push({ nom: 'Emblème de Chandra', n: 1, libelle: 'Emblème de Chandra' });
    if (p.impression['Emblème de Daretti']) cartes.push({ nom: 'Emblème de Daretti', n: 1, libelle: 'Emblème de Daretti' });
    if (p.impression.Copie) cartes.push({ nom: 'Copie', n: 1, libelle: 'Marqueur de copie' });
    for (const j of v.jetons || []) {
      const d = defJeton(j.id);
      if (p.impression[CLE_JETON(j.id)]) cartes.push({ nom: CLE_JETON(j.id), n: 1, libelle: `Jeton ${d.nom_fr}${d.pt ? ' ' + d.pt : ''}` });
    }
  }
  const etatEl = $('#export-etat'), bouton = $('#export-lancer');
  bouton.disabled = true;
  viderApercu();
  etatEl.textContent = 'Rendu de l\'aperçu…';
  try {
    const r = await Impression.rendre({
      projet: p.dossier, version: v.version, cartes, impression: p.impression,
      format: $('#export-format').value, type: $('#export-type').value, securite: $('#export-securite').checked,
      progression: (n, total) => { if (jeton === exportEtat.jeton) etatEl.textContent = `Aperçu : ${n} / ${total} cartes`; },
      apercu: x => { if (jeton === exportEtat.jeton) ajouterApercu(x); },
      annule: () => jeton !== exportEtat.jeton,
    });
    if (!r || jeton !== exportEtat.jeton) return;
    exportEtat.rendu = r;
    etatEl.textContent = `${r.cartes} cartes différentes, ${r.exemplaires} exemplaires.` +
      (r.sansProxy.length ? ` ${r.sansProxy.length} cartes sans proxy.` : '') +
      (r.erreurs.length ? ` ${r.erreurs.length} erreurs de rendu.` : '');
    bouton.disabled = false;
  } catch (err) {
    if (jeton === exportEtat.jeton) etatEl.textContent = `Échec de l'aperçu : ${err.message}`;
  }
}
$('#export-lancer').addEventListener('click', async () => {
  const r = exportEtat.rendu, bouton = $('#export-lancer'), etatEl = $('#export-etat');
  if (!r) return;
  bouton.disabled = true;
  const texte = etatEl.textContent;
  etatEl.textContent = 'Assemblage du ZIP…';
  try {
    const z = await Impression.zipper(r);
    const lien = $('#export-lien');
    lien.href = URL.createObjectURL(z.blob);
    lien.download = z.nom;
    lien.textContent = `Enregistrer ${z.nom} (${(z.blob.size / 1048576).toFixed(0)} Mo)`;
    lien.hidden = false;
    lien.click();
    etatEl.textContent = texte;
  } catch (err) {
    etatEl.textContent = `Échec du ZIP : ${err.message}`;
  }
  bouton.disabled = false;
});

// ---------- Événements ----------
$('#vue').addEventListener('click', async e => {
  const t = e.target.closest('[data-marqueur],[data-jeton],[data-nom],[data-onglet],[data-copier],[data-export]');
  if (!t) return;
  if (t.dataset.marqueur) return ouvrirMarqueur(t.dataset.marqueur);
  if (t.dataset.jeton) ouvrirJeton(t.dataset.jeton);
  else if (t.dataset.export) ouvrirExport();
  else if (t.dataset.copier) {
    const p = projet(), v = version(p, etat.version), cfg = v.configurations[+t.dataset.copier] || v.configurations[0];
    const libelle = t.textContent;
    const texte = [`1 ${cfg.nom}`, ...[...compte(liste(v, cfg))].map(([k, n]) => `${n} ${k}`)].join('\n');
    try { await navigator.clipboard.writeText(texte); t.textContent = 'Liste copiée'; } catch (err) { t.textContent = 'Copie refusée'; }
    setTimeout(() => { t.textContent = libelle; }, 2000);
  } else if (t.dataset.onglet) {
    etat.onglet = t.dataset.onglet;
    for (const b of document.querySelectorAll('[data-onglet]')) b.setAttribute('aria-selected', b === t);
    $('#panneau-cartes').hidden = etat.onglet !== 'cartes';
    $('#panneau-stats').hidden = etat.onglet !== 'stats';
    $('#panneau-presentation').hidden = etat.onglet !== 'presentation';
    $('#panneau-comparaison').hidden = etat.onglet !== 'comparaison';
  } else if (t.dataset.nom) ouvrir(t.dataset.nom);
});
$('#vue').addEventListener('change', async e => {
  if (e.target.id === 'comparer') { etat.comparer = e.target.value; await afficher(); }
  if (e.target.id === 'version') { etat.version = e.target.value; etat.comparer = null; await afficher(); }
});
$('#vue').addEventListener('input', e => {
  if (e.target.id === 'recherche') { etat.recherche = e.target.value; filtrer(); }
});

async function afficher() {
  const id = decodeURIComponent(location.hash.slice(1));
  const p = donnees.projets.find(x => x.dossier === id || x.id === id);
  if (p?.id !== etat.projet) Object.assign(etat, { projet: p?.id || null, version: p?.actif || null, comparer: null, recherche: '' });
  bandeau();
  if (!p) { accueil(); return; }
  const v = version(p, etat.version) || version(p, p.actif);
  if (etat.comparer === null) etat.comparer = p.versions[p.versions.indexOf(v) - 1]?.version || '';
  const noms = [...liste(v).map(c => c.nom), ...v.configurations.flatMap(c => [c.nom, ...c.ajouts]), p.compagnon].filter(Boolean);
  if (etat.comparer) noms.push(...liste(version(p, etat.comparer)).map(c => c.nom));
  const manque = noms.some(n => !trouver(n) || !trouver(n).frCherche);
  if (manque) {
    deck();
    const info = document.createElement('p');
    info.className = 'attente';
    document.querySelector('.heros > div:last-child')?.prepend(info);
    try { await charger(noms, m => { info.textContent = m; }); }
    catch (err) { info.textContent = `Scryfall injoignable (${err.message}) : affichage sans images.`; return; }
  }
  if (etat.projet === p.id) deck();
}

(async () => {
  try {
    donnees = await (await fetch('donnees.json?v=titres4', { cache: 'no-cache' })).json();
    forge = await fetch('simulations.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null);
    // Choix des proxies lu en direct sur GitHub : pris en compte sans attendre la republication.
    const [direct, fv] = await Promise.all([Direct.proxies(), Direct.fichiers().catch(() => null)]);
    if (direct && fv) Direct.appliquerDonnees(donnees, direct, fv.m);
  } catch (e) {
    $('#vue').innerHTML = '<p class="attente">Impossible de lire donnees.json. Ouvre la page par son adresse GitHub Pages, ou lance un petit serveur local (python3 -m http.server) depuis la racine du dépôt.</p>';
    return;
  }
  window.addEventListener('hashchange', afficher);
  const commandants = donnees.projets.flatMap(p => p.versions.at(-1).configurations.concat(version(p, p.actif).configurations).map(c => c.nom).concat(p.compagnon || []));
  await afficher();
  try { await charger(commandants); bandeau(); if (!etat.projet) accueil(); } catch (e) { /* hors ligne */ }
})();
}
