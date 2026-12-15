// Lecture en direct du choix des proxies : visualiseur/proxies.json est lu sur GitHub (branche main)
// à chaque ouverture de page, pour qu'un changement de version soit pris en compte tout de suite,
// sans attendre la régénération ni la republication de GitHub Pages. Les images de toutes les
// versions viennent de versions.json. En cas d'échec, les pages gardent les données publiées.
'use strict';

const Direct = (() => {
  const DEPOT = 'krakenedcards/My-mtg-decks', BRANCHE = 'main';
  const CLE_JETON = 'versions-proxies-jeton';
  let versions = null;

  async function proxies() {
    try {
      const jeton = localStorage.getItem(CLE_JETON);
      const rep = await fetch(`https://api.github.com/repos/${DEPOT}/contents/visualiseur/proxies.json?ref=${BRANCHE}`, {
        cache: 'no-store',
        headers: { Accept: 'application/vnd.github.raw+json', ...(jeton ? { Authorization: `Bearer ${jeton}` } : {}) },
      });
      if (!rep.ok) return null;
      return await rep.json();
    } catch { return null; }
  }

  // projet|fichier → { image, grande, svg, empreinte, deck }
  async function fichiers() {
    if (!versions) {
      versions = fetch('versions.json', { cache: 'no-cache' }).then(r => r.json()).then(data => {
        const m = new Map();
        for (const p of data.projets) for (const c of p.cartes) for (const v of c.versions) m.set(`${p.projet}|${v.fichier}`, { ...v, deck: p.deck });
        return { data, m };
      });
    }
    return versions;
  }

  const bases = f => (typeof f === 'string' ? [f] : f);

  // Même regroupement que catalogue_duels() dans generer.py.
  function catalogueDuels(direct, m, decks) {
    const groupes = new Map();
    for (const [projet, info] of Object.entries(direct)) {
      for (const [nom, f] of Object.entries(info.cartes)) {
        const k = `${projet}\u0000${bases(f).join('\u0000')}`;
        if (!groupes.has(k)) groupes.set(k, { projet, bases: bases(f), noms: [] });
        groupes.get(k).noms.push(nom);
      }
    }
    const liste = [];
    for (const { projet, bases: bs, noms } of groupes.values()) {
      const vs = bs.map(b => m.get(`${projet}|${b}`));
      if (vs.some(v => !v)) return null;  // fichier pas encore publié : on garde les données publiées
      liste.push({
        id: `${projet}|${noms.join(' / ')}`, projet, deck: decks.get(projet) || projet, cartes: noms, fichiers: bs,
        empreinte: vs.map(v => v.empreinte).join('+'), images: vs.map(v => v.image), grandes: vs.map(v => v.grande),
      });
    }
    return liste.sort((a, b) => (a.projet < b.projet ? -1 : a.projet > b.projet ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  }

  // Remplace proxies et impression des projets de donnees.json par le choix en direct.
  function appliquerDonnees(donnees, direct, m) {
    for (const p of donnees.projets) {
      const info = direct[p.dossier];
      if (!info || !p.proxies) continue;
      const proxies = {}, impression = {};
      for (const [nom, f] of Object.entries(info.cartes)) {
        proxies[nom] = bases(f).map(b => m.get(`${p.dossier}|${b}`)?.image || `../${info.dossier}/${b}.png`);
        impression[nom] = bases(f).map(b => ({ png: `../${info.dossier}/${b}.png`, svg: m.get(`${p.dossier}|${b}`)?.svg || null }));
      }
      p.proxies = proxies;
      p.impression = impression;
    }
  }

  return { proxies, fichiers, catalogueDuels, appliquerDonnees, bases };
})();
