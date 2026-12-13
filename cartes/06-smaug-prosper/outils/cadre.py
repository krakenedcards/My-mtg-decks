#!/usr/bin/env python3
"""Cadre « Trésor du dragon » pour Smaug / Prosper.

Produit, depuis le dossier du projet :
- cadres/tresor-v01.svg : le cadre seul (fond transparent, à poser sur une illustration) ;
- cartes/<nom>-v01.svg : maquettes assemblées sur une illustration.

Format 630 × 880 (63 × 88 mm), illustration pleine carte sans bordure,
comme les autres proxies du dépôt.
Usage : python3 outils/cadre.py
"""
import json
import os

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(ICI)
SYM = json.load(open(os.path.join(ICI, "symboles.json"), encoding="utf-8"))

POLICE = "Liberation Serif"

DEFS = """<defs>
 <linearGradient id="or" x2="0" y2="1"><stop stop-color="#fff4c2"/><stop offset=".22" stop-color="#f4c862"/><stop offset=".5" stop-color="#b9801f"/><stop offset=".78" stop-color="#f7d57a"/><stop offset="1" stop-color="#7d4b10"/></linearGradient>
 <linearGradient id="or-h"><stop stop-color="#8a5514"/><stop offset=".2" stop-color="#ffe7a0"/><stop offset=".5" stop-color="#c38a24"/><stop offset=".8" stop-color="#ffeaa8"/><stop offset="1" stop-color="#8a5514"/></linearGradient>
 <linearGradient id="lingot" x2="0" y2="1"><stop stop-color="#fff0b5"/><stop offset=".35" stop-color="#eab955"/><stop offset=".7" stop-color="#c48a26"/><stop offset="1" stop-color="#8f5a17"/></linearGradient>
 <linearGradient id="obsidienne" x2="0" y2="1"><stop stop-color="#2b0f0b"/><stop offset=".55" stop-color="#160706"/><stop offset="1" stop-color="#0a0303"/></linearGradient>
 <linearGradient id="braise"><stop stop-color="#6e0f08"/><stop offset=".5" stop-color="#e2521d"/><stop offset="1" stop-color="#6e0f08"/></linearGradient>
 <radialGradient id="doublon" cx=".38" cy=".32" r=".75"><stop stop-color="#fff6cf"/><stop offset=".35" stop-color="#f2c65e"/><stop offset=".75" stop-color="#b47b1e"/><stop offset="1" stop-color="#6f420d"/></radialGradient>
 <g id="piece">
  <circle r="13" fill="url(#doublon)" stroke="#5a3408" stroke-width="1.5"/>
  <circle r="9.5" fill="none" stroke="#7d4b10" stroke-width="1"/>
  <path d="M-7 0Q0 -6.5 7 0Q0 6.5 -7 0Z" fill="#7a1b0a" stroke="#4a2205" stroke-width=".8"/>
  <path d="M0 -4.2Q1.6 0 0 4.2Q-1.6 0 0 -4.2Z" fill="#1a0804"/>
 </g>
 <g id="pile">
  <ellipse cx="0" cy="12" rx="17" ry="5.5" fill="#6f420d"/><ellipse cx="0" cy="9" rx="17" ry="5.5" fill="url(#doublon)" stroke="#5a3408"/>
  <ellipse cx="0" cy="3" rx="17" ry="5.5" fill="#6f420d"/><ellipse cx="0" cy="0" rx="17" ry="5.5" fill="url(#doublon)" stroke="#5a3408"/>
  <ellipse cx="2" cy="-6" rx="17" ry="5.5" fill="#6f420d"/><ellipse cx="2" cy="-9" rx="17" ry="5.5" fill="url(#doublon)" stroke="#5a3408"/>
 </g>
</defs>"""

# Cartouche de titre : lingot sombre aux extrémités biseautées, liseré braise.
TITRE = """<g id="titre">
 <path d="M14 44L32 16H598L616 44L598 72H32Z" fill="url(#obsidienne)" fill-opacity=".93" stroke="url(#or-h)" stroke-width="3.5"/>
 <path d="M26 44L39 24H591L604 44L591 64H39Z" fill="none" stroke="url(#braise)" stroke-width="1.6"/>
 <use xlink:href="#piece" transform="translate(46 44) scale(1.25)"/>
</g>"""

# Ligne de type : lingot d'or massif.
TYPE = """<g id="type" transform="translate(0 {dy})">
 <path d="M10 583L26 562H604L620 583L604 604H26Z" fill="url(#lingot)" stroke="#5a3408" stroke-width="2.5"/>
 <path d="M30 567H600M30 599H600" stroke="#fff3c4" stroke-opacity=".6"/>
</g>"""

# Boîte de texte : obsidienne translucide, double filet or + braise, rivets-pièces.
TEXTE = """<g id="texte">
 <path d="M22 {h0}H608V820L590 838H40L22 820Z" fill="url(#obsidienne)" fill-opacity=".9" stroke="url(#or-h)" stroke-width="3"/>
 <path d="M32 {h1}H598V814L584 828H46L32 814Z" fill="none" stroke="url(#braise)" stroke-width="1.4"/>
 <use xlink:href="#piece" transform="translate(315 838) scale(.8)"/>
 <use xlink:href="#pile" transform="translate(42 840) scale(.9)"/>
</g>"""

# Force / endurance : grand doublon crénelé.
def doublon_fe(fe):
    import math
    pts = []
    for i in range(48):
        r = 47 if i % 2 == 0 else 43.5
        a = math.pi * 2 * i / 48
        pts.append(f"{r*math.cos(a):.1f} {r*math.sin(a):.1f}")
    return f"""<g id="fe" transform="translate(560 812)">
 <path d="M{'L'.join(pts)}Z" fill="url(#doublon)" stroke="#4a2a06" stroke-width="2"/>
 <circle r="35" fill="none" stroke="#7d4b10" stroke-width="2"/>
 <circle r="31" fill="none" stroke="#fff0b8" stroke-opacity=".55"/>
 <text y="11" text-anchor="middle" font-family="{POLICE}" font-weight="700" font-size="31" fill="#2a1206">{fe}</text>
</g>"""


def mana(cout, x_fin=600, y=44, taille=32):
    """Symboles alignés à droite, centrés verticalement sur y."""
    s = taille / 100
    parties = []
    x = x_fin - taille * len(cout) - 4 * (len(cout) - 1)
    for c in cout:
        parties.append(f'<g transform="translate({x:.1f} {y - taille/2:.1f}) scale({s:.3f})">'
                       f'<circle cx="50" cy="54" r="50" fill="#000" fill-opacity=".55"/>{SYM[c]}</g>')
        x += taille + 4
    return "".join(parties)


def texte_regles(paragraphes, y0=650, interligne=30, ecart=14, taille=23):
    """paragraphes : liste de listes de lignes ; une ligne peut commencer par {T}."""
    out, y = [], y0
    for par in paragraphes:
        for ligne in par:
            x = 50
            if ligne.startswith("{T}"):
                out.append(f'<g transform="translate(50 {y - 19}) scale(.24)">{SYM["T"]}</g>')
                ligne, x = ligne[3:], 76
            italique = ligne.startswith("_")
            if italique:
                ligne = ligne[1:]
            style = ' font-style="italic"' if italique else ""
            out.append(f'<text xml:space="preserve" x="{x}" y="{y}" font-family="{POLICE}" font-size="{taille}"{style} fill="#f8e9c8">{ligne}</text>')
            y += interligne
        y += ecart
    return "\n".join(out)


def carte(illustration, nom, type_, regles=None, cout="", fe=None, titre_taille=31, haut=540):
    """haut : ordonnée du haut de la ligne de type (la boîte de texte suit)."""
    dy = haut - 562
    corps = []
    if illustration:
        corps.append(f'<image width="630" height="880" preserveAspectRatio="xMidYMid slice" xlink:href="{illustration}"/>')
    corps += [TITRE, TEXTE.format(h0=haut + 42, h1=haut + 50), TYPE.format(dy=dy)]
    if nom:
        corps.append(f'<text xml:space="preserve" x="72" y="55" font-family="{POLICE}" font-weight="700" font-size="{titre_taille}" fill="#ffe3a0" stroke="#1a0804" stroke-width="3" paint-order="stroke">{nom}</text>')
    if cout:
        corps.append(mana(cout))
    if type_:
        corps.append(f'<text xml:space="preserve" x="315" y="{592 + dy}" text-anchor="middle" font-family="{POLICE}" font-weight="700" font-size="24" fill="#2a1206">{type_}</text>')
    if regles:
        corps.append(texte_regles(regles, y0=haut + 88))
    if fe:
        corps.append(doublon_fe(fe))
    return ('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" '
            'width="63mm" height="88mm" viewBox="0 0 630 880">\n' + DEFS + "\n" + "\n".join(corps) + "\n</svg>\n")


def ecrire(chemin, contenu):
    with open(os.path.join(RACINE, chemin), "w", encoding="utf-8") as f:
        f.write(contenu)
    print(chemin)


if __name__ == "__main__":
    ecrire("cadres/tresor-v01.svg", carte(None, "", "", fe=" "))

    ecrire("cartes/prosper-v01.svg", carte(
        "../illustrations/provisoire-prosper-v01.png",
        "Prosper, lié au grimoire",
        "Créature légendaire : tieffelin et occultiste",
        [["Contact mortel"],
         ["Arcane mystique — Au début de votre étape de fin,",
          "exilez la carte du dessus de votre bibliothèque.",
          "Jusqu’à la fin de votre prochain tour, vous",
          "pouvez jouer cette carte."],
         ["Faveur du pacte — À chaque fois que vous jouez",
          "une carte depuis l’exil, créez un jeton Trésor."]],
        cout="2BR", fe="1/4", haut=520))

    ecrire("cartes/jeton-tresor-v01.svg", carte(
        "../illustrations/provisoire-tresor-v01.png",
        "Trésor",
        "Jeton d’artefact : Trésor",
        [["{T}, sacrifiez cet artefact : ajoutez un mana",
          "de la couleur de votre choix."],
         ["_L’or ne dort jamais vraiment : il attend",
          "_seulement qu’on le réclame."]], haut=600))
