// Export des proxies au format des imprimeurs de cartes personnalisées.
// Rendu des assemblages SVG à 300 dpi (polices Liberation embarquées), fond perdu ajouté en miroir,
// puis archive ZIP avec un fichier par face, les quantités et la liste des cartes sans proxy.
window.Impression = (() => {
  'use strict';

  // Taille de coupe 2,5 × 3,5 po à 300 dpi (63,5 × 88,9 mm) ; nos cartes de 63 × 88 mm y sont ajustées.
  const COUPE = { l: 750, h: 1050 };
  const FORMATS = {
    mpc: { nom: 'MakePlayingCards / PrinterStudio', l: 822, h: 1122 },
    dtc: { nom: 'DriveThruCards', l: 825, h: 1125 },
  };
  const POLICES = [
    ['Liberation Serif', 400, 'normal', 'LiberationSerif-Regular'],
    ['Liberation Serif', 700, 'normal', 'LiberationSerif-Bold'],
    ['Liberation Serif', 400, 'italic', 'LiberationSerif-Italic'],
    ['Liberation Serif', 700, 'italic', 'LiberationSerif-BoldItalic'],
    ['Liberation Sans', 400, 'normal', 'LiberationSans-Regular'],
  ];

  const enDataUrl = blob => new Promise((ok, ko) => {
    const r = new FileReader();
    r.onload = () => ok(r.result);
    r.onerror = ko;
    r.readAsDataURL(blob);
  });
  const memo = new Map();
  const dataUrl = url => {
    if (!memo.has(url)) memo.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(`${r.status} ${url}`); return r.blob(); }).then(enDataUrl));
    return memo.get(url);
  };

  let css = null;
  const policesCss = () => css ??= Promise.all(POLICES.map(async ([famille, poids, style, fichier]) =>
    `@font-face{font-family:"${famille}";font-weight:${poids};font-style:${style};src:url(${await dataUrl(`polices/${fichier}.ttf`)}) format("truetype")}`
  )).then(l => l.join(''));

  let jszip = null;
  const chargerZip = () => jszip ??= new Promise((ok, ko) => {
    if (window.JSZip) return ok(window.JSZip);
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
    s.onload = () => ok(window.JSZip);
    s.onerror = () => { jszip = null; ko(new Error('JSZip indisponible')); };
    document.head.append(s);
  });

  const charger = src => new Promise((ok, ko) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => ko(new Error(`Image illisible : ${src.slice(0, 80)}`));
    img.src = src;
  });

  // Rend un assemblage SVG à la taille de coupe, images liées et polices intégrées.
  async function rendreSvg(url) {
    let texte = await (await fetch(url)).text();
    const base = new URL(url, location.href);
    const liens = [...new Set([...texte.matchAll(/(?:xlink:)?href="([^"#][^"]*)"/g)].map(m => m[1]))]
      .filter(l => !l.startsWith('data:'));
    for (const lien of liens) texte = texte.split(`"${lien}"`).join(`"${await dataUrl(new URL(lien, base).href)}"`);
    texte = texte.replace(/<svg\b([^>]*)>/, (m, attrs) => {
      const a = attrs.replace(/\s(width|height|preserveAspectRatio)="[^"]*"/g, '');
      return `<svg${a} width="${COUPE.l}" height="${COUPE.h}" preserveAspectRatio="none">`;
    });
    texte = texte.replace(/(<svg\b[^>]*>)/, `$1<style>${await policesCss()}</style>`);
    const lien = URL.createObjectURL(new Blob([texte], { type: 'image/svg+xml' }));
    try { return await charger(lien); } finally { setTimeout(() => URL.revokeObjectURL(lien), 1000); }
  }

  // Dessine la carte au centre et prolonge les bords en miroir dans le fond perdu.
  function avecFondPerdu(img, format) {
    const c = document.createElement('canvas');
    c.width = format.l; c.height = format.h;
    const ctx = c.getContext('2d');
    const bx = (format.l - COUPE.l) / 2, by = (format.h - COUPE.h) / 2;
    const xs = [[0, bx], [bx, COUPE.l], [bx + COUPE.l, bx]];
    const ys = [[0, by], [by, COUPE.h], [by + COUPE.h, by]];
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        const [x, w] = xs[i + 1], [y, h] = ys[j + 1];
        ctx.save();
        ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
        ctx.setTransform(i ? -1 : 1, 0, 0, j ? -1 : 1,
          i < 0 ? 2 * bx : i > 0 ? 2 * (bx + COUPE.l) : 0,
          j < 0 ? 2 * by : j > 0 ? 2 * (by + COUPE.h) : 0);
        ctx.drawImage(img, bx, by, COUPE.l, COUPE.h);
        ctx.restore();
      }
    }
    return c;
  }

  const enBlob = (canvas, type) => new Promise(ok => canvas.toBlob(ok, type, 0.95));
  const nomFichier = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w.-]+/g, '-');

  // cartes : [{ nom, n, libelle, partage }] ; impression : { nom: [{ svg, png }] }.
  // Rend toutes les faces (aperçu), sans rien télécharger. annule() permet d'interrompre.
  async function rendre({ projet, version, cartes, impression, format = 'mpc', type = 'png', progression = () => {}, apercu = () => {}, annule = () => false }) {
    const f = FORMATS[format], ext = type === 'jpg' ? 'jpg' : 'png', mime = type === 'jpg' ? 'image/jpeg' : 'image/png';
    // Un fichier par face ; deux cartes qui partagent le même proxy (Plaine / Marais) n'en font qu'un.
    const fichiers = new Map(), sansProxy = [];
    for (const { nom, n, libelle, partage } of cartes) {
      const faces = impression[nom];
      if (!faces) { sansProxy.push([n, libelle || nom]); continue; }
      const cle = faces.map(x => x.png).join('|');
      const deja = fichiers.get(cle);
      if (deja) { if (!deja.partage) deja.n += n; continue; }
      fichiers.set(cle, { nom, libelle: libelle || nom, n, faces, partage: !!partage });
    }
    const images = [], erreurs = [], liste = [...fichiers.values()];
    let fait = 0;
    for (const carte of liste) {
      for (const [i, face] of carte.faces.entries()) {
        if (annule()) return null;
        const base = face.png.split('/').pop().replace(/\.png$/, '');
        const cote = carte.faces.length > 1 ? (i ? 'verso' : 'recto') : null;
        const fichier = `${String(carte.n).padStart(2, '0')}x-${nomFichier(base)}${cote ? '-' + cote : ''}.${ext}`;
        let img, source = 'svg';
        try {
          if (!face.svg) throw new Error('pas de SVG');
          img = await rendreSvg(face.svg);
        } catch (e) {
          source = 'apercu-png';
          try { img = await charger(await dataUrl(face.png)); } catch (e2) { erreurs.push(`${carte.libelle} : ${e2.message}`); continue; }
        }
        const blob = await enBlob(avecFondPerdu(img, f), mime);
        const rendu = { blob, fichier, carte: carte.libelle, n: carte.n, face: cote, source };
        images.push(rendu);
        apercu(rendu);
      }
      progression(++fait, liste.length);
    }
    return { projet, version, format, f, images, erreurs, sansProxy,
      cartes: liste.length, exemplaires: liste.reduce((a, c) => a + c.n, 0) };
  }

  // Assemble le ZIP à partir d'un rendu déjà fait.
  async function zipper(r) {
    const Zip = await chargerZip();
    const zip = new Zip(), dossier = `${r.projet}-${r.version}`, f = r.f;
    const lignes = [['fichier', 'quantite', 'carte', 'face', 'source'].join(';')];
    for (const x of r.images) {
      zip.file(`${dossier}/${x.fichier}`, x.blob);
      lignes.push([x.fichier, x.n, x.carte, x.face || 'unique', x.source].join(';'));
    }
    zip.file(`${dossier}/quantites.csv`, lignes.join('\n') + '\n');
    zip.file(`${dossier}/sans-proxy.txt`, r.sansProxy.length ? r.sansProxy.map(([n, l]) => `${n} ${l}`).join('\n') + '\n' : 'Toutes les cartes ont un proxy.\n');
    zip.file(`${dossier}/LISEZMOI.txt`, [
      `Export d'impression — ${r.projet} ${r.version}`,
      `Format : ${f.nom}, ${f.l} × ${f.h} px à 300 dpi (taille de coupe ${COUPE.l} × ${COUPE.h} px, 63,5 × 88,9 mm).`,
      `Fond perdu : ${(f.l - COUPE.l) / 2} px par côté (≈ 3 mm), obtenu en prolongeant l'image en miroir. Garder textes et symboles à plus de 36 px du bord de coupe (zone de sécurité ≈ 3 mm).`,
      `${r.cartes} cartes différentes, ${r.exemplaires} exemplaires. Le nombre devant chaque fichier est la quantité à commander.`,
      'Cartes recto verso : fichiers -recto et -verso, à placer en face avant et face arrière de la même carte.',
      'Les dos de cartes ne sont pas inclus.',
      r.erreurs.length ? `\nErreurs :\n${r.erreurs.join('\n')}` : '',
    ].join('\n'));
    return { blob: await zip.generateAsync({ type: 'blob', compression: 'STORE' }), nom: `${dossier}-impression-${r.format}.zip` };
  }

  return { rendre, zipper, FORMATS, rendreSvg, avecFondPerdu };
})();
