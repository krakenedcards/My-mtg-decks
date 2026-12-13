'use strict';
// Page Simulations : lit simulations.json (généré par simulations.py) et dessine
// les résultats Forge, le modèle heuristique et leur comparaison, sans bibliothèque.

const DEPOT = 'https://github.com/krakenedcards/My-mtg-decks/blob/main/';
const etat = { onglet: 'tiers', source: 'forge', campagne: 'exploration', format: 2, matrice: 'duel', tri: { forge: 'taux', modele: 'part4' } };
let D = null, DECKS = null;

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const pc = (x, d = 0) => x == null || Number.isNaN(x) ? '—' : (x * 100).toFixed(d).replace('.', ',') + ' %';
const num = (x, d = 1) => x == null ? '—' : Number(x).toFixed(d).replace('.', ',');
const sombre = () => matchMedia('(prefers-color-scheme: dark)').matches;

// Intervalle de Wilson à 95 % pour k victoires sur n parties.
function wilson(k, n) {
  if (!n) return [0, 1];
  const z = 1.96, p = k / n, d = 1 + z * z / n;
  const c = (p + z * z / (2 * n)) / d, m = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
  return [Math.max(0, c - m), Math.min(1, c + m)];
}

// Couleur divergente : bleu au-dessus de la valeur attendue, rouge en dessous, gris au centre.
function hex(h) { return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); }
function melange(a, b, t) { const A = hex(a), B = hex(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',') + ')'; }
function divergent(v, centre, ecart) {
  const s = sombre(), neutre = s ? '#383838' : '#efefef';
  const t = Math.max(-1, Math.min(1, (v - centre) / ecart));
  return t >= 0 ? melange(neutre, s ? '#338ced' : '#1b64be', t) : melange(neutre, s ? '#eb6263' : '#c62d2e', -t);
}
// Les notes vont surtout de 2,5 à 4,5 : l'échelle part de 2 pour les distinguer.
function sequentiel(v, max) {
  const s = sombre();
  return melange(s ? '#1f2a36' : '#eef5fd', s ? '#6aabf1' : '#1757ac', Math.max(0, Math.min(1, v / max)));
}
function encre(fond) {
  const [r, g, b] = fond.match(/\d+/g).map(Number);
  return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#1d1a16' : '#f6f2ea';
}

// ---------- Bulle d'information ----------
const bulle = () => $('#bulle');
document.addEventListener('pointerover', e => {
  const cible = e.target.closest('[data-bulle]');
  if (!cible) return;
  bulle().innerHTML = cible.dataset.bulle;
  bulle().hidden = false;
});
document.addEventListener('pointermove', e => {
  if (bulle().hidden) return;
  const b = bulle(), x = e.clientX + 14, y = e.clientY + 14;
  b.style.left = Math.min(x, innerWidth - b.offsetWidth - 8) + 'px';
  b.style.top = (y + b.offsetHeight > innerHeight ? e.clientY - b.offsetHeight - 10 : y) + 'px';
});
document.addEventListener('pointerout', e => { if (e.target.closest('[data-bulle]')) bulle().hidden = true; });

// ---------- Données Forge ----------
function configs() { return D.configurations; }
function nomDe(cle) { const c = configs().find(c => c.cle === cle); return c ? c.nom : cle; }
function campagne() { return D.forge.find(c => c.id === etat.campagne) || D.forge[0]; }

// Version jouée par Forge comparée à la liste actuelle (même empreinte Git = même liste).
function versionJouee(camp, cle) {
  const c = configs().find(x => x.cle === cle);
  const jouee = camp.configurations[cle]?.version;
  const sha = camp.sources[cle];
  return { jouee, actuelle: c.version, ancienne: sha ? sha !== c.blob : jouee && jouee !== c.version };
}

function statsForge(camp, format) {
  const parties = camp.parties.filter(p => p.joueurs.length === format);
  const retenues = parties.filter(p => p.statut === 'win' || p.statut === 'draw');
  const par = {}, paire = {};
  for (const c of configs()) par[c.cle] = { cle: c.cle, n: 0, v: 0, tours: [] };
  for (const p of retenues) {
    for (const j of p.joueurs) {
      if (!par[j]) continue;
      par[j].n++;
      if (p.gagnant === j) par[j].v++;
      if (p.tours) par[j].tours.push(p.tours);
      for (const o of p.joueurs) if (o !== j) {
        const k = j + '|' + o;
        (paire[k] ||= { n: 0, v: 0, parties: [] });
        paire[k].n++; if (p.gagnant === j) paire[k].v++;
        paire[k].parties.push(p);
      }
    }
  }
  return { parties, retenues, par, paire };
}

// ---------- Rendu commun ----------
function bascule(nom, valeurs, actuelle) {
  return `<span class="bascule" role="group">${valeurs.map(([v, l]) =>
    `<button type="button" data-${nom}="${v}" aria-pressed="${String(v) === String(actuelle)}">${l}</button>`).join('')}</span>`;
}

function tuile(valeur, legende, jauge) {
  return `<div class="tuile"><b>${valeur}</b><span>${legende}</span>${jauge != null ? `<div class="jauge"><i style="width:${Math.min(100, jauge * 100)}%"></i></div>` : ''}</div>`;
}

// Carte de chaleur carrée : valeur(i, j) -> { v, texte, bulle, clic }.
function chaleur(cles, valeur, centre, ecart) {
  const tete = cles.map(k => `<th scope="col" title="${esc(nomDe(k))}">${esc(nomDe(k))}</th>`).join('');
  const lignes = cles.map(i => `<tr><th scope="row">${esc(nomDe(i))}</th>${cles.map(j => {
    const c = valeur(i, j);
    if (!c || c.v == null) return `<td class="vide"${c?.bulle ? ` data-bulle="${esc(c.bulle)}"` : ''}>${c?.texte ?? ''}</td>`;
    const fond = divergent(c.v, centre, ecart);
    return `<td style="background:${fond};color:${encre(fond)}" data-bulle="${esc(c.bulle)}"${c.clic ? ` class="clic" data-paire="${c.clic}"` : ''}>${c.texte}</td>`;
  }).join('')}</tr>`).join('');
  return `<div class="defile"><table class="chaleur"><thead><tr><th></th>${tete}</tr></thead><tbody>${lignes}</tbody></table></div>`;
}

function legendeDivergente(gauche, milieu, droite) {
  const s = sombre();
  const g = `linear-gradient(90deg, ${s ? '#eb6263' : '#c62d2e'}, ${s ? '#383838' : '#efefef'}, ${s ? '#338ced' : '#1b64be'})`;
  return `<div class="legende"><span>${gauche}</span><span class="degrade" style="background:${g}"></span><span>${droite}</span><span>· gris = ${milieu}</span></div>`;
}

// Mini-graphique d'intervalle : point = taux, trait = intervalle 95 %, pointillé = valeur attendue.
function intervalle(k, n, attendu, l = 250) {
  if (!n) return '';
  const [a, b] = wilson(k, n), x = v => 8 + v * (l - 16), p = k / n;
  return `<svg width="${l}" height="24" viewBox="0 0 ${l} 24" aria-hidden="true">
    <line class="grille" x1="${x(0)}" x2="${x(1)}" y1="12" y2="12"/>
    <line class="ref" x1="${x(attendu)}" x2="${x(attendu)}" y1="3" y2="21"/>
    <line x1="${x(a)}" x2="${x(b)}" y1="12" y2="12" stroke="var(--sim-bleu)" stroke-width="3" stroke-linecap="round" opacity=".45"/>
    <circle cx="${x(p)}" cy="12" r="5" fill="var(--sim-bleu)" stroke="var(--pan)" stroke-width="2"/></svg>`;
}

function enteteTri(page, cle, libelle, classe = '') {
  const actif = etat.tri[page] === cle;
  return `<th class="${classe}" aria-sort="${actif ? 'descending' : 'none'}"><button type="button" data-tri="${page}:${cle}">${libelle}${actif ? ' ▾' : ''}</button></th>`;
}

// ---------- Onglet Parties Forge ----------
function vueForge() {
  const camp = campagne(), f = etat.format, attendu = 1 / f;
  const S = statsForge(camp, f);
  const toutes = camp.parties, ok = toutes.filter(p => p.statut === 'win' || p.statut === 'draw');
  const exclues = toutes.length - ok.length;
  const tours = S.retenues.map(p => p.tours).filter(Boolean).sort((a, b) => a - b);
  const mediane = tours.length ? tours[Math.floor(tours.length / 2)] : null;
  const avecPremier = S.retenues.filter(p => p.premier);
  const premierGagne = avecPremier.filter(p => p.premier === p.gagnant).length;
  const anciennes = configs().filter(c => camp.configurations[c.cle] && versionJouee(camp, c.cle).ancienne);

  const lignes = configs().map(c => ({ ...S.par[c.cle], nom: c.nom, ver: versionJouee(camp, c.cle) }))
    .filter(l => l.n && (!camp.cibles || camp.cibles.includes(l.cle)));
  const tri = etat.tri.forge;
  lignes.sort((a, b) => tri === 'nom' ? a.cle.localeCompare(b.cle) : tri === 'n' ? b.n - a.n
    : tri === 'tours' ? med(b.tours) - med(a.tours) : (b.v / b.n) - (a.v / a.n) || b.n - a.n);
  const cles = configs().map(c => c.cle).filter(k => S.par[k].n);

  return `<div class="panneau">
  <div class="controles">
    <label>Campagne <select id="campagne">${D.forge.map(c => `<option value="${c.id}" ${c.id === camp.id ? 'selected' : ''}>${esc(c.titre)}</option>`).join('')}</select></label>
    ${bascule('format', [[2, 'Duel'], [4, 'À quatre']], f)}
  </div>
  ${anciennes.length ? `<p class="avertissement">Forge a joué une version plus ancienne que la liste actuelle pour ${anciennes.map(c => `<b>${esc(c.nom)}</b> (${esc(versionJouee(camp, c.cle).jouee)} → ${esc(c.version)})`).join(', ')}. Ces résultats ne mesurent pas les derniers changements.</p>` : ''}
  <div class="tuiles">
    ${tuile(ok.length.toLocaleString('fr-FR'), camp.prevues ? `parties retenues · ${toutes.length.toLocaleString('fr-FR')} jouées sur ${camp.prevues.toLocaleString('fr-FR')} prévues` : `parties retenues sur ${toutes.length} jouées`, camp.prevues ? toutes.length / camp.prevues : null)}
    ${tuile(exclues.toLocaleString('fr-FR'), 'parties exclues (délai dépassé, erreur du moteur)')}
    ${tuile(S.retenues.length.toLocaleString('fr-FR'), f === 2 ? 'duels retenus' : 'parties à quatre retenues')}
    ${tuile(mediane ? mediane + ' tours' : '—', 'durée médiane d’une partie')}
    ${tuile(avecPremier.length ? pc(premierGagne / avecPremier.length) : '—', `victoires du premier joueur (${pc(attendu)} si aucun avantage)`)}
  </div>
  ${!S.retenues.length ? '<p>Aucune partie dans ce format pour cette campagne.</p>' : `
  <section class="bloc">
    <h2>Classement par taux de victoire</h2>
    ${camp.cibles ? `<p class="discret">Cette série ne mesure que les configurations modifiées (${camp.cibles.map(k => esc(nomDe(k))).join(', ')}), chacune contre toutes les autres. Les adversaires n’apparaissent donc que dans la matrice.</p>` : ''}
    <p class="discret">Le point donne le taux de victoire, le trait l’intervalle de confiance à 95 % : plus il est long, moins il y a de parties. Le pointillé marque ${pc(attendu)}, le taux d’un deck moyen ${f === 2 ? 'en duel' : 'à quatre'}. Deux decks dont les traits se chevauchent ne sont pas vraiment départagés.</p>
    <div class="defile"><table class="sim">
      <thead><tr>${enteteTri('forge', 'nom', 'Configuration')}<th>Version jouée</th>${enteteTri('forge', 'n', 'Victoires', 'n')}${enteteTri('forge', 'taux', 'Taux', 'n')}<th>Intervalle 95 % (0 à 100 %)</th>${enteteTri('forge', 'tours', 'Tours (médiane)', 'n')}</tr></thead>
      <tbody>${lignes.map(l => {
        const [a, b] = wilson(l.v, l.n);
        return `<tr data-bulle="${esc(`<b>${esc(l.nom)}</b>${l.v} victoires sur ${l.n} parties<br>Intervalle 95 % : ${pc(a)} à ${pc(b)}`)}">
        <td>${esc(l.nom)} <span class="cle">${l.cle}</span></td>
        <td class="${l.ver.ancienne ? 'ancienne' : ''}">${esc(l.ver.jouee || '?')}${l.ver.ancienne ? ` (actuelle ${esc(l.ver.actuelle)})` : ''}</td>
        <td class="n">${l.v} / ${l.n}</td><td class="n">${pc(l.v / l.n)}</td>
        <td class="graph">${intervalle(l.v, l.n, attendu)}</td><td class="n">${l.tours.length ? med(l.tours) : '—'}</td></tr>`;
      }).join('')}</tbody></table></div>
  </section>
  <section class="bloc">
    <h2>${f === 2 ? 'Face-à-face' : 'Victoires selon les adversaires présents'}</h2>
    <p class="discret">${f === 2
      ? 'Chaque case donne les victoires du deck en ligne contre le deck en colonne. Bleu : la ligne gagne plus souvent ; rouge : elle perd plus souvent.'
      : 'Chaque case donne les victoires du deck en ligne dans les parties où le deck en colonne était à la table. 25 % correspond à un deck moyen.'}
      Les cases avec peu de parties sont peu fiables. Cliquer sur une case pour voir les parties et leurs journaux.</p>
    ${chaleur(cles, (i, j) => {
      if (i === j || i.slice(0, 2) === j.slice(0, 2)) return { v: null, texte: '—', bulle: 'Même projet : jamais opposés' };
      const c = S.paire[i + '|' + j];
      if (!c) return { v: null, texte: '·', bulle: `${esc(nomDe(i))} contre ${esc(nomDe(j))} : pas encore de partie` };
      return { v: c.v / c.n, texte: `${c.v}/${c.n}`, clic: i + '|' + j,
        bulle: `<b>${esc(nomDe(i))} ${f === 2 ? 'contre' : 'avec'} ${esc(nomDe(j))}</b>${c.v} victoires sur ${c.n} parties (${pc(c.v / c.n)})` };
    }, attendu, f === 2 ? 0.5 : 0.35)}
    ${legendeDivergente('perd plus souvent', pc(attendu), 'gagne plus souvent')}
  </section>
  <section class="bloc">
    <h2>Durée des parties</h2>
    <p class="discret">Nombre de parties retenues selon le tour où elles se terminent.</p>
    ${histogramme(tours)}
  </section>`}
  </div>`;
}

function med(t) { if (!t.length) return 0; const s = [...t].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; }

function histogramme(tours) {
  if (!tours.length) return '<p>Pas de données.</p>';
  const min = tours[0], max = tours[tours.length - 1], compte = {};
  for (const t of tours) compte[t] = (compte[t] || 0) + 1;
  const haut = Math.max(...Object.values(compte));
  const W = 760, H = 220, g = 36, b = 28, n = max - min + 1, larg = (W - g - 8) / n;
  const y = v => H - b - v / haut * (H - b - 12);
  const pas = Math.max(1, Math.ceil(haut / 5));
  let svg = '';
  for (let v = 0; v <= haut; v += pas) svg += `<line class="grille" x1="${g}" x2="${W - 8}" y1="${y(v)}" y2="${y(v)}"/><text x="${g - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
  for (let t = min; t <= max; t++) {
    const v = compte[t] || 0, x = g + (t - min) * larg;
    if (v) svg += `<path d="M${x + 1},${y(0)} V${y(v) + 4} q0,-4 4,-4 H${x + larg - 5} q4,0 4,4 V${y(0)} Z" fill="var(--sim-bleu)"/>`;
    svg += `<rect class="cible" x="${x}" y="0" width="${larg}" height="${H - b}" data-bulle="<b>Tour ${t}</b>${v} partie${v > 1 ? 's' : ''}"/>`;
    if ((t - min) % Math.ceil(n / 15) === 0) svg += `<text x="${x + larg / 2}" y="${H - 8}" text-anchor="middle">${t}</text>`;
  }
  return `<div class="defile"><svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px" role="img" aria-label="Histogramme des durées de partie, de ${min} à ${max} tours">${svg}</svg></div>`;
}

function montrerPaire(cle) {
  const [i, j] = cle.split('|'), camp = campagne();
  const S = statsForge(camp, etat.format), c = S.paire[cle];
  const dossier = `simulation/forge/${camp.id}/logs/`;
  $('#detail-corps').innerHTML = `<h2>${esc(nomDe(i))} ${etat.format === 2 ? 'contre' : 'avec'} ${esc(nomDe(j))}</h2>
    <p>${c.v} victoires sur ${c.n} parties.</p>
    <ul>${c.parties.map(p => `<li>${p.joueurs.map(k => k === p.gagnant ? `<b>${esc(nomDe(k))}</b>` : esc(nomDe(k))).join(' · ')}
      — ${p.statut === 'draw' ? 'nulle' : 'gagnant : ' + esc(nomDe(p.gagnant))}, ${p.tours ?? '?'} tours${p.premier ? ', commence : ' + esc(nomDe(p.premier)) : ''}
      · <a href="${DEPOT}${dossier}${p.lot}.json" target="_blank" rel="noopener">résumé</a>
      · <a href="https://github.com/krakenedcards/My-mtg-decks/raw/main/${dossier}${p.lot}.log.gz">journal</a></li>`).join('')}</ul>`;
  $('#detail').showModal();
}

// ---------- Onglet Modèle heuristique ----------
function vueModele() {
  const H = D.heuristique, crit = ['Vitesse', 'Régularité', 'Moteur', 'Interaction', 'Résilience', 'Finition'];
  const lignes = [...H.configurations];
  const tri = etat.tri.modele;
  lignes.sort((a, b) => tri === 'nom' ? a.cle.localeCompare(b.cle) : tri.startsWith('c')
    ? b.notes[+tri.slice(1)] - a.notes[+tri.slice(1)] : (b[tri] ?? 0) - (a[tri] ?? 0));
  const maxPart = Math.max(...lignes.map(l => l.part4 || 0));
  const cles = configs().map(c => c.cle);
  const idx = Object.fromEntries(cles.map((k, i) => [k, i]));
  const multi = etat.matrice === 'multi';
  return `<div class="panneau">
  <p class="avertissement">Ce modèle ne joue aucune partie : il combine des notes données à la main à chaque deck (0 à 5) et des affinités entre stratégies. Les pourcentages sont des estimations comparatives, pas des taux de victoire mesurés. Modèle ${esc(H.modele)}, mis à jour le ${new Date(H.date).toLocaleDateString('fr-FR')}. <a href="${DEPOT}simulation/README.md" target="_blank" rel="noopener">Méthode</a>.</p>
  <section class="bloc">
    <h2>Classement et notes</h2>
    <p class="discret">Score sur 5 = moyenne pondérée des six notes (${H.poids.map(p => Math.round(p * 100) + ' %').join(' / ')}). « À quatre » = part estimée des victoires sur toutes les tables possibles ; « Duel » = indice moyen contre les autres decks (50 = équilibre). Cliquer sur un titre pour trier.</p>
    <div class="defile"><table class="sim">
      <thead><tr>${enteteTri('modele', 'nom', 'Configuration')}<th>Version</th>${enteteTri('modele', 'score', 'Score /5', 'n')}${enteteTri('modele', 'part4', 'À quatre', 'n')}<th></th>${enteteTri('modele', 'duel', 'Duel', 'n')}
      ${crit.map((c, i) => enteteTri('modele', 'c' + i, c, 'n')).join('')}</tr></thead>
      <tbody>${lignes.map(l => `<tr>
        <td data-bulle="${esc(`<b>${esc(l.nom)}</b>${esc(l.note)}`)}">${esc(l.nom)} <span class="cle">${l.cle}</span></td>
        <td>${esc(l.version)}</td><td class="n">${num(l.score, 2)}</td><td class="n">${num(l.part4)} %</td>
        <td class="graph" style="width:140px"><svg width="130" height="14" aria-hidden="true"><rect x="0" y="2" height="10" rx="3" width="${(l.part4 || 0) / maxPart * 128}" fill="var(--sim-bleu)"/></svg></td>
        <td class="n">${num(l.duel)}</td>
        ${l.notes.map((v, i) => { const f = sequentiel(v - 2, 3); return `<td class="n" style="background:${f};color:${encre(f)}" data-bulle="<b>${esc(l.nom)} · ${crit[i]}</b>${num(v)} sur 5">${num(v)}</td>`; }).join('')}
      </tr>`).join('')}</tbody></table></div>
  </section>
  <section class="bloc">
    <h2>Matrice ${multi ? 'multijoueur' : 'duel'}</h2>
    <div class="controles">${bascule('matrice', [['duel', 'Duel'], ['multi', 'À quatre']], etat.matrice)}</div>
    <p class="discret">${multi ? 'Part estimée des victoires du deck en ligne aux tables où le deck en colonne est présent.' : 'Indice du deck en ligne contre le deck en colonne : 50 = équilibre, les cases opposées totalisent 100.'}</p>
    ${chaleur(cles, (i, j) => {
      if (i === j || (multi && i.slice(0, 2) === j.slice(0, 2))) return { v: null, texte: '—' };
      const v = (multi ? H.multi : H.duel)[idx[i]][idx[j]];
      if (v == null) return { v: null, texte: '—' };
      return { v, texte: Math.round(v), bulle: `<b>${esc(nomDe(i))} ${multi ? 'avec' : 'contre'} ${esc(nomDe(j))}</b>${num(v)} %` };
    }, multi ? 25 : 50, multi ? 10 : 25)}
    ${legendeDivergente('défavorable', multi ? '25 %' : '50', 'favorable')}
  </section>
  </div>`;
}

// ---------- Onglet Comparaison ----------
function vueComparaison() {
  const camp = campagne(), f = etat.format, S = statsForge(camp, f), H = D.heuristique;
  const points = H.configurations.map(h => {
    const s = S.par[h.cle];
    if (camp.cibles && !camp.cibles.includes(h.cle)) return null;
    return s && s.n ? { cle: h.cle, nom: h.nom, x: (f === 2 ? h.duel : h.part4) / 100, y: s.v / s.n, n: s.n, v: s.v, ver: versionJouee(camp, h.cle) } : null;
  }).filter(Boolean);
  const ecarts = points.map(p => ({ ...p, e: p.y - p.x, ic: wilson(p.v, p.n) })).sort((a, b) => b.e - a.e);
  return `<div class="panneau">
  <div class="controles">
    <label>Campagne Forge <select id="campagne">${D.forge.map(c => `<option value="${c.id}" ${c.id === camp.id ? 'selected' : ''}>${esc(c.titre)}</option>`).join('')}</select></label>
    ${bascule('format', [[2, 'Duel'], [4, 'À quatre']], f)}
  </div>
  <p class="discret" style="max-width:80ch">Chaque point est un deck : à gauche ou à droite selon ce que prévoit le modèle heuristique (${f === 2 ? 'indice duel moyen' : 'part estimée à quatre'}), en bas ou en haut selon son taux de victoire réel dans Forge. Au-dessus de la diagonale, le deck fait mieux que prévu ; en dessous, moins bien. Les cercles vides signalent une liste qui a changé depuis les parties Forge.</p>
  ${points.length ? `<div class="deux">
    <section class="bloc">${nuage(points, f)}</section>
    <section class="bloc"><h2>Écart Forge − modèle</h2>
    <div class="defile"><table class="sim"><thead><tr><th>Configuration</th><th class="n">Modèle</th><th class="n">Forge</th><th class="n">Écart</th><th class="n">Parties</th></tr></thead>
    <tbody>${ecarts.map(p => {
      const sur = p.ic[0] > p.x || p.ic[1] < p.x;
      return `<tr><td>${esc(p.nom)}${p.ver.ancienne ? ' <span class="ancienne" title="Liste modifiée depuis les parties Forge">*</span>' : ''}</td>
      <td class="n">${pc(p.x)}</td><td class="n">${pc(p.y)}</td>
      <td class="n" data-bulle="${esc(sur ? 'L’intervalle de confiance Forge exclut la prévision du modèle : écart net.' : 'L’écart reste dans la marge d’incertitude de Forge.')}">${p.e >= 0 ? '+' : '−'}${pc(Math.abs(p.e))}${sur ? ' ●' : ''}</td><td class="n">${p.n}</td></tr>`;
    }).join('')}</tbody></table></div>
    <p class="discret">● : écart net (la prévision sort de l’intervalle à 95 % des parties Forge). * : liste modifiée depuis les parties.</p></section>
  </div>` : '<p>Aucune partie Forge dans ce format.</p>'}
  </div>`;
}

function nuage(points, f) {
  const W = 560, Hh = 460, g = 52, b = 44, m = 16;
  const vals = points.flatMap(p => [p.x, p.y]);
  const lo = Math.max(0, Math.floor((Math.min(...vals) - 0.05) * 10) / 10), hi = Math.min(1, Math.ceil((Math.max(...vals) + 0.05) * 10) / 10);
  const X = v => g + (v - lo) / (hi - lo) * (W - g - m), Y = v => Hh - b - (v - lo) / (hi - lo) * (Hh - b - m);
  let svg = '';
  for (let v = lo; v <= hi + 1e-9; v += 0.1) {
    svg += `<line class="grille" x1="${X(v)}" x2="${X(v)}" y1="${m}" y2="${Hh - b}"/><line class="grille" x1="${g}" x2="${W - m}" y1="${Y(v)}" y2="${Y(v)}"/>`;
    svg += `<text x="${X(v)}" y="${Hh - b + 16}" text-anchor="middle">${Math.round(v * 100)} %</text><text x="${g - 6}" y="${Y(v) + 4}" text-anchor="end">${Math.round(v * 100)} %</text>`;
  }
  svg += `<line class="ref" x1="${X(lo)}" y1="${Y(lo)}" x2="${X(hi)}" y2="${Y(hi)}"/>`;
  svg += `<text x="${(g + W - m) / 2}" y="${Hh - 6}" text-anchor="middle">Modèle heuristique (${f === 2 ? 'indice duel' : 'part à quatre'})</text>`;
  svg += `<text transform="translate(14 ${(m + Hh - b) / 2}) rotate(-90)" text-anchor="middle">Taux de victoire Forge</text>`;
  // Étiquettes directes pour les écarts les plus marqués seulement.
  const marques = new Set([...points].sort((a, b) => Math.abs(b.y - b.x) - Math.abs(a.y - a.x)).slice(0, 6).map(p => p.cle));
  for (const p of points) {
    const cx = X(p.x), cy = Y(p.y), [a, c] = wilson(p.v, p.n);
    const info = `<b>${esc(p.nom)}</b>Modèle : ${pc(p.x)}<br>Forge : ${pc(p.y)} (${p.v}/${p.n}, IC 95 % ${pc(a)} à ${pc(c)})${p.ver.ancienne ? `<br>Forge a joué la ${esc(p.ver.jouee)}, liste actuelle ${esc(p.ver.actuelle)}` : ''}`;
    svg += `<circle cx="${cx}" cy="${cy}" r="5" fill="${p.ver.ancienne ? 'var(--pan)' : 'var(--sim-bleu)'}" stroke="${p.ver.ancienne ? 'var(--sim-bleu)' : 'var(--pan)'}" stroke-width="2"/>`;
    if (marques.has(p.cle)) svg += `<text class="etiquette" x="${cx + 8}" y="${cy + 4}">${esc(p.nom)}</text>`;
    svg += `<circle class="cible" cx="${cx}" cy="${cy}" r="12" data-bulle="${esc(info)}"/>`;
  }
  return `<svg viewBox="0 0 ${W} ${Hh}" width="100%" style="max-width:${W}px" role="img" aria-label="Nuage de points modèle contre Forge">${svg}</svg>`;
}


// ---------- Onglet Tier list ----------
const TIERS = [['S', 1.3, 'domine'], ['A', 1.1, 'au-dessus de la moyenne'], ['B', 0.9, 'dans la moyenne'], ['C', 0.7, 'en dessous'], ['D', -Infinity, 'en difficulté']];

// Série la plus récente qui a joué la liste actuelle de la configuration.
function serieActuelle(cle) {
  return D.forge.find(c => c.configurations[cle] && !versionJouee(c, cle).ancienne && (!c.cibles || c.cibles.includes(cle))
    && c.parties.some(p => p.joueurs.includes(cle)));
}

// Indice de performance Forge : victoires réelles / victoires attendues d'un deck moyen
// (1 sur 2 en duel, 1 sur 4 à quatre), toutes parties retenues de la série actuelle.
function indicesForge() {
  return configs().map(c => {
    const camp = serieActuelle(c.cle);
    if (!camp) return { cle: c.cle, nom: c.nom, indice: null };
    let v = 0, att = 0, n2 = 0, v2 = 0, n4 = 0, v4 = 0;
    for (const p of camp.parties) {
      if (!p.joueurs.includes(c.cle) || !['win', 'draw'].includes(p.statut)) continue;
      const g = p.gagnant === c.cle;
      if (p.joueurs.length === 2) { n2++; v2 += g; } else { n4++; v4 += g; }
    }
    v = v2 + v4; att = n2 / 2 + n4 / 4;
    return { cle: c.cle, nom: c.nom, indice: att ? v / att : null, n2, v2, n4, v4, camp };
  });
}

function indicesModele() {
  const H = D.heuristique.configurations, moy = H.reduce((s, h) => s + h.part4, 0) / H.length;
  return H.map(h => ({ cle: h.cle, nom: h.nom, indice: h.part4 / moy, part4: h.part4, duel: h.duel, score: h.score }));
}

function commandant(cle) {
  for (const c of D.forge) if (c.configurations[cle]?.commandant) return c.configurations[cle].commandant;
  return null;
}

function image(cle) {
  const nom = commandant(cle);
  if (!nom) return '';
  const projet = DECKS?.projets.find(p => p.id === cle.slice(0, 2));
  const prox = projet?.proxies?.[nom]?.[0];
  return prox || 'https://api.scryfall.com/cards/named?format=image&version=art_crop&exact=' + encodeURIComponent(nom.split(' // ')[0]);
}

function vueTiers() {
  const forge = etat.source === 'forge', liste = (forge ? indicesForge() : indicesModele()).filter(x => x.indice != null);
  liste.sort((a, b) => b.indice - a.indice);
  const tierDe = i => TIERS.find(t => i >= t[1]);
  const fond = k => sequentiel(4 - TIERS.findIndex(t => t[0] === k) + 0.6, 4.6);
  const dossier = cle => DECKS?.projets.find(p => p.id === cle.slice(0, 2))?.dossier;
  return `<div class="panneau">
  <div class="controles">${bascule('source', [['forge', 'Parties Forge'], ['modele', 'Modèle heuristique']], etat.source)}</div>
  <p class="discret" style="max-width:85ch">${forge
    ? 'Classement d’après les parties jouées par les IA de Forge sur la liste actuelle de chaque deck (série la plus récente : Nourriture pour le projet 14, Actualisation v2 pour les decks modifiés, Exploration v1 pour les autres). L’indice compare les victoires obtenues à celles d’un deck moyen : 1,00 = moyenne, 1,30 = 30 % de victoires en plus. Duels et parties à quatre comptent ensemble, une victoire à quatre valant deux victoires de duel.'
    : 'Classement d’après le modèle heuristique (notes données à la main) : part estimée des victoires à quatre, rapportée à la moyenne de toutes les configurations. Aucune partie jouée.'}
    Seuils : S ≥ 1,30 · A ≥ 1,10 · B ≥ 0,90 · C ≥ 0,70 · D en dessous. Survoler un deck pour le détail.</p>
  <div class="tiers">${TIERS.map(([k, , lib]) => {
    const membres = liste.filter(x => tierDe(x.indice)[0] === k), f = fond(k);
    return `<div class="tier"><div class="tier-lettre" style="background:${f};color:${encre(f)}"><b>${k}</b><span>${lib}</span></div>
      <div class="tier-decks">${membres.map(x => {
        const info = forge
          ? `<b>${esc(x.nom)}</b>Indice ${num(x.indice, 2)}<br>Duel : ${x.v2}/${x.n2}${x.n2 ? ' (' + pc(x.v2 / x.n2) + ')' : ''}<br>À quatre : ${x.v4}/${x.n4}${x.n4 ? ' (' + pc(x.v4 / x.n4) + ')' : ''}<br>Série : ${esc(x.camp.titre)}, ${esc(versionJouee(x.camp, x.cle).jouee)}`
          : `<b>${esc(x.nom)}</b>Indice ${num(x.indice, 2)}<br>Part à quatre : ${num(x.part4)} %<br>Indice duel : ${num(x.duel)}<br>Score : ${num(x.score, 2)}/5`;
        const d = dossier(x.cle);
        return `<a class="tier-deck" ${d ? `href="./#${esc(d)}"` : ''} data-bulle="${esc(info)}">
          <span class="tier-art" style="background-image:url(${esc(JSON.stringify(image(x.cle)))})"></span>
          <span class="tier-nom">${esc(x.nom)}</span><span class="tier-val">${num(x.indice, 2)}</span></a>`;
      }).join('') || '<span class="discret">—</span>'}</div></div>`;
  }).join('')}</div>
  ${forge ? '<p class="discret">Environ 50 à 100 parties par deck : un écart de 0,15 à 0,20 entre deux decks voisins reste dans la marge d’incertitude, surtout près d’un seuil. Les IA de Forge ne jouent pas comme des humains (politique, alliances, combos).</p>' : ''}
  </div>`;
}

// ---------- Navigation ----------
function rendre() {
  document.querySelectorAll('[role=tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.onglet === etat.onglet)));
  $('#vue').innerHTML = etat.onglet === 'tiers' ? vueTiers() : etat.onglet === 'modele' ? vueModele() : etat.onglet === 'comparaison' ? vueComparaison() : vueForge();
  bulle().hidden = true;
}

document.addEventListener('click', e => {
  const t = e.target.closest('button, td.clic');
  if (!t) return;
  if (t.dataset.onglet) { etat.onglet = t.dataset.onglet; history.replaceState(null, '', '#' + etat.onglet); rendre(); }
  else if (t.dataset.format) { etat.format = +t.dataset.format; rendre(); }
  else if (t.dataset.source) { etat.source = t.dataset.source; rendre(); }
  else if (t.dataset.matrice) { etat.matrice = t.dataset.matrice; rendre(); }
  else if (t.dataset.tri) { const [p, c] = t.dataset.tri.split(':'); etat.tri[p] = c; rendre(); }
  else if (t.dataset.paire) montrerPaire(t.dataset.paire);
  else if (t.id === 'detail-fermer') $('#detail').close();
});
document.addEventListener('change', e => { if (e.target.id === 'campagne') { etat.campagne = e.target.value; rendre(); } });
addEventListener('hashchange', () => {
  const h = location.hash.slice(1);
  if (['tiers', 'forge', 'modele', 'comparaison'].includes(h) && h !== etat.onglet) { etat.onglet = h; if (D) rendre(); }
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => D && rendre());

(async () => {
  const h = location.hash.slice(1);
  if (['tiers', 'forge', 'modele', 'comparaison'].includes(h)) etat.onglet = h;
  try {
    const r = await fetch('simulations.json', { cache: 'no-cache' });
    D = await r.json();
    DECKS = await fetch('donnees.json').then(x => x.json()).catch(() => null);
    rendre();
  } catch (err) {
    $('#vue').innerHTML = `<p>Impossible de charger simulations.json (${esc(err.message)}).</p>`;
  }
})();
