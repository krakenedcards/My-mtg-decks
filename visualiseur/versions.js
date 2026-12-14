// Versions des proxies : toutes les versions d'aperçu d'une même carte côte à côte, avec une note
// (Bravo / Chemin / Mouais / Non) et un commentaire pour chacune. Notes gardées dans ce navigateur
// (localStorage), avec l'empreinte de l'image : une image retouchée depuis sa note est signalée.
'use strict';

const CLE = 'versions-proxies-v1';
const AVIS = [
  ['bravo', 'Bravo', 'Le design me plaît, on tient quelque chose'],
  ['chemin', 'Chemin', 'Le design me plaît, on est sur la bonne voie'],
  ['mouais', 'Mouais', 'Pas horrible mais à revoir'],
  ['non', 'Non', "C'est clairement pas possible"],
];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let projets = [];      // depuis versions.json
let notes = {};        // "projet|fichier" → { c, txt, e, t }
let fiche = null;      // { carte, i }

const cleV = (carte, v) => `${carte.cle.split('|')[0]}|${v.fichier}`;
const noteDe = (carte, v) => notes[cleV(carte, v)];
const valide = (carte, v) => noteDe(carte, v)?.e === v.empreinte;
const titre = carte => carte.cartes.length ? carte.cartes.join(' / ') : carte.souche;

function lire() {
  try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; }
}
function enregistrer() {
  localStorage.setItem(CLE, JSON.stringify({ version: 1, notes }));
}
function alerte(texte) {
  $('#alerte').textContent = texte;
  $('#alerte').hidden = !texte;
}

function noter(carte, v, c) {
  const k = cleV(carte, v), n = notes[k];
  const garde = n?.e === v.empreinte ? n : {};
  if (garde.c === c) delete garde.c;  // second clic : retire la note
  else garde.c = c;
  notes[k] = { ...garde, e: v.empreinte, t: Date.now() };
  if (!notes[k].c && !notes[k].txt) delete notes[k];
  enregistrer();
}

function commenter(carte, v, txt) {
  const k = cleV(carte, v), n = notes[k];
  const garde = n?.e === v.empreinte ? n : {};
  notes[k] = { ...garde, txt: txt.trim() ? txt : undefined, e: v.empreinte, t: Date.now() };
  if (!notes[k].c && !notes[k].txt) delete notes[k];
  enregistrer();
}

function boutonsHTML(carte, v) {
  const n = valide(carte, v) ? noteDe(carte, v)?.c : undefined;
  return AVIS.map(([c, nom, desc], i) => `<button type="button" data-c="${c}" title="${esc(desc)} (touche ${i + 1} dans l'agrandissement)" aria-pressed="${n === c}">${nom}</button>`).join('');
}

function perimeHTML(carte, v) {
  const n = noteDe(carte, v);
  if (!n || n.e === v.empreinte) return '';
  const nom = AVIS.find(([c]) => c === n.c)?.[1];
  return `<p class="perime" title="${esc(n.txt || '')}">Image retouchée depuis ta note${nom ? ` (${nom})` : ''}</p>`;
}

function filtre() {
  const portee = $('#portee').value, montrer = $('#montrer').value;
  return projets.filter(p => !portee || p.projet === portee).flatMap(p => p.cartes.map(c => ({ ...c, deck: p.deck })))
    .filter(c => montrer === 'toutes' || (montrer === 'plusieurs' ? c.versions.length > 1 : c.versions.some(v => !valide(c, v) || !noteDe(c, v).c)));
}

let affichees = [];
function afficher() {
  affichees = filtre();
  $('#liste').innerHTML = affichees.map((carte, ic) => `<article class="carte-versions" data-ic="${ic}">
    <h3>${esc(titre(carte))}</h3>
    <p class="sous-titre">${esc(carte.deck)} · ${carte.versions.length} version${carte.versions.length > 1 ? 's' : ''}${carte.cartes.length ? '' : ' · plus utilisée par aucune carte'}</p>
    <div class="rangee">${carte.versions.map((v, iv) => {
      const n = valide(carte, v) ? noteDe(carte, v) : null;
      return `<div class="version${v.actuelle ? ' actuelle' : ''}" data-iv="${iv}">
        <button type="button" class="vignette" aria-label="Agrandir ${esc(v.fichier)}"><img src="${esc(v.image)}" alt="${esc(v.fichier)}" loading="lazy"></button>
        <span class="etiquette">${v.v ? `v${String(v.v).padStart(2, '0')}` : esc(v.fichier)}${v.actuelle ? ' · <em>actuelle</em>' : ''}</span>
        <div class="avis-choix">${boutonsHTML(carte, v)}</div>
        ${perimeHTML(carte, v)}
        <textarea rows="2" placeholder="Commentaire">${esc(n?.txt || '')}</textarea>
      </div>`;
    }).join('')}</div></article>`).join('') || '<p class="discret">Aucune carte à afficher avec ce filtre.</p>';
  compter();
}

function compter() {
  const cartes = projets.filter(p => !$('#portee').value || p.projet === $('#portee').value).flatMap(p => p.cartes);
  const versions = cartes.flatMap(c => c.versions.map(v => [c, v]));
  const notees = versions.filter(([c, v]) => valide(c, v) && noteDe(c, v).c).length;
  $('#compteur').textContent = `${notees} / ${versions.length} versions notées · ${affichees.length} carte${affichees.length > 1 ? 's' : ''} affichée${affichees.length > 1 ? 's' : ''}`;
}

function rafraichirVersion(ic, iv) {
  const el = $(`.carte-versions[data-ic="${ic}"] .version[data-iv="${iv}"]`);
  if (!el) return;
  const carte = affichees[ic], v = carte.versions[iv];
  el.querySelector('.avis-choix').innerHTML = boutonsHTML(carte, v);
  el.querySelector('.perime')?.remove();
  const n = valide(carte, v) ? noteDe(carte, v) : null;
  if (document.activeElement !== el.querySelector('textarea')) el.querySelector('textarea').value = n?.txt || '';
  compter();
}

function ouvrirFiche(ic, iv) {
  fiche = { ic, iv };
  montrerFiche();
  if (!$('#fiche').open) $('#fiche').showModal();
}

function montrerFiche() {
  const { ic, iv } = fiche, carte = affichees[ic], v = carte.versions[iv];
  $('#fiche-img').src = v.grande;
  $('#fiche-img').alt = v.fichier;
  $('#fiche-lien').href = v.grande;
  $('#fiche-nom').textContent = titre(carte);
  $('#fiche-info').textContent = `${carte.deck} · ${v.fichier}${v.actuelle ? ' · version actuelle' : ''} · ${iv + 1} / ${carte.versions.length}`;
  $('#fiche-avis').innerHTML = boutonsHTML(carte, v);
  $('#fiche-txt').value = valide(carte, v) ? noteDe(carte, v)?.txt || '' : '';
  $('#fiche-prec').disabled = iv === 0;
  $('#fiche-suiv').disabled = iv === carte.versions.length - 1;
}

function exporter() {
  const blob = new Blob([JSON.stringify({ version: 1, exporte: new Date().toISOString(), notes }, null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `versions-proxies-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function importer(fichier) {
  try {
    const data = JSON.parse(await fichier.text());
    let nb = 0;
    for (const [k, n] of Object.entries(data.notes || {})) {
      if (!n || typeof n.e !== 'string' || (n.c && !AVIS.some(([c]) => c === n.c))) continue;
      if (!notes[k] || (notes[k].t || 0) < (n.t || 0)) { notes[k] = n; nb++; }
    }
    enregistrer();
    afficher();
    alerte(`${nb} note${nb > 1 ? 's' : ''} importée${nb > 1 ? 's' : ''} ou mise${nb > 1 ? 's' : ''} à jour.`);
  } catch {
    alerte('Fichier illisible : choisis un fichier exporté depuis cette page.');
  }
}

async function demarrer() {
  const rep = await fetch('versions.json', { cache: 'no-cache' });
  projets = (await rep.json()).projets;
  notes = lire().notes || {};
  $('#portee').insertAdjacentHTML('beforeend', projets.map(p =>
    `<option value="${esc(p.projet)}">${esc(p.deck)} (${p.cartes.filter(c => c.versions.length > 1).length} / ${p.cartes.length})</option>`).join(''));
  afficher();
}

$('#portee').addEventListener('change', afficher);
$('#montrer').addEventListener('change', afficher);
$('#liste').addEventListener('click', e => {
  const el = e.target.closest('.version');
  if (!el) return;
  const ic = +el.closest('.carte-versions').dataset.ic, iv = +el.dataset.iv;
  const b = e.target.closest('.avis-choix button');
  if (b) { noter(affichees[ic], affichees[ic].versions[iv], b.dataset.c); rafraichirVersion(ic, iv); }
  else if (e.target.closest('.vignette')) ouvrirFiche(ic, iv);
});
$('#liste').addEventListener('input', e => {
  const el = e.target.closest('.version');
  if (!el || e.target.tagName !== 'TEXTAREA') return;
  const ic = +el.closest('.carte-versions').dataset.ic, iv = +el.dataset.iv;
  commenter(affichees[ic], affichees[ic].versions[iv], e.target.value);
  rafraichirVersion(ic, iv);
});
$('#fiche-avis').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const { ic, iv } = fiche;
  noter(affichees[ic], affichees[ic].versions[iv], b.dataset.c);
  montrerFiche(); rafraichirVersion(ic, iv);
});
$('#fiche-txt').addEventListener('input', e => {
  const { ic, iv } = fiche;
  commenter(affichees[ic], affichees[ic].versions[iv], e.target.value);
  rafraichirVersion(ic, iv);
});
const deplacer = d => {
  const n = affichees[fiche.ic].versions.length;
  if (fiche.iv + d < 0 || fiche.iv + d >= n) return;
  fiche.iv += d; montrerFiche();
};
$('#fiche-prec').addEventListener('click', () => deplacer(-1));
$('#fiche-suiv').addEventListener('click', () => deplacer(1));
$('#fiche-fermer').addEventListener('click', () => $('#fiche').close());
$('#fiche').addEventListener('click', e => { if (e.target.id === 'fiche') $('#fiche').close(); });
document.addEventListener('keydown', e => {
  if (!$('#fiche').open || e.target.closest('textarea, input, select')) return;
  if (e.key === 'ArrowLeft') { e.preventDefault(); deplacer(-1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); deplacer(1); }
  else if (/^[1-4]$/.test(e.key)) {
    const { ic, iv } = fiche;
    noter(affichees[ic], affichees[ic].versions[iv], AVIS[+e.key - 1][0]);
    montrerFiche(); rafraichirVersion(ic, iv);
  }
});
$('#exporter').addEventListener('click', exporter);
$('#importer').addEventListener('change', e => { if (e.target.files[0]) importer(e.target.files[0]); e.target.value = ''; });
$('#effacer').addEventListener('click', () => {
  const nb = Object.keys(notes).length;
  if (!nb || !confirm(`Effacer les ${nb} notes et commentaires enregistrés dans ce navigateur ?`)) return;
  notes = {}; enregistrer(); afficher(); alerte('');
});

demarrer().catch(() => alerte('Impossible de lire versions.json.'));
