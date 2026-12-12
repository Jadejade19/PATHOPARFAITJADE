"use strict";
// ============================================================================
//  TOTOR LE TAUREAU : un Victor en petit minotaure (cornes, oreilles et queue
//  de taureau à tous les âges), avec son gâteau d'anniversaire quand il est bébé.
//  C'est toujours le tout premier enfant gagné. À charger après enfants-victor.js.
// ============================================================================
(function () {
  const A = window.ANIMALS_ART, X = A && A.nx; if (!X || !X.parseKid || !X.FXR) return;
  const { P, E } = A.h, FXR = X.FXR;
  const HEAD = (st, c) => st === 0 ? [100, 72, 1.06] : st === 1 ? [78, 92, 1] : [100, c.hy, c.hs];
  // deux petites cornes crème, bien arrondies (mignonnes, pas méchantes)
  FXR.cornes = (st, c) => { const [x, y, s] = HEAD(st, c); if (!s) return {};
    const k = s * (st < 2 ? .9 : 1), horn = q => { const bx = x + q * 25 * k, by = y - 34 * k, tx = x + q * 50 * k, ty = y - 64 * k;
      return P(`M${bx - q * 8 * k},${by + 3 * k} C${bx + q * 10 * k},${by - 4 * k} ${tx + q * 4 * k},${ty + 20 * k} ${tx},${ty} C${tx - q * 4 * k},${ty + 14 * k} ${bx + q * 2 * k},${by - 14 * k} ${bx - q * 12 * k},${by - 8 * k}Z`, "#fbefd5", "#b08a52", 2.2)
        + P(`M${tx},${ty} C${tx - q * 2 * k},${ty + 7 * k} ${tx - q * 5 * k},${ty + 9 * k} ${tx - q * 9 * k},${ty + 9 * k} C${tx - q * 6 * k},${ty + 5 * k} ${tx - q * 3 * k},${ty + 2 * k} ${tx},${ty}Z`, "#e3c38a"); };
    return { f: horn(-1) + horn(1) }; };
  // oreilles de veau, sur les côtés de la tête
  FXR.oreillesT = (st, c, col) => { const [x, y, s] = HEAD(st, c); if (!s) return {}; const k = s * (st < 2 ? .92 : 1), cc = "#" + (col || "8a5232");
    const ear = q => `<g transform="rotate(${q * -28} ${x + q * 46 * k} ${y - 22 * k})">${E(x + q * 46 * k, y - 22 * k, 15 * k, 7.5 * k, cc, "#5a3018", 2)}${E(x + q * 48 * k, y - 22 * k, 9 * k, 4 * k, "#f5b5a0")}</g>`;
    return { b: ear(-1) + ear(1) }; };
  // queue de taureau avec sa touffe
  FXR.queueT = (st, c, col) => { if (st < 2 || !c.hip) return {}; const k = [0, 0, .8, .9, 1, 1.05][st], x0 = 100 + (c.w || 20) * .55, y0 = c.hip + 6, cc = "#" + (col || "8a5232");
    return { b: `<path d="M${x0},${y0} C${x0 + 26 * k},${y0 + 6 * k} ${x0 + 30 * k},${y0 - 26 * k} ${x0 + 44 * k},${y0 - 34 * k}" fill="none" stroke="${cc}" stroke-width="${4.5 * k}" stroke-linecap="round"/>`
      + P(`M${x0 + 40 * k},${y0 - 30 * k} c4,-12 14,-16 16,-6 c6,-4 10,6 2,10 c4,6 -6,10 -10,4 c-6,4 -12,-2 -8,-8Z`, "#5a3018", "#3a1a0a", 1.4) }; };

  // peau bronzée, cheveux marrons, yeux marrons (comme tous les Victor)
  const SK = "d9a074", HC = "3f2617", EY = "m", JEAN = "c3=5f7fa8", MINO = "cornes oreillesT queueT";
  const AGES = [
    `@pj/ffd84d/e5485a mo=etoile pose0=applaudit cr=fete o:gateau:S:1.9 confettis ${MINO}`,
    `@pj/e5485a/fff mo=etoile cr=fete o:gateau:S:1.5 coeurs ${MINO}`,
    `@tee/fff/e5485a cr=- pose=tient o:gateau:V confettis ${MINO}`,
    `@short/e5485a/fff pose=tient o:basket:V hs=mop coeurs ${MINO}`,
    `@patte/e5485a/e5485a ${JEAN} baggy=1 pose=victoire o:ballons:M hs=mop2 confettis ${MINO}`,
    `@patte/fff/2f2b3a ${JEAN} baggy=1 coat=veste/e5485a pose=coucou o:gateau:S hs=mop2 coeurs ${MINO}`
  ];
  const k = X.parseKid(["Totor le Taureau", "m", SK, HC, "court", EY, "", "est un petit minotaure tout doux, avec ses cornes et sa queue de taureau. Joyeux 19 ans mon petit vicou 🫶", ...AGES].join("|"), 4990);
  if (!k) return;
  k.id = "rigolo-victor-totor-le-taureau"; k.theme = "victor"; k.tag = "V"; k.totor = true;
  A.addKids([k]); A.TOTOR = k.id;
})();
