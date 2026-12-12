"use strict";
// ============================================================================
//  CABINET DU KINÉ : bibliothèque de dessin commune (appli ortho + appli MSP).
//  Les schémas des tests sont dans les sections suivantes ; chacune ajoute ses
//  tests dans window.KINE_SCHEMAS. Les textes viennent UNIQUEMENT des cours.
// ============================================================================
(function () {
  const SK = "#f2c6a0", SKD = "#c98f6b", SKS = "#e3ad85", HAIR = "#4a3326", TEE = "#3fb6a8", TEED = "#23857a", SHORT = "#2f2b3a", BL = "#eef6ff", BLD = "#5fa8f0", PANT = "#2f3566", TBL = "#5a6b7f";
  // ---------- primitives ----------
  const f = n => Math.round(n * 10) / 10;
  const cap = (a, b, w1, w2, fill, stroke = SKD) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    return `<path d="M${f(a[0] + nx * w1 / 2)},${f(a[1] + ny * w1 / 2)} L${f(b[0] + nx * w2 / 2)},${f(b[1] + ny * w2 / 2)} A${f(w2 / 2)},${f(w2 / 2)} 0 0 0 ${f(b[0] - nx * w2 / 2)},${f(b[1] - ny * w2 / 2)} L${f(a[0] - nx * w1 / 2)},${f(a[1] - ny * w1 / 2)} A${f(w1 / 2)},${f(w1 / 2)} 0 0 0 ${f(a[0] + nx * w1 / 2)},${f(a[1] + ny * w1 / 2)}Z" fill="${fill}" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>`; };
  const C = (x, y, r, fill, s = "", w = 1.2) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${fill}"${s ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
  const P = (d, fill, s = "", w = 1.2, x = "") => `<path d="${d}" fill="${fill}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
  const T = (x, y, s, z = 9, c = "#2f2b3a", a = "middle", w = 800) => `<text x="${f(x)}" y="${f(y)}" font-size="${z}" font-weight="${w}" fill="${c}" text-anchor="${a}" font-family="Nunito,sans-serif" stroke="#fff" stroke-width="2.6" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const foot = (ank, dir = 1, up = false, fill = SK) => up ? P(`M${ank[0] - 4},${ank[1]} q${2 * dir},-14 ${8 * dir},-15 q4,0 3,6 l-4,10z`, fill, SKD) : P(`M${ank[0] - 3 * dir},${ank[1] - 4} q${14 * dir},-3 ${16 * dir},4 q-1,4 -${6 * dir},4 h-${10 * dir}z`, fill, SKD);
  const hand = (p, fill = SK) => `<ellipse cx="${f(p[0])}" cy="${f(p[1])}" rx="5" ry="4" fill="${fill}" stroke="${SKD}" stroke-width="1.1"/>`;
  const headSide = (x, y, rot = 0, mood = "", hair = HAIR) => `<g transform="rotate(${rot} ${x} ${y})">${C(x, y, 13, SK, SKD)}${P(`M${x - 13},${y + 1} C${x - 15},${y - 16} ${x + 10},${y - 20} ${x + 13},${y - 4} C${x + 4},${y - 9} ${x - 6},${y - 8} ${x - 13},${y + 1}Z`, hair)}${C(x - 2, y + 2, 3, SKS, SKD, .8)}` +
    (mood === "aie" ? P(`M${x + 6},${y - 1} l3,2 l-3,2`, "none", "#2f2b3a", 1.4) + P(`M${x + 8},${y + 7} q2,-2 4,0`, "none", "#7a2f3a", 1.6) : C(x + 7, y + 0, 1.6, "#2f2b3a") + P(`M${x + 7},${y + 7} q2,1.5 4,0`, "none", "#2f2b3a", 1.2)) + C(x + 4, y + 5, 2.4, "#ff9fc0", "", 0) + `</g>`;
  const headTop = (x, y, hair = HAIR) => C(x, y, 12, SK, SKD) + P(`M${x - 12},${y} a12,12 0 0 1 24,0 q-12,-5 -24,0z`, hair) + C(x - 13, y + 1, 2.4, SKS, SKD, .8) + C(x + 13, y + 1, 2.4, SKS, SKD, .8);
  const ARROW = `<defs><marker id="kah" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7Z" fill="#e5485a"/></marker><marker id="kahb" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7Z" fill="#2f6fb8"/></marker></defs>`;
  const arr = (a, b, c = "#e5485a", curve = 0) => P(curve ? `M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2 + curve},${(a[1] + b[1]) / 2 - Math.abs(curve)} ${b[0]},${b[1]}` : `M${a[0]},${a[1]} L${b[0]},${b[1]}`, "none", c, 2.6, `marker-end="url(#${c === "#e5485a" ? "kah" : "kahb"})"`);
  const bolt = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${P("M2,-12 L-6,1 H0 L-3,12 L7,-3 H1 L5,-12Z", "#ffd84d", "#e5485a", 1.3)}</g>`;
  const mark = (x, y, label, dx = 0, dy = -14, c = "#c0306a") => C(x, y, 3.2, c, "#fff", 1.2) + P(`M${x},${y} L${x + dx * .7},${y + dy * .7}`, "none", c, 1) + `<g>${T(x + dx, y + dy - 2, label, 7.5, c, dx < 0 ? "end" : dx > 0 ? "start" : "middle")}</g>`;
  const dash = (a, b, c = "#e5485a") => P(`M${a[0]},${a[1]} L${b[0]},${b[1]}`, "none", c, 1.6, 'stroke-dasharray="3 2.5"');
  const tableSide = (x0 = 14, x1 = 306, y = 138) => `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="9" rx="3" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/><rect x="${x0 + 10}" y="${y + 9}" width="7" height="40" fill="${TBL}"/><rect x="${x1 - 17}" y="${y + 9}" width="7" height="40" fill="${TBL}"/>`;
  const tableTop = (x0 = 20, y0 = 40, w = 280, h = 120) => `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="8" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.5"/>`;
  const floor = `<rect x="0" y="186" width="320" height="14" fill="#e8eef6"/>`;
  const svg = (inner, label, bg = "#f6faff") => `<svg viewBox="0 0 320 200" class="ksvg" role="img" aria-label="${label}">${ARROW}<rect width="320" height="200" rx="12" fill="${bg}"/>${inner}${T(10, 16, label, 9.5, "#5a6b9a", "start", 900)}</svg>`;
  // ---------- personnages ----------
  // patient couché sur le dos, vu de côté (tête à gauche). L : jambe du côté du dessinateur (au premier plan), F : jambe du fond
  const supineSide = ({ L, F, armF, armL, mood, y = 130 }) => {
    const sh = [64, y - 2], hip = [150, y];
    return cap(F[0], F[1], 20, 14, SKS) + cap(F[1], F[2], 13, 9, SKS) + foot(F[2], 1, F.up, SKS) + (armF ? cap(armF[0], armF[1], 9, 8, SKS) + cap(armF[1], armF[2], 8, 7, SKS) + hand(armF[2], SKS) : "") +
      P(`M${sh[0] - 6},${y - 12} H${hip[0] - 2} Q${hip[0] + 10},${y - 10} ${hip[0] + 12},${y} Q${hip[0] + 10},${y + 9} ${hip[0] - 2},${y + 9} H${sh[0] - 6} Q${sh[0] - 14},${y - 2} ${sh[0] - 6},${y - 12}Z`, TEE, TEED) +
      P(`M${hip[0] - 18},${y - 11} H${hip[0] + 4} Q${hip[0] + 18},${y - 8} ${hip[0] + 20},${y + 2} L${hip[0] + 18},${y + 9} H${hip[0] - 18}Z`, SHORT) +
      cap(L[0], L[1], 22, 15, SK) + cap(L[1], L[2], 14, 10, SK) + foot(L[2], 1, L.up) + P(`M${L[0][0] - 4},${L[0][1] - 10} L${L[0][0] + (L[1][0] - L[0][0]) * .35},${L[0][1] + (L[1][1] - L[0][1]) * .35 - 9} L${L[0][0] + (L[1][0] - L[0][0]) * .35},${L[0][1] + (L[1][1] - L[0][1]) * .35 + 9} L${L[0][0] - 4},${L[0][1] + 9}Z`, SHORT) +
      (armL ? cap(armL[0], armL[1], 10, 8, SK) + cap(armL[1], armL[2], 8, 7, SK) + hand(armL[2]) : "") + headSide(40, y - 6, -90, mood);
  };
  // kiné debout (vu de face, derrière la table) ; mains où on veut ; corps derrière, avant-bras devant
  const kine = (x, hl, hr, { y0 = 186, back = false } = {}) => { const hip = [x, y0 - 62], sh = [x, y0 - 114];
    const body = cap([x - 8, y0], [x - 8, hip[1]], 13, 15, PANT, "#1f2544") + cap([x + 8, y0], [x + 8, hip[1]], 13, 15, PANT, "#1f2544") +
      P(`M${x - 19},${sh[1] - 3} Q${x},${sh[1] - 9} ${x + 19},${sh[1] - 3} L${x + 22},${hip[1] + 16} H${x - 22}Z`, BL, BLD, 1.6) + (back ? "" : P(`M${x - 5},${sh[1] - 4} L${x},${sh[1] + 8} L${x + 5},${sh[1] - 4}`, "none", BLD, 1.4) + `<rect x="${x + 6}" y="${sh[1] + 12}" width="9" height="6" rx="1.5" fill="${BLD}"/>`) +
      C(x, sh[1] - 18, 14, SK, SKD) + P(`M${x - 14},${sh[1] - 20} a14,14 0 0 1 28,0 q-6,-5 -14,-4 q-8,-1 -14,4z`, "#2f2b3a") + (back ? P(`M${x - 14},${sh[1] - 20} a14,14 0 0 0 28,0z`, "#2f2b3a") : C(x - 5, sh[1] - 16, 1.6, "#2f2b3a") + C(x + 5, sh[1] - 16, 1.6, "#2f2b3a") + P(`M${x - 3},${sh[1] - 10} q3,2 6,0`, "none", "#2f2b3a", 1.2));
    const arm = (s, h, side) => { const m = [(s[0] + h[0]) / 2 + side * 6, (s[1] + h[1]) / 2 + 8]; return cap(s, m, 10, 9, BL, BLD) + cap(m, h, 8, 7, SK) + hand(h); };
    return { b: body, a: arm([x - 16, sh[1] + 2], hl, -1) + arm([x + 16, sh[1] + 2], hr, 1) }; };
  const scene = (k, inner, extra = "") => k.b + inner + k.a + extra;
  // ---------- géométrie ----------
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]], sub = (a, b) => [a[0] - b[0], a[1] - b[1]], mul = (a, k) => [a[0] * k, a[1] * k];
  const len = v => Math.hypot(v[0], v[1]) || 1, unit = v => mul(v, 1 / len(v)), perp = v => [-v[1], v[0]];
  const rot = (v, deg) => { const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
  const mid = (a, b, t = .5) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  // point à « l » pixels de « a », dans la direction « deg » (0° = vers la droite, 90° = vers le bas)
  const pol = (a, l, deg) => [a[0] + l * Math.cos(deg * Math.PI / 180), a[1] + l * Math.sin(deg * Math.PI / 180)];
  // cinématique inverse à 2 segments : renvoie l'articulation intermédiaire (genou, coude) ; s = ±1 choisit le côté du pli
  const ik = (a, c, l1, l2, s = 1) => { const d0 = len(sub(c, a)); if (d0 >= (l1 + l2) * .965) return mid(a, c, l1 / (l1 + l2)); let d = Math.min(d0, l1 + l2 - .01); d = Math.max(d, Math.abs(l1 - l2) + .01);
    const al = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)) * 180 / Math.PI * s; return add(a, mul(rot(unit(sub(c, a)), al), l1)); };
  // proportions (vue de côté, toile 320 × 200)
  const L = { thigh: 40, shank: 38, upArm: 25, foreArm: 23, torso: 58, head: 11 };
  // ---------- personnage articulé générique ----------
  // o.n / o.f : membres du premier plan / du fond : { sh, el, wr, hp, kn, an, toe }  (toe : point des orteils, facultatif)
  //   - si el / kn manquent, ils sont calculés (ik) avec o.n.elS / o.n.knS (= ±1) pour le sens du pli
  // o.neck : base du cou ; o.head : centre de la tête ; o.look : [dx,dy] direction du nez (absent = vu de face ; "back" = vu de dos ; "top" = vu du dessus)
  // o.kind : "pat" (patient : t-shirt + short) | "kine" (blouse + pantalon) | "pat2" (patient en pantalon de jogging) ; o.mood : "" | "aie" | "ok"
  // o.facing : ±1 sens des pieds (1 : orteils « à droite » de la jambe) ; o.hair, o.skin, o.shirt facultatifs
  const person = o => {
    const kind = o.kind || "pat", K = kind === "kine";
    const skin = o.skin || SK, skinF = o.skinF || SKS, shirt = o.shirt || (K ? BL : TEE), shirtD = o.shirtD || (K ? BLD : TEED), pants = o.pants || (K ? PANT : SHORT);
    const fullPants = K || kind === "pat2" || o.longPants;
    const fac = o.facing || 1, z = o.scale || 1, W = w => w * z * .86;
    const limb = (m, far) => { if (!m) return ""; const sk = far ? skinF : skin, sh2 = far ? shade(shirt) : shirt, pa = far ? shade(pants) : pants; let s = "";
      const kn = m.kn || (m.hp && m.an ? ik(m.hp, m.an, L.thigh * z, L.shank * z, m.knS || 1) : null), el = m.el || (m.sh && m.wr ? ik(m.sh, m.wr, L.upArm * z, L.foreArm * z, m.elS || 1) : null);
      const legs = () => { if (!m.hp || !kn || !m.an) return ""; let t = "";
        if (fullPants) t += cap(m.hp, kn, W(21), W(15), pa, "#1f2544") + cap(kn, m.an, W(15), W(11), pa, "#1f2544");
        else t += cap(m.hp, kn, W(21), W(15), sk) + cap(kn, m.an, W(14), W(10), sk) + cap(m.hp, mid(m.hp, kn, .38), W(22), W(19), pa, "#1b1b24");
        const sv = unit(sub(m.an, kn)), td = m.toe ? unit(sub(m.toe, m.an)) : (fac > 0 ? [sv[1], -sv[0]] : [-sv[1], sv[0]]);
        const heel = sub(m.an, mul(td, 3 * z)), toe = add(m.an, mul(td, 13 * z));
        t += cap(heel, toe, W(10), W(8), m.shoe || (fullPants ? "#3b3e4a" : sk), fullPants ? "#24262e" : SKD); return t; };
      const arms = () => { if (!m.sh || !el || !m.wr) return ""; let t = "";
        if (K) t += cap(m.sh, el, W(11), W(9), sh2, shirtD) + cap(el, mid(el, m.wr, .35), W(9), W(8), sh2, shirtD) + cap(mid(el, m.wr, .3), m.wr, W(7.5), W(6.5), sk);
        else t += cap(m.sh, el, W(9.5), W(8), sk) + cap(el, m.wr, W(8), W(6.5), sk) + cap(m.sh, mid(m.sh, el, .45), W(12), W(10.5), sh2, shirtD);
        const hd = unit(sub(m.wr, el)), hc = add(m.wr, mul(hd, 3.5 * z));
        t += `<ellipse cx="${f(hc[0])}" cy="${f(hc[1])}" rx="${f(5.2 * z)}" ry="${f(3.9 * z)}" transform="rotate(${f(Math.atan2(hd[1], hd[0]) * 180 / Math.PI)} ${f(hc[0])} ${f(hc[1])})" fill="${sk}" stroke="${SKD}" stroke-width="1.1"/>`; return t; };
      return { legs: legs(), arms: arms() }; };
    const F = limb(o.f, true), N = limb(o.n, false);
    const pel = o.pelvis || (o.n && o.f && o.n.hp && o.f.hp ? mid(o.n.hp, o.f.hp) : (o.n || {}).hp), neck = o.neck;
    let torso = "";
    if (o.front && o.n && o.f) { // vu de face / de dos : trapèze épaules – hanches
      const a = o.n.sh, b = o.f.sh, c = o.f.hp, d = o.n.hp;
      torso = P(`M${f(a[0])},${f(a[1] - 4)} L${f(b[0])},${f(b[1] - 4)} L${f(c[0] + Math.sign(c[0] - d[0]) * 4)},${f(c[1])} L${f(d[0] + Math.sign(d[0] - c[0]) * 4)},${f(d[1])}Z`, shirt, shirtD, 1.4) +
        (fullPants ? "" : P(`M${f(c[0] + Math.sign(c[0] - d[0]) * 5)},${f(c[1] - 8)} L${f(d[0] + Math.sign(d[0] - c[0]) * 5)},${f(d[1] - 8)} L${f(d[0] + Math.sign(d[0] - c[0]) * 6)},${f(d[1] + 10)} L${f(c[0] + Math.sign(c[0] - d[0]) * 6)},${f(c[1] + 10)}Z`, pants, "#1b1b24"));
    } else if (neck && pel) {
      torso = cap(neck, pel, W(o.chest || 27), W(o.waist || 25), shirt, shirtD) + (fullPants ? "" : cap(mid(neck, pel, .85), add(pel, mul(unit(sub(pel, neck)), 2)), W(25), W(25), pants, "#1b1b24"));
      if (K) torso += P(`M${f(neck[0])},${f(neck[1])} L${f(mid(neck, pel, .25)[0])},${f(mid(neck, pel, .25)[1])}`, "none", shirtD, 1.3);
    }
    const hd = o.head && neck ? head(o.head, sub(o.head, neck), o.look, { mood: o.mood, hair: o.hair || (K ? "#2f2b3a" : HAIR), grey: o.grey, r: L.head * z }) : "";
    const nk = o.head && neck ? cap(neck, mid(neck, o.head, .55), W(9), W(9), skin) : "";
    return (o.farBehind === false ? "" : F.arms) + F.legs + nk + torso + (o.farBehind === false ? F.arms : "") + N.legs + hd + N.arms;
  };
  function shade(c) { const n = parseInt(c.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, k = .86; return "#" + [r, g, b].map(v => Math.round(v * k).toString(16).padStart(2, "0")).join(""); }
  // tête : c = centre, upv = direction « haut du crâne », look = direction du nez (absent = de face ; "back" ; "top")
  function head(c, upv, look, { mood = "", hair = HAIR, grey = false, r = L.head } = {}) {
    const up = unit(upv), hc = grey ? "#b9b4ad" : hair; let s = C(c[0], c[1], r, SK, SKD);
    if (look === "back") return s + C(c[0], c[1], r + .5, hc, "#2e1f16") + C(c[0] - up[1] * (r + 1), c[1] + up[0] * (r + 1), 2.6, SK, SKD, .8) + C(c[0] + up[1] * (r + 1), c[1] - up[0] * (r + 1), 2.6, SK, SKD, .8);
    if (look === "top") return s + P(`M${f(c[0] - up[1] * r)},${f(c[1] + up[0] * r)} A${r},${r} 0 0 1 ${f(c[0] + up[1] * r)},${f(c[1] - up[0] * r)} Z`, hc) + C(c[0] - up[1] * (r + 1), c[1] + up[0] * (r + 1), 2.4, SKS, SKD, .8) + C(c[0] + up[1] * (r + 1), c[1] - up[0] * (r + 1), 2.4, SKS, SKD, .8);
    if (!look) { // de face
      const rt = [-up[1], up[0]], e1 = add(add(c, mul(rt, 4.5)), mul(up, 1)), e2 = add(add(c, mul(rt, -4.5)), mul(up, 1)), m1 = add(c, mul(up, -5));
      s += P(`M${f(c[0] + rt[0] * r)},${f(c[1] + rt[1] * r)} A${r},${r} 0 0 0 ${f(c[0] - rt[0] * r)},${f(c[1] - rt[1] * r)} Q${f(c[0] + up[0] * 4)},${f(c[1] + up[1] * 4)} ${f(c[0] + rt[0] * r)},${f(c[1] + rt[1] * r)}Z`, hc);
      s += mood === "aie" ? P(`M${f(e1[0] - 2)},${f(e1[1] - 1.5)} l2,1.5 l-2,1.5 M${f(e2[0] + 2)},${f(e2[1] - 1.5)} l-2,1.5 l2,1.5`, "none", "#2f2b3a", 1.3) + C(m1[0], m1[1], 2.2, "#7a2f3a")
        : C(e1[0], e1[1], 1.6, "#2f2b3a") + C(e2[0], e2[1], 1.6, "#2f2b3a") + P(`M${f(m1[0] - 3)},${f(m1[1])} q3,2 6,0`, "none", "#2f2b3a", 1.2);
      return s;
    }
    const lv = unit(look), back = unit(sub(mul(up, .75), mul(lv, .9))), p = [-back[1], back[0]];
    // cheveux : calotte du côté opposé au visage
    { const tb = Math.atan2(back[1], back[0]); let d = ""; for (let i = 0; i <= 12; i++) { const a = tb - Math.PI / 2 - .15 + i * (Math.PI + .3) / 12; d += (i ? "L" : "M") + f(c[0] + Math.cos(a) * r) + "," + f(c[1] + Math.sin(a) * r); } d += `Q${f(c[0] + back[0] * 2)},${f(c[1] + back[1] * 2)} ${f(c[0] + Math.cos(tb - Math.PI / 2 - .15) * r)},${f(c[1] + Math.sin(tb - Math.PI / 2 - .15) * r)}Z`; s += P(d, hc); }
    const eye = add(add(c, mul(lv, 6.5)), mul(up, 2.5)), mo = add(add(c, mul(lv, 7.5)), mul(up, -5)), ear = add(c, mul(lv, -1.5)), nose = add(add(c, mul(lv, r - 1)), mul(up, -.5));
    s += C(nose[0], nose[1], 2.2, SK, SKD, .9) + C(ear[0], ear[1], 2.6, SKS, SKD, .8);
    s += mood === "aie" ? P(`M${f(eye[0] - 2)},${f(eye[1] - 2)} L${f(eye[0] + 1)},${f(eye[1])} L${f(eye[0] - 2)},${f(eye[1] + 2)}`, "none", "#2f2b3a", 1.3) + C(mo[0], mo[1], 2.1, "#7a2f3a")
      : C(eye[0], eye[1], 1.6, "#2f2b3a") + C(mo[0], mo[1], 1.3, "#2f2b3a", "", 0);
    return s + C(c[0] + lv[0] * 3 - up[0] * 3, c[1] + lv[1] * 3 - up[1] * 3, 2.2, "#ff9fc0");
  }
  // ---------- mobilier et accessoires ----------
  const chair = (x, y = 186, w = 46, h = 44, dir = 1) => `<rect x="${x}" y="${y - h}" width="${w}" height="7" rx="3" fill="#c9a27a" stroke="#8c6a48"/><rect x="${x + 3}" y="${y - h + 7}" width="5" height="${h - 7}" fill="#8c6a48"/><rect x="${x + w - 8}" y="${y - h + 7}" width="5" height="${h - 7}" fill="#8c6a48"/>` + (dir ? `<rect x="${dir > 0 ? x - 2 : x + w - 4}" y="${y - h - 40}" width="6" height="42" rx="2" fill="#8c6a48"/>` : "");
  const stool = (x, y = 186, w = 40, h = 40) => `<rect x="${x}" y="${y - h}" width="${w}" height="8" rx="4" fill="#5a6b7f"/><rect x="${x + w / 2 - 3}" y="${y - h + 8}" width="6" height="${h - 12}" fill="#3e4a59"/><rect x="${x + 4}" y="${y - 5}" width="${w - 8}" height="5" rx="2" fill="#3e4a59"/>`;
  const wall = (x = 300) => `<rect x="${x}" y="0" width="${320 - x}" height="186" fill="#e9e4f5"/>`;
  const step = (x, y = 186, w = 60, h = 18) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="3" fill="#a7b4c4" stroke="#6b7a8c"/>`;
  const cushion = (x, y, w = 40, h = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="#f7c873" stroke="#c99a3e"/>`;
  const belt = (a, b, w = 7) => P(`M${f(a[0])},${f(a[1])} L${f(b[0])},${f(b[1])}`, "none", "#6a4fb3", w, 'stroke-linecap="round" opacity=".9"');
  // arc d'angle (goniométrie) : centre c, rayon r, de l'angle a1 à a2 (degrés), étiquette
  const angle = (c, r, a1, a2, label = "", col = "#2f6fb8") => { const p1 = pol(c, r, a1), p2 = pol(c, r, a2), large = Math.abs(a2 - a1) > 180 ? 1 : 0, sw = a2 > a1 ? 1 : 0, pm = pol(c, r + 9, (a1 + a2) / 2);
    return P(`M${f(p1[0])},${f(p1[1])} A${r},${r} 0 ${large} ${sw} ${f(p2[0])},${f(p2[1])}`, "none", col, 1.6) + (label ? T(pm[0], pm[1] + 3, label, 7.5, col) : ""); };
  // flèche courbe de rotation autour de c
  const rotArrow = (c, r, a1, a2, col = "#e5485a") => { const p1 = pol(c, r, a1), p2 = pol(c, r, a2); return P(`M${f(p1[0])},${f(p1[1])} A${r},${r} 0 0 ${a2 > a1 ? 1 : 0} ${f(p2[0])},${f(p2[1])}`, "none", col, 2.4, `marker-end="url(#${col === "#e5485a" ? "kah" : "kahb"})"`); };
  // main du kiné posée (paume), vue de dessus ou de côté : point p, orientation deg
  const palm = (p, deg = 0, fill = "#f6d2b4") => `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${deg})"><ellipse rx="8" ry="6" fill="${fill}" stroke="${SKD}" stroke-width="1.1"/><path d="M6,-4 l7,-1 M7,-1 l8,0 M7,2 l7,1 M5,5 l5,3" stroke="${SKD}" stroke-width="2.6" stroke-linecap="round"/></g>`;
  // pression / poussée : flèches multiples (force) vers p depuis la direction deg
  const push = (p, deg, col = "#e5485a", n = 1) => { let s = ""; for (let i = 0; i < n; i++) { const o = rot([0, (i - (n - 1) / 2) * 7], deg), b = add(p, o), a = pol(b, 22, deg + 180); s += arr(a, pol(b, 4, deg + 180), col); } return s; };
  const hammer = (p, deg = -30) => `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${deg})"><rect x="-2" y="0" width="4" height="30" rx="2" fill="#8a8f99"/><path d="M-9,-6 h18 l-3,8 h-12z" fill="#e5485a" stroke="#9c2a37"/></g>`;
  const pulse = (p, label = "pouls radial") => C(p[0], p[1], 5, "none", "#e5485a", 1.6) + C(p[0], p[1], 9, "none", "#e5485a", 1) + (label ? T(p[0], p[1] - 12, label, 7, "#e5485a") : "");
  const legend = (x, y, lines, col = "#2f2b3a", z = 8.5, a = "start") => lines.map((l, i) => T(x, y + i * (z + 3), l, z, Array.isArray(col) ? col[i] : col, a)).join("");

  // ---------- postures prêtes à l'emploi (à ajuster) : renvoient l'objet à passer à person() ----------
  // merge(base, {n:{...}, f:{...}, ...}) : remplace seulement les champs donnés
  const merge = (b, o = {}) => { const r = Object.assign({}, b, o); r.n = Object.assign({}, b.n, o.n || {}); r.f = Object.assign({}, b.f, o.f || {}); return r; };
  const LEG = () => L.thigh + L.shank, ARM = () => L.upArm + L.foreArm - 1;
  const pose = {
    // debout, vu de côté (dir = 1 : regarde vers la droite) ou de face / de dos (front = true, back = true)
    stand({ x = 160, y = 184, dir = 1, front = false, back = false, lean = 0, kind = "pat", z = 1 } = {}) {
      const lg = LEG() * z, hp = [x, y - lg], nk = add(hp, rot([0, -L.torso * z], lean * dir)), hd = add(nk, rot([0, -14 * z], lean * dir * .6));
      if (front || back) { const w = 11 * z, sw = 14 * z; return { kind, front: true, neck: nk, head: hd, look: back ? "back" : undefined, scale: z,
        n: { sh: [nk[0] - sw, nk[1] + 5 * z], wr: [nk[0] - sw - 5 * z, nk[1] + 50 * z], hp: [x - w / 1.6, hp[1]], an: [x - w / 1.6, y - 2] },
        f: { sh: [nk[0] + sw, nk[1] + 5 * z], wr: [nk[0] + sw + 5 * z, nk[1] + 50 * z], hp: [x + w / 1.6, hp[1]], an: [x + w / 1.6, y - 2] } }; }
      const sh = add(nk, [0, 5 * z]);
      return { kind, neck: nk, head: hd, look: [dir, 0], facing: dir, scale: z,
        n: { sh, wr: add(sh, [4 * dir * z, ARM() * z]), elS: dir, hp: [x + 2 * dir, hp[1]], an: [x + 3 * dir, y - 3], knS: -dir },
        f: { sh: add(sh, [-3 * dir, 1]), wr: add(sh, [-2 * dir * z, ARM() * z]), elS: dir, hp: [x - 2 * dir, hp[1]], an: [x - 4 * dir, y - 3], knS: -dir } };
    },
    // couché sur le dos (DD) vu de côté : hanche en hip, tête du côté dir (-1 : tête à gauche)
    supine({ hip = [150, 128], dir = -1, kind = "pat" } = {}) {
      const nk = [hip[0] + dir * L.torso, hip[1] - 1], hd = [nk[0] + dir * 15, nk[1] - 1], sh = [nk[0] - dir * 4, nk[1] - 3];
      return { kind, neck: nk, head: hd, look: [0, -1], facing: -dir,
        n: { sh, wr: [sh[0] - dir * 44, hip[1] + 2], elS: dir, hp: [hip[0], hip[1]], an: [hip[0] - dir * LEG(), hip[1] + 4] },
        f: { sh: [sh[0], sh[1] + 5], wr: [sh[0] - dir * 46, hip[1] + 5], elS: dir, hp: [hip[0], hip[1] + 4], an: [hip[0] - dir * LEG(), hip[1] + 7] } };
    },
    // couché sur le ventre (DV / procubitus) vu de côté
    prone({ hip = [150, 126], dir = -1, kind = "pat" } = {}) {
      const nk = [hip[0] + dir * L.torso, hip[1] + 1], hd = [nk[0] + dir * 15, nk[1] - 1], sh = [nk[0] - dir * 4, nk[1] + 2];
      return { kind, neck: nk, head: hd, look: [0, 1], facing: dir,
        n: { sh, wr: [sh[0] - dir * 40, hip[1] + 8], elS: -dir, hp: hip, an: [hip[0] - dir * LEG(), hip[1] + 3] },
        f: { sh: [sh[0], sh[1] - 4], wr: [sh[0] - dir * 42, hip[1] + 4], elS: -dir, hp: [hip[0], hip[1] - 4], an: [hip[0] - dir * LEG(), hip[1] - 1] } };
    },
    // assis (sur une table, une chaise) vu de côté : seat = point de la fesse ; pieds à y
    sit({ seat = [150, 130], dir = 1, y = 184, kind = "pat", lean = 0, z = 1 } = {}) {
      const hp = seat, kn = [hp[0] + dir * L.thigh * z, hp[1] - 2], an = [kn[0] + dir * 2, Math.min(y - 3, kn[1] + L.shank * z)];
      const nk = add(hp, rot([0, -L.torso * z], lean * dir)), hd = add(nk, rot([0, -14 * z], lean * dir * .6)), sh = add(nk, [0, 5]);
      return { kind, neck: nk, head: hd, look: [dir, 0], facing: dir, scale: z,
        n: { sh, wr: [hp[0] + dir * 28, hp[1] - 6], elS: dir, hp, kn, an }, f: { sh: add(sh, [-3 * dir, 1]), wr: [hp[0] + dir * 26, hp[1] - 2], elS: dir, hp: add(hp, [-2 * dir, -2]), kn: add(kn, [-2 * dir, -2]), an: add(an, [-3 * dir, 0]) } };
    },
    // couché sur le côté (latérocubitus) vu de face (de devant le patient)
    side({ hip = [150, 122], dir = -1, kind = "pat" } = {}) {
      const nk = [hip[0] + dir * L.torso, hip[1] - 2], hd = [nk[0] + dir * 15, nk[1] - 2], sh = [nk[0] - dir * 3, nk[1]];
      return { kind, neck: nk, head: hd, look: [0, -1], facing: -dir,
        n: { sh, wr: [sh[0] - dir * 30, hip[1] - 8], elS: dir, hp: [hip[0], hip[1] - 3], an: [hip[0] - dir * LEG(), hip[1] - 1] },
        f: { sh: [sh[0], sh[1] + 4], wr: [sh[0] + dir * 4, sh[1] + 30], elS: dir, hp: [hip[0], hip[1] + 4], an: [hip[0] - dir * LEG(), hip[1] + 6] } };
    }
  };
  const KL = { SK, SKD, SKS, HAIR, TEE, TEED, SHORT, BL, BLD, PANT, TBL, f, cap, C, P, T, foot, hand, headSide, headTop, ARROW, arr, bolt, mark, dash, tableSide, tableTop, floor, svg, supineSide, kine, scene,
    add, sub, mul, len, unit, perp, rot, mid, pol, ik, L, person, head, chair, stool, wall, step, cushion, belt, angle, rotArrow, palm, push, hammer, pulse, legend, shade, merge, pose };
  window.KL = KL; window.KINE_SCHEMAS = window.KINE_SCHEMAS || {};
})();
(function () {
  const { SK, SKD, SKS, HAIR, TEE, TEED, SHORT, BL, BLD, PANT, TBL, f, cap, C, P, T, foot, hand, headSide, headTop, ARROW, arr, bolt, mark, dash, tableSide, tableTop, floor, svg, supineSide, kine, scene } = window.KL;
  const S = window.KINE_SCHEMAS;
  // ===== Test de Thomas (original) — diapos p. 84, 85, 87 =====
  { const flexF = { 0: [150, 130], 1: [126, 92], 2: [100, 116] };
    const armL = [[70, 122], [96, 104], [124, 92]], armF = [[70, 130], [100, 112], [128, 96]];
    const F = [flexF[0], flexF[1], flexF[2]];
    const negL = [[150, 130], [206, 133], [260, 134]], posL = [[150, 130], [202, 110], [252, 128]];
    const side = (L, k, ex = "") => svg(scene(kine(222, k[0], k[1]), tableSide() + supineSide({ L, F, armF, armL })) + ex, "Vue de côté");
    const negV = side(negL, [[206, 120], [262, 124]], T(205, 172, "la cuisse reste à plat sur la table", 9, "#2f9a8f"));
    const posV = side(posL, [[202, 100], [262, 118]], dash([206, 124], [206, 138]) + T(212, 133, "distance table – creux poplité", 7.5, "#e5485a", "start") + T(205, 172, "la cuisse « DÉCOLLE » de la table", 9, "#e5485a"));
    // vue de dessus : on voit le genou tenu contre le tronc
    const top = svg(tableTop() + headTop(48, 100) + P("M62,84 H150 Q160,100 150,116 H62 Q54,100 62,84Z", TEE, TEED) + P("M138,84 H160 Q170,100 160,116 H138Z", SHORT) +
      cap([158, 92], [214, 90], 20, 14, SK) + cap([214, 90], [266, 90], 13, 9, SK) + P("M266,84 q12,1 14,6 q-2,5 -14,6z", SK, SKD) +
      `<g opacity=".95">${cap([158, 108], [130, 120], 20, 15, SKS)}${C(128, 122, 9, SKS, SKD)}</g>` + cap([70, 86], [104, 110], 9, 8, SK) + cap([70, 114], [110, 126], 9, 8, SK) + hand([118, 120]) + hand([124, 128]) +
      mark(128, 122, "genou non testé tenu contre le tronc", 0, 28) + mark(214, 90, "MI testé relâché", 0, -18), "Vue de dessus");
    S["hanche-t-thomas"] = { views: [[top, "Position : DD, le patient amène le genou non testé vers le tronc (bassin rétroversé, lordose effacée), le MI testé reste relâché sur la table."], [negV, "Le thérapeute observe la cuisse testée."]],
      res: [["A", negV], ["B", posV]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif (pas de flexion de hanche du côté testé)", "B : positif → hypoextensibilité de l'ilio-psoas ou rétraction capsulo-ligamentaire", "B : positif → contracture du TFL", "B : positif → conflit fémoro-acétabulaire"], ok: [0, 1] },
      tip: "Flexion de l'autre hanche assez prononcée pour rétroverser le bassin et effacer la lordose, mais pas maximale (faux positifs). Objectiver : distance table – creux poplité ou flexion de genou. Pour distinguer droit fémoral et TFL : Thomas modifié (bord de table).", pages: [["2359c18c94", 84], ["2359c18c94", 85], ["2359c18c94", 87]] };
  }
  // ===== Test de Thomas modifié (bord de table) — diapos p. 85, 87 =====
  { const F = [[132, 130], [110, 92], [86, 114]], armL = [[60, 122], [84, 104], [108, 92]], armF = [[60, 130], [88, 112], [112, 96]];
    const tbl = tableSide(14, 160), edge = P("M160,138 v9", "none", "#2f9a8f", 2);
    const sup = (L, mood) => { const y = 130, sh = [52, y - 2], hip = [132, y];
      return cap(F[0], F[1], 20, 14, SKS) + cap(F[1], F[2], 13, 9, SKS) + foot(F[2], 1, false, SKS) + cap(armF[0], armF[1], 9, 8, SKS) + cap(armF[1], armF[2], 8, 7, SKS) + hand(armF[2], SKS) +
        P(`M${sh[0] - 6},${y - 12} H${hip[0] - 2} Q${hip[0] + 10},${y - 10} ${hip[0] + 12},${y} Q${hip[0] + 10},${y + 9} ${hip[0] - 2},${y + 9} H${sh[0] - 6} Q${sh[0] - 14},${y - 2} ${sh[0] - 6},${y - 12}Z`, TEE, TEED) +
        P(`M${hip[0] - 18},${y - 11} H${hip[0] + 4} Q${hip[0] + 18},${y - 8} ${hip[0] + 20},${y + 2} L${hip[0] + 18},${y + 9} H${hip[0] - 18}Z`, SHORT) +
        cap(L[0], L[1], 22, 15, SK) + cap(L[1], L[2], 14, 10, SK) + foot(L[2], 1, false) + cap(armL[0], armL[1], 10, 8, SK) + cap(armL[1], armL[2], 8, 7, SK) + hand(armL[2]) + headSide(28, y - 6, -90, mood); };
    const neg = [[132, 130], [184, 134], [190, 184]], posRF = [[132, 130], [178, 118], [204, 162]], posPsoas = [[132, 130], [180, 112], [186, 162]];
    const v = (L, txt, c, ex = "") => svg(tbl + edge + sup(L) + ex + T(240, 60, txt, 8.5, c), "Vue de côté");
    const A = v(neg, "cuisse horizontale, genou fléchi ~90°", "#2f9a8f"), B = v(posPsoas, "la cuisse se relève (flexion de hanche)", "#e5485a", dash([184, 124], [184, 138])),
      Cc = v(posRF, "le genou s'étend (moins de flexion)", "#e5485a", arr([214, 176], [222, 158]));
    S["hanche-t-thomasmod"] = { views: [[A, "Patient en DD au bord de la table : le talon du MI testé n'est plus soutenu, la gravité fléchit le genou (mise en tension ilio-psoas et droit fémoral)."]],
      res: [["A", A], ["B", B], ["C", Cc]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : flexion de hanche réductible par une extension passive du genou → droit fémoral", "B : flexion de hanche NON réductible par une extension passive du genou → ilio-psoas", "C : extension du genou ; et si on fléchit passivement le genou, la flexion de hanche augmente → droit fémoral", "Abduction + rotation latérale spontanées de hanche → TFL"], ok: [0, 2, 3, 4] },
      tip: "Diapo p. 87 : ilio-psoas si la flexion de hanche n'est pas réductible par une extension passive du genou ; droit fémoral s'il y a un gain d'extension de hanche lors de l'extension passive du genou (ou une majoration de la flexion de hanche en cas de flexion passive du genou) ; une abduction et une rotation latérale spontanées de hanche sont en faveur d'une hypoextensibilité du TFL.", pages: [["2359c18c94", 85], ["2359c18c94", 87]] };
  }
  // ===== FABER / Patrick (hanche) — diapos p. 76, 77 =====
  { const other = [[150, 130], [206, 133], [260, 134]], armL = [[70, 124], [100, 128], [128, 130]], armF = [[70, 132], [100, 134], [126, 134]];
    const fig4 = d => Object.assign([[150, 130], [186, 100 + d], [206, 128]], { up: false });
    const side = (d, mood, ex, kh) => svg(scene(kine(200, kh[0], kh[1]), tableSide() + supineSide({ L: fig4(d), F: other, armF, armL, mood })) + ex, "Vue de côté");
    const top = svg(tableTop() + headTop(48, 100) + P("M62,84 H150 Q160,100 150,116 H62 Q54,100 62,84Z", TEE, TEED) + P("M138,84 H160 Q170,100 160,116 H138Z", SHORT) +
      cap([158, 92], [214, 90], 20, 14, SK) + cap([214, 90], [266, 90], 13, 9, SK) + P("M266,84 q12,1 14,6 q-2,5 -14,6z", SK, SKD) +
      cap([158, 108], [200, 140], 20, 14, SK) + cap([200, 140], [212, 98], 13, 9, SK) + P("M206,94 q10,-4 14,0 q-2,6 -12,6z", SK, SKD) +
      mark(150, 86, "EIAS controlatérale (main fixatrice)", -10, -24) + hand([150, 86], "#f6d2b4") + hand([200, 140], "#f6d2b4") + arr([200, 166], [200, 150]) + T(206, 178, "appui sur le genou vers le sol", 7.5, "#e5485a", "start") +
      T(214, 112, "pied sur l'autre genou (variante)", 7, "#5a6b9a", "start"), "Vue de dessus : flexion – ABD – RE");
    const neg = side(16, "", T(160, 60, "pas de douleur", 9, "#2f9a8f") + arr([186, 66], [186, 92]), [[186, 108], [150, 116]]);
    const posA = side(4, "aie", bolt(160, 124) + T(160, 60, "« aïe ! » dans l'AINE", 9, "#e5485a") + arr([186, 56], [186, 82]), [[186, 96], [150, 116]]);
    const posB = side(4, "aie", bolt(146, 150) + T(160, 60, "« aïe ! » en arrière (fesse / bas du dos)", 9, "#e5485a") + arr([186, 56], [186, 82]), [[186, 96], [150, 116]]);
    S["hanche-t-faber"] = { views: [[top, "Le TM maintient l'EIAS controlatérale d'une main ; de l'autre, il appuie sur le genou vers le sol pour augmenter la rotation externe."]],
      res: [["A", neg], ["B", posA], ["C", posB]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : positif, origine coxo-fémorale (douleur à l'aine)", "C : positif, origine sacro-iliaque / ilio-sacrée (douleur postérieure)", "Positif dès qu'il y a une douleur, quelle qu'elle soit"], ok: [0, 1, 2] },
      tip: "Positif seulement s'il reproduit LA douleur du patient. Spécificité très faible (16 %, sensibilité 69 % : Dreyfuss et al., diapo p. 77).", pages: [["2359c18c94", 76], ["2359c18c94", 77]] };
  }
  // ===== Ober — diapo p. 81 =====
  { // latérocubitus sur le côté sain, vu de côté (de face pour le patient), thérapeute derrière
    const lying = (top, mood) => { const y = 124;
      return cap([150, 128], [206, 132], 20, 14, SKS) + cap([206, 132], [258, 134], 13, 9, SKS) + foot([258, 134], 1, false, SKS) +
        P(`M58,${y - 12} H150 Q164,${y - 6} 164,${y + 4} Q160,${y + 14} 150,${y + 14} H58 Q48,${y + 1} 58,${y - 12}Z`, TEE, TEED) + P(`M134,${y - 12} H152 Q168,${y - 6} 168,${y + 4} Q164,${y + 14} 150,${y + 14} H134Z`, SHORT) +
        cap(top[0], top[1], 22, 15, SK) + cap(top[1], top[2], 14, 10, SK) + foot(top[2], 1, true) + cap([70, 116], [98, 112], 9, 8, SK) + cap([98, 112], [124, 118], 8, 7, SK) + hand([124, 118]) + headSide(36, y - 2, -90, mood); };
    const down = [[152, 118], [204, 126], [204, 98]], up = [[152, 118], [200, 96], [200, 66]];
    const v = (top, txt, c, ex) => { const k = kine(150, [146, 108], [top[1][0] + 2, top[1][1] - 6], { back: false }); return svg(k.b + tableSide() + lying(top) + k.a + ex + T(250, 50, txt, 8.5, c), "Vue de côté (TM derrière le patient)"); };
    const A = v(down, "descend jusqu'au plan de la table", "#2f9a8f", arr([214, 86], [214, 116]));
    const B = v(up, "RESTE en abduction", "#e5485a", dash([206, 104], [206, 130]));
    const pos = v([[152, 118], [208, 104], [208, 74]], "ABD + EXT de hanche, genou fléchi à 90°", "#2f6fb8", mark(152, 118, "grand trochanter", 10, -28, "#c0306a"));
    S["hanche-t-ober"] = { views: [[pos, "Latérocubitus sur le côté sain ; le thérapeute, derrière, maintient FERMEMENT le bassin en position neutre (main crâniale) et amène le MI en ABD + extension, genou fléchi à 90° (la bandelette ilio-tibiale passe sur le grand trochanter), puis le laisse descendre en adduction, hanche tendue."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : contracture / hypoextensibilité du TFL", "Douleur lors de l'abaissement → tendinopathie, faiblesse (cf. drop arm test)", "B : hypoextensibilité de l'ilio-psoas"], ok: [0, 1, 2] },
      tip: "Variante : genou tendu, même procédure. Synthèse TM complète : grosse descente d'un coup = faiblesse.", pages: [["2359c18c94", 81]] };
  }
  // ===== Trendelenburg — diapos p. 32, 33 =====
  { const back = (tilt, sh) => { const x = 160, hipY = 116, d = tilt, hl = [x - 16, hipY + d / 2], hr = [x + 16, hipY - d / 2], shY = 62, GR = "#a9a69c", GRD = "#77746b", NV = "#2f3566", NVD = "#1f2544";
      const sl = [x - 24, shY - sh], sr = [x + 24, shY + sh];
      return `<rect x="118" y="170" width="70" height="16" rx="3" fill="#5c5f66" stroke="#3b3e44"/>` +
        cap(hr, [x + 18, 146], 19, 14, GR, GRD) + cap([x + 18, 146], [x + 18, 167], 14, 12, GR, GRD) + P(`M${x + 9},166 h19 q3,0 3,4 h-22z`, "#2f2b3a") +
        cap(hl, [x - 22, 140 + d], 19, 14, GR, GRD) + cap([x - 22, 140 + d], [x - 30, 156 + d], 14, 12, GR, GRD) + P(`M${x - 38},${156 + d} l14,2 l-2,5 l-13,-2z`, "#2f2b3a") +
        P(`M${sl[0]},${sl[1]} L${sr[0]},${sr[1]} L${hr[0] + 6},${hr[1] - 2} L${hl[0] - 6},${hl[1] - 2}Z`, NV, NVD) +
        P(`M${hl[0] - 8},${hl[1] - 8} L${hr[0] + 8},${hr[1] - 8} L${hr[0] + 8},${hr[1] - 1} L${hl[0] - 8},${hl[1] - 1}Z`, tilt ? "#e5485a" : "#5fc96a", "#1b1b1b", 1.6) +
        cap(sl, [sl[0] - 4, sl[1] + 30], 11, 9, NV, NVD) + hand([sl[0] - 1, sl[1] + 36]) + cap(sr, [sr[0] + 4, sr[1] + 30], 11, 9, NV, NVD) + hand([sr[0] + 1, sr[1] + 36]) +
        P(`M${sl[0] - 3},${sl[1] - 1} L${sr[0] + 3},${sr[1] - 1}`, "none", tilt ? "#5a6b9a" : "none", 1.2, `stroke-dasharray="3 2"`) +
        cap([x, shY - 4], [x, shY - 10], 9, 9, SK, SKD) + C(x - 14, shY - 17, 3, SK, SKD) + C(x + 14, shY - 17, 3, SK, SKD) + C(x, shY - 18, 14, HAIR, "#2e1f16"); };
    const A = svg(back(0, 0) + T(262, 60, "bassin horizontal", 9, "#2f9a8f") + T(262, 74, "(appui sur la jambe droite de l'image)", 7, "#5a6b9a"), "Vue de dos, appui unipodal");
    const B = svg(back(14, 6) + T(262, 60, "le bassin s'incline", 9, "#e5485a") + T(262, 72, "du côté OPPOSÉ à l'appui", 9, "#e5485a") + T(262, 86, "+ épaules inclinées", 7.5, "#5a6b9a") + T(262, 96, "du côté de l'appui", 7.5, "#5a6b9a"), "Vue de dos, appui unipodal");
    S["hanche-t-trendelenburg"] = { views: [[A, "Patient debout, en appui unipodal (puis à la marche) ; on observe le bassin et les épaules de dos."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : insuffisance du moyen et du petit fessier (et TFL) du côté de l'APPUI", "B : insuffisance du moyen fessier du côté du pied LEVÉ", "B : boiterie de Duchenne (coxarthrose)"], ok: [0, 1] },
      tip: "Ne pas confondre avec la boiterie de Duchenne : le patient se penche du côté de l\u2019appui (la ligne gravitaire se rapproche du centre de rotation, le moyen fessier travaille moins). Les arthrosiques utilisent uniquement Duchenne : un patient qui fait un Trendelenburg ne sera jamais un arthrosique.", pages: [["2359c18c94", 32], ["2359c18c94", 33]] };
  }

})();
// ===== groupe hanche =====
// Cabinet du kiné : groupe « hanche » (tests ortho de hanche hors 10-hanche-base.js)
// Textes : fiches ortho (TM Hanche Papalia 2359c18c94, synthèse TM complète 6726f1aeaf) et fiches MSP correspondantes.
(function () {
  const K = window.KL;
  const { SK, SKD, SKS, HAIR, TEE, TEED, SHORT, BL, BLD, PANT, f, cap, C, P, T, foot, hand, headSide, headTop, arr, bolt, mark, dash, tableSide, tableTop, floor, svg,
    supineSide, kine, scene, add, sub, mul, unit, rot, mid, pol, ik, person, head, chair, stool, cushion, belt, angle, rotArrow, palm, push, legend } = K;
  const S = window.KINE_SCHEMAS;
  const DOC = "2359c18c94", GR = "#2f9a8f", RD = "#e5485a", BLU = "#2f6fb8", GRY = "#5a6b9a";
  // ---------- outils propres au groupe ----------
  // jambe vue de côté : hanche h, angle de la cuisse (deg, 0 = vers la droite, négatif = vers le haut), angle de la jambe
  const leg = (h, a1, a2, l1 = 56, l2 = 54) => { const k = pol(h, l1, a1); return [h, k, pol(k, l2, a2)]; };
  const up = l => Object.assign(l, { up: true });
  // tronc + tête vus de dessus (patient DD, tête à gauche), bassin à x = 160
  const topBody = (mood) => headTop(48, 100) + P("M62,82 H150 Q162,100 150,118 H62 Q54,100 62,82Z", TEE, TEED) + P("M136,82 H160 Q172,100 160,118 H136Z", SHORT) +
    cap([72, 84], [110, 78], 9, 8, SK) + cap([72, 116], [110, 122], 9, 8, SK);
  const topLeg = (h, k, a, fill = SK, toe) => { const sv = unit(sub(a, k)), td = toe || sv; return cap(h, k, 20, 14, fill) + cap(k, a, 13, 9, fill) + P(`M${f(a[0])},${f(a[1])} m${f(-sv[1] * 6)},${f(sv[0] * 6)} l${f(td[0] * 13)},${f(td[1] * 13)} l${f(sv[1] * 12)},${f(-sv[0] * 12)} l${f(-td[0] * 13)},${f(-td[1] * 13)}z`, fill, SKD); };
  // pied vu de dessus, orteils vers le haut de l'image (talon en a) : orientation deg (0 = orteils vers le haut)
  const goni = (c, a1, a2, r = 20) => C(c[0], c[1], 5, "#d8dde6", "#6b7a8c", 1.4) + P(`M${f(c[0])},${f(c[1])} L${f(pol(c, r + 16, a1)[0])},${f(pol(c, r + 16, a1)[1])} M${f(c[0])},${f(c[1])} L${f(pol(c, r + 16, a2)[0])},${f(pol(c, r + 16, a2)[1])}`, "none", "#6b7a8c", 3.2);

  // ===== Test complémentaire d'ILMI (hanches 45-60°) — diapo p. 39 =====
  { const Lg = leg([150, 130], -50, 62), Fg = leg([150, 132], -50, 62);
    const side = svg(tableSide() + supineSide({ L: Lg, F: Fg, armL: [[64, 124], [96, 128], [126, 130]], armF: [[64, 130], [96, 134], [124, 134]] }) +
      angle([150, 130], 26, -50, 0, "45-60°") + dash([150, 130], [214, 130], BLU) + mark(Lg[1][0] + 4, Lg[1][1] - 6, "condyles", 18, -16) + dash([186, 80], [300, 80]) + T(270, 74, "même hauteur ?", 8, RD), "Vue de côté");
    // vue depuis les pieds : deux genoux fléchis, une règle posée dessus
    const knees = (dy) => { let s = `<rect x="40" y="150" width="240" height="12" rx="4" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/>` + C(160, 128, 11, SK, SKD) + P("M149,126 a11,11 0 0 1 22,0 q-11,-4 -22,0z", HAIR) +
        P("M128,138 Q160,124 192,138 L196,150 H124Z", TEE, TEED);
      for (const [x, d] of [[132, 0], [188, dy]]) s += cap([x, 150], [x, 80 + d], 24, 26, SK) + C(x, 78 + d, 15, SK, SKD) + P(`M${x - 12},152 q12,-8 24,0 v6 h-24z`, SK, SKD) + mark(x, 72 + d, "", 0, 0);
      return s; };
    const front = svg(knees(0) + P("M108,62 H212", "none", RD, 3) + T(160, 54, "genoux (condyles) à la même hauteur", 8.5, RD) + T(160, 182, "MI gauche", 7.5, GRY) + T(82, 182, "", 7) +
      T(110, 182, "MI droit", 7.5, GRY) , "Vue depuis les pieds");
    S["hanche-t-ilmi"] = { views: [[side, "Patient sur la table, hanches fléchies entre 45 et 60°, pieds à plat : on compare la hauteur des genoux (condyles)."], [front, "Vue depuis les pieds : les deux genoux (condyles) sont à la même hauteur."]],
      q: { t: "Les genoux (condyles) sont à la même hauteur : que conclus-tu ?", o: ["La différence de longueur a une origine tibiale", "La différence de longueur a une origine fémorale", "Il n'y a pas d'inégalité de longueur des membres inférieurs", "Il faut placer des cales sous le pied jusqu'à ce que les EIPS soient à la même hauteur"], ok: [0] },
      tip: "Diapo p. 39 : test complémentaire de l'observation sur la table (symétrie, amyotrophie, inégalité des membres inférieurs) : hanches fléchies entre 45 et 60° ; si les genoux (condyle) sont à la même hauteur, la différence de longueur a une origine tibiale.", pages: [[DOC, 39]] };
  }

  // ===== Score de Beighton — diapos p. 66, 67 =====
  { const hands = (() => { let s = "";
      // auriculaire en hyperextension > 90° (gros plan, main de profil)
      s += cap([24, 132], [84, 128], 20, 17, SK) + P("M82,118 h34 q8,0 8,8 v8 q0,6 -8,6 h-34z", SK, SKD) + cap([122, 126], [142, 130], 7, 6, SK) + cap([120, 132], [140, 138], 7, 6, SK);
      const mcp = [112, 120], tip = pol(mcp, 34, -118); s += cap(mcp, tip, 7, 6, SK) + C(mcp[0], mcp[1], 2, SKD);
      s += cap([160, 58], [tip[0] + 14, tip[1] - 6], 12, 10, BL, BLD) + cap([tip[0] + 14, tip[1] - 6], [tip[0] + 4, tip[1] - 3], 8, 7, "#f6d2b4") + `<ellipse cx="${f(tip[0] + 2)}" cy="${f(tip[1] - 3)}" rx="5" ry="4" fill="#f6d2b4" stroke="${SKD}"/>`;
      s += angle(mcp, 16, -118, 0, "") + T(136, 100, "> 90°", 9, BLU) + T(76, 176, "auriculaire > 90°", 8, RD) + T(76, 187, "(1 point par côté)", 7, GRY);
      // pouce au contact de l'avant-bras
      s += cap([186, 96], [258, 96], 20, 17, SK) + cap([262, 100], [266, 146], 20, 16, SK) + cap([258, 112], [238, 108], 9, 8, SK) + mark(238, 106, "contact", -4, -18) +
        palm([276, 126], 200) + arr([300, 130], [282, 128]) + T(240, 176, "pouce sur l'avant-bras", 8, RD) + T(240, 187, "(1 point par côté)", 7, GRY);
      return svg(s, "Gros plan : doigts et pouce"); })();
    // coude et genou en hyperextension (debout, vu de côté)
    const stand = svg(floor + person({ kind: "pat", neck: [110, 50], head: [112, 36], look: [1, 0], facing: 1,
        n: { sh: [110, 56], el: [136, 66], wr: [160, 58], hp: [112, 106], kn: [104, 146], an: [112, 182], toe: [128, 183] },
        f: { sh: [108, 57], el: [134, 67], wr: [158, 59], hp: [108, 106], kn: [100, 146], an: [107, 182], toe: [123, 183] } }) +
      dash([112, 106], [122, 182], BLU) + T(126, 150, "> 10°", 9, BLU, "start") + dash([110, 56], [170, 52], BLU) + T(170, 74, "> 10°", 9, BLU, "start") +
      T(236, 60, "coudes > 10°", 8.5, RD) + T(236, 72, "(1 point par côté)", 7, GRY) + T(236, 140, "genoux > 10°", 8.5, RD) + T(236, 152, "(1 point par côté)", 7, GRY), "Hyperextension coudes / genoux");
    const bend = svg(floor + person({ kind: "pat", neck: [192, 140], head: [200, 152], look: [.3, 1], facing: 1,
        n: { sh: [190, 138], wr: [206, 181], elS: -1, hp: [150, 104], kn: [150, 143], an: [150, 182], toe: [166, 183] },
        f: { sh: [188, 134], wr: [214, 181], elS: -1, hp: [146, 104], kn: [146, 143], an: [144, 182], toe: [160, 183] } }) +
      mark(214, 184, "paumes au sol", 30, -20) + T(80, 80, "flexion du tronc,", 8.5, RD) + T(80, 92, "genoux tendus", 8.5, RD) + T(80, 106, "(1 point)", 7, GRY), "Flexion du tronc");
    S["hanche-t-beighton"] = { views: [[hands, "Extension des doigts > 90° (1 point de chaque côté) ; mise au contact du pouce et de l'avant-bras."], [stand, "Hyperextension des coudes > 10° ; hyperextension des genoux > 10°."], [bend, "Flexion du tronc, genoux en extension, permettant de toucher facilement le sol avec la paume des mains."]],
      q: { t: "Que retiens-tu du score de Beighton ?", o: ["Score sur 9 : 1 point par côté (doigts, pouce, coude, genou) + 1 point pour la flexion du tronc", "Hypermobilité si score ≥ 4-5 selon l'âge (diapo p. 67)", "14 items cotés de 0 à 4", "Distance pouce-auriculaire"], ok: [0, 1] },
      tip: "Seuil : diapo p. 67 = score égal ou supérieur à 4-5 (selon âge) ; synthèse TM complète = score ≥ 3 ; fiche MSP = laxité si ≥ 5/9. À compléter en cas d'hyperlaxité (syndrome d'hypermobilité articulaire).", pages: [[DOC, 66], [DOC, 67]], msp: ["beighton"] };
  }

  // ===== Élévation active horizontale (signe clinostatique) — diapos p. 69, 70 =====
  { const F = up([[150, 132], [206, 135], [260, 136]]), arms = { armL: [[64, 124], [96, 126], [124, 124]], armF: [[64, 130], [96, 132], [122, 132]] };
    const v = (a, mood, ex) => svg(tableSide() + supineSide(Object.assign({ L: up(leg([150, 130], a, a)), F, mood }, arms)) + ex, "Vue de côté");
    const view = v(-34, "", angle([150, 130], 40, -34, 0, "") + T(206, 106, "< 30° ?", 8, BLU) + arr([262, 74], [254, 56]) + T(280, 90, "le patient lève", 8, RD) + T(280, 100, "activement", 8, RD) + T(160, 176, "jambe tendue", 8.5, GRY));
    const A = v(-36, "", angle([150, 130], 40, -36, 0, "> 30°") + T(220, 34, "décolle et maintient", 9, GR));
    const B = v(-8, "aie", angle([150, 130], 46, -8, 0, "") + arr([236, 104], [240, 124]) + T(200, 50, "ne décolle pas / ne maintient pas", 8.5, RD) + T(200, 62, "à moins de 30°", 8.5, RD));
    S["hanche-t-clino"] = { views: [[view, "Patient en DD : il lève activement la jambe tendue."]], res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif (au-delà de 30°, conservation du maintien)", "B : positif = signe clinostatique (red flag)", "B : hypoextensibilité de l'ilio-psoas", "B : un seul signe suffit toujours à référer l'adulte au médecin"], ok: [0, 1] },
      tip: "Red flag (1er des 3 tests) : consultation médicale si 2 signes chez l'adulte, 1 signe chez l'enfant. TM complète : pas forcément comparatif si une seule hanche est douloureuse.", pages: [[DOC, 69], [DOC, 70]], msp: ["logroll"] };
  }

  // ===== Test de la clé (log roll, Freiberg) — diapos p. 69, 71, 72, 73 =====
  { const Lg = up([[150, 130], [206, 133], [260, 134]]), F = up([[150, 132], [206, 135], [260, 136]]), arms = { armL: [[64, 124], [96, 126], [124, 124]], armF: [[64, 130], [96, 132], [122, 132]] };
    const side = (mood, ex = "") => svg(scene(kine(196, [172, 120], [210, 122]), tableSide() + supineSide(Object.assign({ L: Lg, F, mood }, arms))) + ex, "Vue de côté");
    const view = side("", mark(172, 132, "près de l'aine", -34, 30) + mark(212, 134, "au-dessus du genou", 26, 30) + rotArrow([190, 128], 16, 200, 340));
    // vue inférieure : coupe de la cuisse / pied, depuis le bout de la table
    const sole = (x, deg, fill, st) => `<g transform="rotate(${deg} ${x} 140)">${P(`M${x - 9},142 q-5,-36 4,-56 q6,-8 12,0 q8,20 2,56z`, fill, st)}${C(x + 2, 136, 7, fill, st)}</g>`;
    const bot = svg(`<rect x="30" y="146" width="260" height="12" rx="4" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/>` + C(110, 128, 18, SKS, SKD) + C(206, 128, 18, SK, SKD) +
      sole(110, 0, SKS, SKD) + sole(206, -32, "#ffd6dc", RD) + sole(206, 32, "#dbe8ff", BLU) + sole(206, 0, SK, SKD) + rotArrow([206, 136], 58, -90, -122) + rotArrow([206, 136], 58, -90, -58, BLU) +
      T(160, 62, "RI", 10, RD) + T(256, 62, "RE", 10, BLU) + T(110, 176, "MI droit (non testé)", 7.5, GRY) + T(206, 176, "MI gauche testé : RE / RI max.", 7.5, GRY) +
      T(160, 192, "puis relâchement : retour élastique ?", 7.5, GRY), "Vue depuis les pieds");
    const A = side("", rotArrow([190, 128], 16, 200, 340) + T(248, 40, "retour élastique,", 8.5, GR) + T(248, 52, "pas de douleur", 8.5, GR));
    const B = side("aie", rotArrow([190, 128], 16, 200, 340) + bolt(150, 116) + T(248, 40, "« aïe ! » dans l'aine", 8.5, RD) + T(248, 52, "en RM et en RL", 8.5, RD));
    const Cc = side("aie", rotArrow([190, 128], 16, 200, 340) + bolt(150, 116) + T(248, 40, "click ou ressaut", 8.5, RD) + T(248, 52, "douloureux", 8.5, RD));
    S["hanche-t-logroll"] = { views: [[view, "DD jambes tendues ; une main sur la cuisse (près de l'aine), l'autre au-dessus du genou, pas sur le pied (erreur par laxité, valgus / varus de cheville)."], [bot, "Mouvements de RE / RI maximales puis relâchement pour observer le retour élastique ; d'un côté puis de l'autre."]],
      res: [["A", A], ["B", B], ["C", Cc]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : positif (D+ lors des rotations médiale et latérale) → red flag", "C : click ou ressaut douloureux → pathologie du labrum", "Il vaut mieux tenir le pied pour un plus grand bras de levier"], ok: [0, 1, 2] },
      tip: "Red flag (2e test) : médecin si 2 signes chez l'adulte, 1 chez l'enfant. Main caudale sur le pied = risque d'erreur augmenté (laxité, valgus ou varus de cheville). TM complète : fixation en RE possible par les pelvi-trochantériens (piriforme) + moyen fessier.", pages: [[DOC, 69], [DOC, 71], [DOC, 72], [DOC, 73]], msp: ["logroll"] };
  }

  // ===== Flexion croisée — diapos p. 69, 74 =====
  { const F = up([[150, 132], [206, 135], [260, 136]]), arms = { armL: [[64, 124], [96, 126], [124, 124]], armF: [[64, 130], [96, 132], [122, 132]] };
    const Lg = leg([150, 130], -112, -10);
    const side = (mood, ex = "") => svg(scene(kine(170, [Lg[1][0] + 4, Lg[1][1] - 6], [Lg[1][0] + 16, Lg[1][1] + 4]), tableSide() + supineSide(Object.assign({ L: Lg, F, mood }, arms))) + ex, "Vue de côté");
    const view = side("", arr([100, 40], [84, 56]) + T(70, 34, "vers l'épaule opposée", 8, RD));
    // vue de dessus : le genou est amené en flexion + adduction vers l'autre hanche
    const top = svg(tableTop() + topBody() + topLeg([160, 90], [214, 88], [266, 88]) + headTop(48, 100) + dash([60, 88], [290, 88], BLU) + T(240, 80, "aplomb de l'autre hanche", 7.5, BLU) +
      topLeg([154, 110], [128, 80], [182, 76], SK, [0, -1]) + palm([128, 74], 250) + arr([128, 132], [128, 104]) + mark(154, 110, "hanche testée", 30, 34) +
      T(132, 176, "flexion + adduction : le genou va vers l'autre hanche", 8, RD), "Vue de dessus");
    const A = side("", T(240, 46, "pas de douleur,", 8.5, GR) + T(240, 58, "dépasse l'aplomb", 8.5, GR) + T(240, 70, "de l'autre hanche", 8.5, GR));
    const B = side("aie", bolt(150, 118) + T(240, 46, "« aïe ! » : douleur", 8.5, RD) + T(240, 58, "n'arrive pas à l'aplomb", 8.5, RD) + T(240, 70, "de l'autre hanche", 8.5, RD));
    S["hanche-t-flexcroisee"] = { views: [[view, "DD : le TM amène la hanche en flexion + adduction (genou vers l'épaule opposée)."], [top, "Vue de dessus : on regarde jusqu'où va le genou par rapport à l'aplomb de l'autre hanche."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : D+ = red flag (3e test)", "Ne pas arriver à l'aplomb de l'autre hanche → conflit ou coxarthrose", "Impossible de dépasser la zone 1 → limitation fonctionnelle ; limitation en zones 2 et 3 → pathologie organique importante (pédiatrie) ou ostéonécrose (adulte)", "B : hypoextensibilité du TFL"], ok: [0, 1, 2, 3] },
      tip: "Red flags : élévation active (signe clinostatique), test de la clé, flexion croisée → consultation médicale si 2 signes chez l'adulte, 1 signe chez l'enfant. Les zones 1-2-3 viennent de la synthèse TM complète (non dessinées : leurs limites ne sont pas décrites).", pages: [[DOC, 69], [DOC, 74]], msp: ["logroll"] };
  }

  const { merge, pose, hammer } = K;
  // ===================== SUITE DU GROUPE (tests restants) =====================
  const Tl = (y, t, z, c) => T(10, y, t, z, c, "start");
  const ARMS = { armL: [[64, 124], [96, 126], [124, 124]], armF: [[64, 130], [96, 132], [122, 132]] };
  const FX = () => up([[150, 132], [206, 135], [260, 136]]);
  const supSc = (Lg, o = {}) => scene(kine(o.kx || 196, o.hl || [150, 100], o.hr || [210, 110]), tableSide() + supineSide(Object.assign({ L: Lg, F: o.F || FX(), mood: o.mood }, ARMS))) + (o.ex || "");
  const topV = (inner, lab = "Vue de dessus") => svg(tableTop() + topBody() + inner, lab);
  const otherLeg = () => topLeg([160, 90], [214, 88], [266, 88]);
  const flexL = a => leg([150, 130], -a, -a + 85);
  const optsFlex = (a, extra = {}) => { const Lg = flexL(a); return supSc(Lg, Object.assign({ kx: 214, hl: [Lg[1][0] + 4, Lg[1][1] - 4], hr: [Lg[2][0] - 2, Lg[2][1] + 2] }, extra)); };
  // patient en décubitus latéral vu de face, jambe du dessus à l'angle d'abduction ab (deg), tête à gauche
  const sideLy = (ab = 0, o = {}) => { const hip = [150, 120], an = pol(hip, 92, -ab);
    const base = merge(pose.side({ hip, dir: -1 }), { mood: o.mood, n: { an, kn: mid(hip, an, .5), hp: hip, wr: [118, 100] }, f: { hp: [150, 126], an: [196, 136], kn: [176, 134] } });
    return person(base); };
  const sideTbl = tableSide(14, 306, 140);
  // personnage debout de face
  const frontPat = (o = {}) => { const x = 160, b = pose.stand({ x, y: 184, front: true });
    return person(merge(b, { mood: o.mood, n: o.n || {}, f: o.f || {} })); };

  // ===== FADIR — diapos p. 78, 79, 80 =====
  { const L90 = leg([150, 130], -95, -5), L60 = leg([150, 130], -60, 5);
    const sd = (Lg, ex = "", mood) => svg(supSc(Lg, { kx: 206, mood, hl: [Lg[1][0] + 4, Lg[1][1] - 4], hr: [Lg[2][0] - 2, Lg[2][1] - 2], ex }), "Vue de côté");
    const v90 = sd(L90, angle([150, 130], 26, -95, 0, "90°") + Tl(40, "90° → CFA ?", 9, RD) + arr([196, 60], [150, 62], RD));
    const v60 = sd(L60, angle([150, 130], 26, -60, 0, "60°") + Tl(40, "60° → piriforme ?", 9, RD));
    const top = topV(otherLeg() + headTop(48, 100) + dash([60, 88], [290, 88], BLU) + topLeg([154, 110], [146, 92], [192, 130], SK, [1, 1]) + palm([146, 86], 250) + palm([196, 134], 20) + arr([160, 150], [188, 142], RD, 8) + arr([128, 74], [128, 96], RD) +
      mark(154, 110, "hanche testée", -34, 26) + T(200, 164, "RI : le pied part en dehors", 8, RD, "start") + T(128, 64, "ADD", 8, RD), "Vue de dessus");
    const A = sd(L90, Tl(40, "pas de douleur", 9, GR));
    const B = sd(L90, bolt(138, 120, 1.3) + Tl(40, "D+ antérieure : pli de l'aine", 8.5, RD) + Tl(52, "→ CFA / labrum", 8.5, RD), "aie");
    const Cc = sd(L60, bolt(166, 122, 1.3) + arr([176, 134], [214, 154], RD) + Tl(40, "D+ postérieure : fesse,", 8.5, RD) + Tl(52, "irradiation → piriforme / sciatique", 8, RD), "aie");
    S["hanche-t-fadir"] = { views: [[v90, "DD ; le TM amène le MI testé en flexion-ADD-RI, genou fléchi ; le patient localise la douleur. Angle : 90° → CFA ? ; 60° → piriforme ?"], [v60, "Même geste avec 60° de flexion : le degré de flexion influence l'étirement du piriforme."], [top, "Vue de dessus : genou vers l'autre hanche (ADD), pied en dehors (RI)."]],
      res: [["A", A], ["B", B], ["C", Cc]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : D+ antérieure (pli de l'aine) → CFA ou lésion du labrum", "C : D+ postérieure (piriforme, irradiation) → nerf sciatique ou syndrome du piriforme", "B : D+ antérieure → syndrome du piriforme", "Le test a une très bonne spécificité pour le CFA"], ok: [0, 1, 2] },
      tip: "Mauvaise spécificité pour le CFA (9 %) ; faux positifs : déficit de flexion, sport exigeant pour les MI, sexe masculin. Plus intéressant pour le sciatique / piriforme. Sous 60° le piriforme est rotateur latéral (TM complète).", pages: [[DOC, 78], [DOC, 79], [DOC, 80]], msp: ["fadir"] };
  }

  // ===== Test de Noble (et compression de la BIT) — diapo p. 9 ; TM complète ; MSP =====
  { const dl = (ab, ex = "", mood) => svg(sideTbl + sideLy(ab, { mood }) + ex, "Décubitus latéral");
    // DD, hanche et genou fléchis à 90° (fiche MSP) : le kiné, au bord de la table, tient la cheville d'une main et pose le pouce sur le condyle fémoral latéral
    const dd = (Lg, { mood, ex = "", hl, hr } = {}) => svg(supSc(Lg, { kx: 232, mood, hl: hl || [Lg[1][0] + 2, Lg[1][1] - 2], hr: hr || [Lg[2][0] + 2, Lg[2][1] - 4] }) + ex, "Décubitus dorsal");
    const L90 = leg([150, 130], -90, 0);
    const view = dd(L90, { ex: mark(L90[1][0], L90[1][1] - 4, "condyle fémoral latéral", -20, -22) + rotArrow([150, 74], 50, 5, 70, RD) + T(134, 100, "flexion-extension", 8, RD, "end") + T(134, 110, "du genou", 8, RD, "end") });
    // gros plan : vue de côté du genou à 90°, pouce sur le condyle latéral, bandelette ilio-tibiale
    const close = () => { const k = [130, 118], h = [130, 36], an = [214, 118];
      return svg(cap(h, k, 50, 38, SK) + cap(k, an, 36, 26, SK) + P("M118,40 Q122,90 124,112", "none", "#d0557a", 3.2) +
        C(130, 116, 9, "#fbf3df", "#a8946c", 1.2) + cap([232, 40], [190, 70], 16, 14, BL, BLD) + cap([190, 70], [136, 112], 8, 8, SK) + C(135, 113, 5, SK, SKD) +
        arr([176, 86], [146, 106]) + T(188, 92, "compression de la BIT", 7.5, RD, "start") + mark(130, 130, "condyle fémoral latéral", -10, 20) + T(96, 70, "BIT", 8, "#d0557a", "end") +
        rotArrow([130, 118], 70, -5, 40, RD) + T(206, 160, "flexion-extension", 7.5, RD, "middle"), "Gros plan : genou à 90°"); };
    const A = dd(leg([150, 130], -90, 0), { ex: Tl(40, "pas de douleur", 8.5, GR) });
    const B = dl(32, arr([236, 120], [236, 90], RD) + Tl(60, "la jambe se relève toute seule", 8.5, RD) + Tl(72, "(manque d'extensibilité)", 8, RD), "aie");
    const Cc = dd(leg([150, 130], -90, -30), { mood: "aie", ex: bolt(160, 80, 1.1) + Tl(40, "D+ latérale familière", 8.5, RD) + Tl(52, "vers 20-30° de flexion", 8.5, RD) });
    S["hanche-t-noble"] = { views: [[view, "Version de la fiche MSP : patient sur le dos (DD), hanche et genou à 90° ; le kiné comprime la bandelette à hauteur de l'interligne ; le patient fait des flexions-extensions du genou."], [close(), "Gros plan : compression de la bandelette au-dessus de l'épicondyle latéral (pouce sur le condyle fémoral latéral)."]],
      res: [["A", A], ["B", B], ["C", Cc]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : positif si la jambe se relève toute seule (manque d'extensibilité)", "C : douleur latérale familière à 20-30° de flexion → syndrome de la bandelette ilio-tibiale", "Test d'une instabilité de la symphyse pubienne", "Test de la bandelette à associer au test de Renne (fonctionnel, en charge)"], ok: [0, 1, 2, 4] },
      tip: "Cité avec Rennes pour les tendinopathies ITB / TFL (diapo p. 9). Description issue de la synthèse TM complète ; angle d'apparition indicatif (fiche MSP). Variante « modifiée » : décubitus latéral, hanche en extension.", pages: [[DOC, 9]], msp: ["sp_noble"] };
  }

  // ===== Hile Reese adapté au moyen fessier — TM complète =====
  { const dl = (ab, ex = "", mood) => svg(sideTbl + sideLy(ab, { mood }) + ex, "Décubitus latéral (de face)");
    const el = (ab) => { const k = pol([150, 120], 46, -ab), a = pol([150, 120], 92, -ab); return P(`M${f(k[0])},${f(k[1])} L${f(k[0] + 4)},${f(k[1] + 40)}`, "none", "#6a4fb3", 3); };
    const view = dl(35, arr([196, 90], [196, 60], RD) + el(35) + T(150, 34, "ABD de hanche × 20 répétitions", 8.5, GR) + Tl(76, "élastique ou lest", 8, "#6a4fb3") + angle([150, 120], 30, -35, 0, ""));
    const A = dl(35, T(160, 34, "côté sain : 20 répétitions", 9, GR) + T(160, 46, "réalisées sans difficulté", 8.5, GR));
    const B = dl(14, T(160, 34, "côté testé : difficulté", 9, RD) + T(160, 46, "≥ 30 % de différence = déficit", 8.5, RD) + arr([236, 90], [236, 108], RD), "aie");
    S["hanche-t-hilereese"] = { views: [[view, "DL, ABD de hanche : évaluer la difficulté au bout de 20 répétitions ; si trop facile, lester ou élastique (genou ou cheville, identique d'une fois à l'autre)."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : pas de déficit du moyen fessier", "B : 30 % de différence entre les côtés → déficit du moyen fessier", "Il faut comparer les deux côtés à conditions identiques", "Le test se fait en DD, adduction contre résistance"], ok: [0, 1, 2] },
      tip: "TM complète : « la meilleure solution » pour tester une faiblesse du moyen fessier ; si trop facile, lester, élastique ou se mettre en unipodal sur la jambe saine. 30 % de différence = déficit, à conditions identiques. Le test de Rennes est peu spécifique ; l'appui unipodal est impossible chez l'arthrosique (douleur = disjoncteur).", pages: [], msp: [] };
  }

  // ===== Testing musculaire contre résistance (tableau 13) — TM complète =====
  { const tb = `<rect x="14" y="138" width="292" height="9" rx="3" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/>`;
    const quad = (() => { const Lg = leg([150, 130], -22, -22); return svg(supSc(Lg, { kx: 214, hl: [196, 92], hr: [226, 96] }) + push([204, 82], 90, RD) + arr([200, 112], [200, 96], RD) + Tl(36, "quadriceps : DD, jambe tendue", 8, GRY) + Tl(48, "élevée contre résistance", 8, GRY) , "Quadriceps"); })();
    const adduct = svg(topV(`<rect x="152" y="70" width="14" height="50" rx="6" fill="#6a4fb3" opacity="0"/>` + topLeg([160, 88], [200, 82], [250, 82]) + topLeg([160, 112], [200, 118], [250, 118]) + headTop(48, 100) + palm([200, 100], 0) + arr([190, 62], [190, 80], RD) + arr([190, 138], [190, 120], RD) + T(160, 176, "adducteurs : DD genoux à 90° serrés", 8, GRY) + T(160, 188, "(le TM tente d'écarter les genoux)", 8, GRY)), "Adducteurs (vue de dessus)");
    const psoas = (() => { const st = sideTbl; const pa = pose.sit({ seat: [150, 130], dir: 1, y: 184 }); const m = merge(pa, { n: { kn: [186, 112], an: [190, 150], hp: [150, 130] }, f: { kn: [184, 114], an: [188, 152], hp: [148, 128] } });
      return svg(`<rect x="60" y="138" width="170" height="9" rx="3" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/><rect x="70" y="147" width="7" height="40" fill="#5a6b7f"/><rect x="215" y="147" width="7" height="40" fill="#5a6b7f"/>` + floor + person(m) + palm([198, 100], 0) + push([194, 82], 90, RD) + arr([180, 130], [184, 116], RD) + T(250, 60, "psoas : assis,", 8, GRY) + T(250, 72, "élévation du genou", 8, GRY), "Psoas (assis)"); })();
    const prone = (() => { const hip = [150, 126], an = pol(hip, 92, -4), b = pose.prone({ hip, dir: -1 }); const m = merge(b, { n: { an: [hip[0] + 40, hip[1] - 50], kn: [hip[0] + 56, hip[1] + 2], hp: hip }, f: {} });
      const kn = [hip[0] + 40, hip[1] + 4], a2 = [kn[0] + 4, kn[1] - 48];
      return svg(tb + person(merge(b, { n: { hp: hip, kn: kn, an: a2 }, f: { hp: [hip[0], hip[1] - 4], kn: [kn[0], kn[1] - 4], an: [a2[0], a2[1] - 4] } })) + palm([a2[0] + 6, a2[1] - 4], 0) + push([a2[0] + 8, a2[1] - 6], 0, RD) + arr([a2[0] - 16, a2[1] + 10], [a2[0] - 16, a2[1] - 4], RD) + T(226, 40, "IJ : DV, genou à 90°, flexion", 8, GRY) + T(226, 52, "contre résistance (grand fessier :", 8, GRY) + T(226, 64, "même position, extension)", 8, GRY), "Ischio-jambiers / grand fessier"); })();
    const moy = svg(sideTbl + sideLy(30) + palm([188, 76], 90) + push([188, 72], 90, RD) + arr([200, 100], [200, 84], RD) + T(160, 34, "moyen fessier : DL, ABD contre résistance", 8.5, GRY), "Moyen fessier");
    S["hanche-t-musc"] = { views: [[quad, "Quadriceps : DD, élévation de la jambe tendue contre résistance."], [psoas, "Psoas : assis, élévation du genou contre résistance."], [adduct, "Adducteurs : DD, genoux à 90° serrés."], [prone, "IJ : DV, genou à 90°, flexion contre résistance (pied en RI : ST / SM ; pied en RE : BF). Grand fessier : DV, genou à 90°, extension."], [moy, "Moyen fessier : DL, ABD contre résistance."]],
      q: { t: "Quand le testing musculaire est-il positif ?", o: ["Si une douleur est déclenchée", "Si le patient est en DV avec le genou à 90° pour tester les IJ", "Pour le moyen fessier, le patient est en DL et fait une ABD", "Pour le psoas, le patient est en DD, jambe tendue"], ok: [0, 1, 2] },
      tip: "TM complète (tableau 13) : positif si une douleur est déclenchée. IJ : pied en RI = ST / SM ; pied en RE = BF.", pages: [], msp: [] };
  }

  // ===== Tests de conflit et de labrum — TM complète (tableaux 14-15) =====
  { const sd = (Lg, ex, mood, o = {}) => svg(supSc(Lg, Object.assign({ kx: 206, mood, hl: [Lg[1][0] + 4, Lg[1][1] - 4], hr: [Lg[2][0] - 2, Lg[2][1] - 2], ex }, o)), "Vue de côté");
    const L90 = leg([150, 130], -95, -5);
    const dynRE = topV(otherLeg() + headTop(48, 100) + topLeg([154, 110], [172, 138], [150, 108], SK, [-1, -1]) + arr([186, 150], [214, 160], RD) + arr([140, 112], [128, 100], RD, -10) + mark(154, 110, "hanche testée", -34, 26) + Tl(172, "RE + ABD : le genou s'ouvre en dehors", 8, RD), "Vue de dessus : arc de RE + ABD");
    const dynRI = topV(otherLeg() + headTop(48, 100) + topLeg([154, 110], [146, 92], [192, 130], SK, [1, 1]) + arr([128, 74], [128, 96], RD) + arr([200, 150], [212, 140], RD) + Tl(172, "RI + ADD : le genou va vers l'autre hanche", 8, RD), "Vue de dessus : arc de RI + ADD");
    const dist = (() => { const Lg = leg([150, 130], -30, -30); return svg(supSc(Lg, { kx: 214, hl: [198, 90], hr: [226, 100] }) + angle([150, 130], 28, -30, 0, "ABD 30°") + arr([226, 122], [262, 122], RD) + Tl(36, "ABD 30° puis distraction axiale", 8.5, GRY) + Tl(48, "→ la D+ diminue : pathologie intra-articulaire", 8, GRY), "Distraction fovéale"); })();
    const mc = sd(L90, angle([150, 130], 26, -95, 0, "flexion max") + arr([186, 56], [210, 90], RD, 10) + Tl(36, "Mc Carthy : flexion max-ADD-RI", 8.5, GRY) + Tl(48, "puis flexion max-ABD-RE, vers l'extension", 8.5, GRY));
    const A = sd(L90, Tl(36, "pas de douleur sur tout l'arc", 9, GR));
    const B = sd(L90, bolt(138, 120, 1.3) + Tl(36, "D+ pendant l'arc de RE + ABD,", 8.5, RD) + Tl(48, "de RI + ADD ou Mc Carthy", 8.5, RD) + Tl(60, "→ CFA / lésion labrale", 8.5, RD), "aie");
    const Cc = dist.replace('ABD 30° puis distraction axiale', 'après la distraction : la D+ DIMINUE').replace('→ la D+ diminue : pathologie intra-articulaire', '→ pathologie intra-articulaire').replace('Distraction fovéale', 'Distraction : D+ diminuée');
    S["hanche-t-conflit"] = { views: [[dynRE, "Test dynamique en RE : DD, hanche controlatérale à 90°, hanche testée à 90° puis arc de RE + ABD."], [dynRI, "Test dynamique en RI : arc de RI + ADD ; flexion-ADD-RI : même interprétation."], [dist, "Distraction fovéale : ABD 30° puis distraction axiale."], [mc, "Mc Carthy : flexion max-ADD-RI vers extension, puis flexion max-ABD-RE vers extension."]],
      res: [["A", A], ["B", B], ["C", Cc]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : D+ lors des tests dynamiques → CFA / lésion labrale", "Mc Carthy : D+ → lésion labrale", "C : diminution de la D+ à la distraction fovéale → pathologie intra-articulaire", "C : la D+ augmente à la distraction → pathologie intra-articulaire"], ok: [0, 1, 2, 3] },
      tip: "TM complète (tableaux 14-15). Distraction fovéale : c'est la DIMINUTION de la D+ qui indique une pathologie intra-articulaire.", pages: [], msp: [] };
  }

  // ===== Tests des ressauts, du psoas, trochantérite — TM complète (tableau 15) =====
  { const tb = `<rect x="14" y="138" width="292" height="9" rx="3" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/>`;
    const Lf = leg([150, 130], -95, -5), Le = [[150, 130], [206, 133], [260, 134]];
    const ress = svg(supSc(Lf, { kx: 214, hl: [Lf[1][0] + 4, Lf[1][1] - 4], hr: [Lf[2][0] - 2, Lf[2][1] - 2] }) + arr([200, 60], [236, 100], RD, 12) + mark(128, 112, "éminence pectinée", -10, -30) + Tl(36, "DD, départ en flexion :", 8.5, GRY) + Tl(48, "extension active, ressaut du psoas", 8.5, GRY), "Ressaut du psoas");
    const pa = pose.sit({ seat: [110, 130], dir: 1, y: 184 });
    const sit = svg(`<rect x="60" y="138" width="110" height="9" rx="3" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/><rect x="70" y="147" width="7" height="40" fill="#5a6b7f"/><rect x="150" y="147" width="7" height="40" fill="#5a6b7f"/>` + floor + person(merge(pa, { n: { kn: [148, 128], an: [152, 168] }, f: { kn: [146, 130], an: [150, 170] } })) + arr([200, 150], [200, 70], RD) + Tl(36, "test du psoas : assis → debout,", 8.5, GRY) + Tl(48, "douloureux = tendinopathie", 8.5, GRY), "Test du psoas");
    const dl = svg(sideTbl + sideLy(30) + arr([196, 70], [196, 96], RD) + arr([210, 96], [210, 70], RD) + mark(148, 112, "trochanter", -20, -24) + Tl(30, "TFL : isométrique ADD-RI vers RE-ABD,", 8, GRY) + Tl(42, "ressaut sur le bord postérieur du trochanter", 8, GRY) + Tl(54, "trochantérite : isométrique ABD vers ADD", 8, GRY), "TFL / trochantérite");
    S["hanche-t-ressauts"] = { views: [[ress, "Ressaut du psoas : DD, départ en flexion, extension active : passage sur l'éminence pectinée."], [sit, "Test du psoas : assis → debout douloureux = tendinopathie."], [dl, "TFL : isométrique ADD-RI vers RE-ABD (ressaut sur le bord postérieur du trochanter, indolore sauf bursite) ; test trochantérite : isométrique ABD vers ADD, D+."]],
      q: { t: "Que conclus-tu ?", o: ["Ressaut du psoas : passage du tendon sur l'éminence pectinée en extension active depuis la flexion", "Test psoas : assis → debout douloureux = tendinopathie", "TFL : ressaut sur le bord postérieur du trochanter, indolore sauf bursite", "Trochantérite : isométrique ABD vers ADD, D+", "Test psoas : douleur en DV, extension passive"], ok: [0, 1, 2, 3] },
      tip: "TM complète (tableau 15).", pages: [], msp: [] };
  }

  // ===== Signe de Rennes — diapo p. 9 ; TM complète ; MSP =====
  { const fp = (o, ex = "", mood) => svg(floor + frontPat(Object.assign({ mood }, o)) + ex, "Vue de face");
    const un = { f: { hp: [167, 112], kn: [172, 138], an: [160, 160] }, n: { hp: [153, 112], kn: [153, 150], an: [153, 182] } };
    const val = { f: { hp: [167, 112], kn: [172, 138], an: [160, 160] }, n: { hp: [153, 112], kn: [170, 150], an: [153, 182] } };
    const dev = fp(un, dash([153, 112], [153, 182], BLU) + Tl(36, "squat unipodal :", 8.5, GRY) + Tl(48, "le genou reste dans l'axe ?", 8.5, GRY) + Tl(60, "3 squats, comparer", 8, GRY));
    const pose2 = pose.stand({ x: 160, y: 184, dir: 1 }), sd = merge(pose2, { n: { hp: [162, 106], kn: [186, 142], an: [162, 182], toe: [176, 182] }, f: { hp: [158, 106], kn: [150, 130], an: [136, 148] } });
    const side = svg(floor + person(sd) + mark(187, 142, "condyle latéral", 20, 24) + arr([230, 160], [230, 130], RD) + arr([244, 130], [244, 160], RD) + Tl(36, "appui unipodal,", 8.5, GRY) + Tl(48, "flexion-extension du genou", 8, GRY) + Tl(60, "(≈ 30-40°), pied en RM", 8, GRY), "Vue de côté : flexions-extensions de genou");
    const A = fp(un, dash([153, 112], [153, 182], BLU) + Tl(36, "le genou reste", 9, GR) + Tl(48, "dans l'axe", 9, GR));
    const B = fp(val, dash([153, 112], [153, 182], BLU) + arr([190, 150], [166, 150], RD) + Tl(36, "le genou part", 9, RD) + Tl(48, "en dedans : flagrant", 9, RD), "aie");
    const Cc = svg(floor + person(sd) + bolt(190, 134, 1.2) + Tl(36, "D+ latérale du genou", 9, RD) + Tl(48, "= essuie-glace", 9, RD) + Tl(60, "(ITB, TFL)", 8, RD), "Flexions-extensions : D+");
    S["hanche-t-rennes"] = { views: [[dev, "Squat unipodal avec maintien, sans déhancher ; regarder si le genou reste dans l'axe ; comparer."], [side, "Version tableau 15 / MSP : flexions-extensions de genou en unipodal, pied en RM ; douleur latérale au contact du condyle externe."]],
      res: [["A", A], ["B", B], ["C", Cc]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : le genou part de façon flagrante → test positif", "C : D+ latérale du genou → syndrome de l'essuie-glace", "C : test de coxarthrose", "Tendinopathies de la bandelette ilio-tibiale / TFL"], ok: [0, 1, 2, 4] },
      tip: "Deux descriptions différentes dans la synthèse (squat unipodal / flexions-extensions du genou). Cité avec Noble pour les tendinopathies ITB / TFL (diapo p. 9). Le test de Rennes est peu spécifique.", pages: [[DOC, 9]], msp: ["rennes"] };
  }

  // ===== Coxarthrose : 90° flexion + ABD 45° et 4P — diapo p. 75 =====
  { const Lg = flexL(90);
    const sd = (ex, mood) => svg(supSc(Lg, { kx: 214, mood, hl: [Lg[1][0] + 2, Lg[1][1] - 4], hr: [Lg[2][0] + 2, Lg[2][1] - 2] }) + ex, "Vue de côté");
    const view = sd(push([Lg[1][0], Lg[1][1] - 6], 90, RD, 1) .replace(/./, m => m) + Tl(36, "4P : compression dans l'axe du fémur", 8.5, GRY));
    const top = topV(otherLeg() + headTop(48, 100) + topLeg([154, 110], [168, 140], [150, 150], SK, [0, 1]) + angle([156, 108], 34, 0, 45, "ABD 45°") + arr([172, 146], [158, 134], RD) + Tl(172, "hanche à 90° de flexion + ABD 45°", 8, RD), "Vue de dessus : ABD 45°");
    const A = sd(Tl(36, "la compression ne réveille pas de douleur", 8.5, GR));
    const B = sd(bolt(138, 120, 1.3) + Tl(36, "la compression réveille la douleur", 9, RD) + Tl(48, "→ coxarthrose", 9, RD), "aie");
    S["hanche-t-coxtest"] = { views: [[view, "Hanche à 90° de flexion ; 4P test : compression dans l'axe du fémur."], [top, "Hanche à 45° d'abduction."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : la compression réveille la douleur → coxarthrose", "D+ dans l'aine au 4P + ABD 45° → peut aussi indiquer une instabilité de la symphyse pubienne (zone SI)", "B : syndrome du piriforme"], ok: [0, 1, 2] },
      tip: "Diapo p. 75 : 90° de flexion + ABD 45° ; 4P test (compression dans l'axe du fémur) en ABD 45°.", pages: [[DOC, 75]], msp: [] };
  }

  // ===== Bilan articulaire : flexion de hanche — diapos p. 42, 46, 47, 48, 49 =====
  { const fl = (a, ex, mood) => svg(optsFlex(a, { mood, ex: mark(158, 118, "crête iliaque", 34, 22) + ex }), "Vue de côté");
    const g = a => goni([150, 130], 0, -a, 14);
    const view = fl(100, g(100) + angle([150, 130], 30, -100, 0, "") + arr([100, 70], [112, 62], RD, 6) + Tl(36, "zéro = axe de la table, genou fléchi", 8, GRY) + Tl(48, "(détendre les IJ)", 8, GRY));
    const A = fl(125, g(125) + angle([150, 130], 30, -125, 0, "120-135°") + Tl(36, "amplitude normale : 120-135°", 9, GR));
    const B = fl(80, g(80) + angle([150, 130], 30, -80, 0, "") + Tl(36, "flexion limitée : butée précoce", 9, RD) + Tl(48, "(correction : bas et arrière)", 8, RD), "aie");
    S["hanche-t-mob-flex"] = { views: [[view, "DD, zéro = axe de la table ; genou fléchi ; main sur la crête iliaque pour contrôler la bascule du bassin ; goniomètre = gold standard."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que retiens-tu de l'examen de la flexion ?", o: ["Normes : 120-135° au total", "Genou fléchi pour détendre les IJ ; main sur la crête iliaque", "Correction d'un déficit : bas et arrière", "Antéversion fémorale → butée précoce", "Correction d'un déficit : haut et avant"], ok: [0, 1, 2, 3] },
      tip: "CF ≈ 100-110° ; la butée du col sur le labrum termine la flexion ; pas de limitation ligamentaire ; limitation souvent articulaire. En pratique : circumduction dans les 4 quadrants.", pages: [[DOC, 42], [DOC, 46], [DOC, 47], [DOC, 48], [DOC, 49]], msp: [] };
  }

  // ===== Extension de hanche — diapos p. 50, 51 =====
  { const ex = (a, extra, mood) => { const hip = [150, 126], kn = pol(hip, 40, -a), an = pol(kn, 38, -a), b = pose.prone({ hip, dir: -1 });
      return svg(scene(kine(214, [96, 112], [an[0] - 4, an[1] + 18]), tableSide() + person(merge(b, { mood, n: { hp: hip, kn, an }, f: { hp: [hip[0], hip[1] - 4], kn: [150 + 40, 126 - 4 + 2], an: [150 + 78, 126 - 3] } }))) + "" + extra, "Vue de côté"); };
    const view = ex(15, palm([88, 110], 90) + mark(96, 110, "sacrum", -4, -28) + angle([150, 126], 40, -15, 0, "") + arr([232, 86], [232, 66], RD) + Tl(36, "DV : jambe au sol pour fixer,", 8, GRY) + Tl(48, "main sur le sacrum", 8, GRY));
    const A = ex(18, angle([150, 126], 40, -18, 0, "10-20°") + Tl(36, "extension normale : 10 à 20-30°", 9, GR));
    const B = ex(4, angle([150, 126], 40, -4, 0, "") + Tl(36, "extension limitée", 9, RD) + Tl(48, "(correction : haut et avant)", 8, RD), "aie");
    S["hanche-t-mob-ext"] = { views: [[view, "DV ou DL ; une main sur le sacrum pour contrôler la bascule ; en DV, jambe au sol pour fixer."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que retiens-tu de l'examen de l'extension ?", o: ["Normes : 10 à 20-30°", "Une main sur le sacrum contrôle la bascule du bassin", "Correction d'un déficit : haut et avant", "Correction d'un déficit : bas et arrière", "Position : DD, main sur la crête iliaque"], ok: [0, 1, 2] },
      tip: "Diapos p. 50-51 ; 10-20° selon la diapo p. 42.", pages: [[DOC, 50], [DOC, 51], [DOC, 42]], msp: [] };
  }

  // ===== Abduction de hanche — diapos p. 52, 54 =====
  { const ab = (a, extra, mood) => topV(topLeg([160, 90], pol([160, 90], 56, 0 - 20)[0] ? [214, 80] : [214, 80], [262, 70]) + headTop(48, 100) + dash([60, 100], [290, 100], BLU) + topLeg([154, 112], pol([154, 112], 50, a), pol(pol([154, 112], 50, a), 48, a)) + extra, "Vue de dessus");
    const view = ab(30, palm([150, 82], 0) + palm([196, 150], 0) + mark(150, 84, "aile iliaque", -26, -14) + goni([154, 112], 0, 30, 12) + T(100, 112, "axe bi-iliaque", 7.5, BLU, "middle") + Tl(172, "contro-latéral en ABD, jambe hors de la table", 8, GRY) + Tl(184, "jambe dans un plan horizontal", 8, GRY));
    const A = ab(35, angle([154, 112], 36, 0, 35, "30-40°") + Tl(176, "abduction normale : 30-40°", 9, GR));
    const B = ab(12, angle([154, 112], 36, 0, 12, "") + Tl(176, "abduction limitée", 9, RD) + Tl(188, "(correction : bas et médial)", 8, RD), "aie");
    S["hanche-t-mob-abd"] = { views: [[view, "DD ; membre contro-latéral en abduction, jambe hors de la table ; une main sur l'aile iliaque, l'autre fait l'ABD ; goniomètre = 3e main. Mesure entre l'axe bi-iliaque et l'axe du fémur (≈ 80° = position zéro)."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que retiens-tu de l'examen de l'abduction ?", o: ["Normes : 30-40°", "Membre contro-latéral en abduction, jambe hors de la table (évite la bascule)", "Position zéro : angle d'environ 80° entre l'axe bi-iliaque et le fémur", "Correction d'un déficit : bas et médial", "Correction d'un déficit : haut et latéral"], ok: [0, 1, 2, 3] },
      tip: "Diapo p. 52 : 30-40° ; diapo p. 42 : 45° (à vérifier).", pages: [[DOC, 52], [DOC, 54], [DOC, 42]], msp: [] };
  }

  // ===== Adduction de hanche — diapo p. 56 =====
  { const ad = (a, extra, mood) => topV(topLeg([160, 90], [214, 76], [262, 66]) + headTop(48, 100) + topLeg([154, 112], pol([154, 112], 50, -a), pol(pol([154, 112], 50, -a), 48, -a)) + extra, "Vue de dessus");
    const view = ad(15, palm([150, 82], 0) + mark(150, 84, "bassin", -26, -14) + Tl(172, "contro-latéral neutre, en ABD ou ADD", 8, GRY) + Tl(184, "(préférence de l'examinateur)", 8, GRY));
    const A = ad(18, angle([154, 112], 36, -18, 0, "15-20°") + Tl(176, "adduction normale : 15 à 20°", 9, GR));
    const B = ad(5, Tl(176, "adduction limitée", 9, RD) + Tl(188, "(correction : haut et latéral)", 8, RD), "aie");
    S["hanche-t-mob-add"] = { views: [[view, "Comme l'abduction ; membre contro-latéral en position neutre, en abduction ou en adduction ; main sur le bassin."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que retiens-tu de l'examen de l'adduction ?", o: ["Normes : 15 à 20°", "Main sur le bassin ; position du membre contro-latéral au choix de l'examinateur", "Correction d'un déficit : haut et latéral", "Correction d'un déficit : bas et médial"], ok: [0, 1, 2] },
      tip: "Annales : DD jambe croisée, tendue homo ou hétéro, ou DL.", pages: [[DOC, 56]], msp: [] };
  }

  // ===== Rotations de hanche — diapos p. 59-66 =====
  { const rt = (a, extra, mood) => topV(otherLeg() + headTop(48, 100) + topLeg([154, 112], [154, 112], [154, 112]) + (() => { const kn = [154, 110], an = pol(kn, 44, a); return cap(kn, an, 13, 9, SK) + P(`M${f(an[0])},${f(an[1])} m-5,-5 l9,0 l0,10 l-9,0z`, SK, SKD) + C(kn[0], kn[1], 12, SK, SKD); })() + extra, "Vue de dessus (hanche et genou à 90°)");
    const view = rt(0, goni([154, 110], -90, 0, 6) + palm([154, 100], 0) + arr([200, 100], [200, 130], RD, -14) + arr([200, 100], [200, 70], BLU, 14) + Tl(172, "DD, hanche à 90° : la jambe se déplace dans le plan horizontal", 7.5, GRY));
    const A = rt(-45, Tl(176, "RE ≈ 45° : le pied va vers la ligne médiane", 8.5, GR) + angle([154, 110], 30, -45, 0, ""));
    const B = rt(30, Tl(176, "RI ≈ 30° : le pied va en dehors", 8.5, GR) + angle([154, 110], 30, 0, 30, ""));
    const pend = svg(`<rect x="30" y="100" width="200" height="9" rx="3" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/>` + cap([210, 104], [214, 170], 20, 14, SK) + cap([250, 104], [254, 170], 20, 14, SK) + `<path d="M205,170 q8,-4 18,0 l2,10 h-22z M245,170 q8,-4 18,0 l2,10 h-22z" fill="${SK}" stroke="${SKD}"/>` + arr([214, 190], [190, 190], RD) + arr([214, 190], [238, 190], BLU) + Tl(36, "DD, genoux en bout de table, pieds pendants", 8, GRY) + Tl(48, "ne pas déduire la rotation de la position du pied", 8, GRY), "Vue de côté : jambes pendantes");
    const hip = [150, 126], b = pose.prone({ hip, dir: -1 }), kn = [hip[0] + 40, hip[1] + 4], an = [kn[0] + 2, kn[1] - 40];
    const dv = svg(tableSide() + person(merge(b, { n: { hp: hip, kn, an }, f: { hp: [150, 122], kn: [190, 124], an: [192, 86] } })) + rotArrow([kn[0], kn[1] - 40], 14, 200, 340) + palm([an[0] + 6, an[1] + 4], 0) + Tl(36, "DV, genou fléchi à 90°", 8.5, GRY), "Vue de côté : décubitus ventral");
    S["hanche-t-mob-rot"] = { views: [[view, "DD hanche à 90° (amplitudes plus grandes : relâchement du ligament de Bertin)."], [pend, "DD genoux en bout de table, pieds pendants."], [dv, "DV genou fléchi à 90°."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que retiens-tu de l'examen des rotations ?", o: ["Normes : RE ≈ 45°, RI ≈ 30°", "À 90° de flexion les amplitudes sont plus grandes (relâchement du ligament de Bertin)", "Ne pas déduire la rotation de la position du pied", "Correction : RE → avant et médial ; RI → arrière et latéral", "Correction : RE → bas et arrière"], ok: [0, 1, 2, 3] },
      tip: "Pièges : laxité du genou ; toujours mesurer dans la même position. Déficit de RI : articulaire ou piriforme ? (diapo p. 64).", pages: [[DOC, 61], [DOC, 62], [DOC, 63], [DOC, 64], [DOC, 66]], msp: [] };
  }

  // ===== Bilan qualitatif — diapo p. 44 =====
  { const view = svg(optsFlex(90, { ex: Tl(36, "tester le mouvement complet à la recherche", 8, GRY) + Tl(48, "d'un marqueur (limitation, conflit, douleur)", 8, GRY) }), "Mobilisation passive");
    const fin = svg(`<rect x="20" y="40" width="82" height="110" rx="8" fill="#fff" stroke="#c9d3e4"/><rect x="118" y="40" width="82" height="110" rx="8" fill="#fff" stroke="#c9d3e4"/><rect x="216" y="40" width="82" height="110" rx="8" fill="#fff" stroke="#c9d3e4"/>` +
      P("M30,120 L60,120 L60,70 L90,70", "none", RD, 3) + T(61, 138, "arrêt dur", 8.5, RD) + T(61, 148, "contact osseux", 7.5, GRY) +
      P("M128,120 Q150,120 160,100 Q166,80 190,76", "none", BLU, 3) + T(159, 138, "ferme, élastique", 8.5, BLU) + T(159, 148, "capsulo-ligamentaire", 7, GRY) +
      P("M226,120 Q250,118 262,108 Q272,92 288,90", "none", GR, 3) + T(257, 138, "mou", 8.5, GR) + T(257, 148, "musculaire", 7.5, GRY) + T(160, 24, "sensation de fin de course", 9, GRY), "Fin de course");
    S["hanche-t-qualite"] = { views: [[view, "Tester le mouvement complet à la recherche d'un marqueur (limitation, conflit, douleur). Qualité : fluide ; ressaut = tendon, labrum ? ; craquement = articulaire ? ; absence de bruit."], [fin, "Fin de course : arrêt dur = contact osseux ; ferme et élastique = capsulo-ligamentaire ; mou = musculaire ; douleur = inflammation ?"]],
      q: { t: "Quelle structure évoque chaque sensation de fin de course ?", o: ["Arrêt dur = contact osseux", "Ferme et élastique = capsulo-ligamentaire", "Mou = musculaire", "Douleur = inflammation ?", "Mou = contact osseux", "Ressaut = tendon, labrum ?"], ok: [0, 1, 2, 3, 5] },
      tip: "Diapo p. 44 : chercher un marqueur dans le mouvement complet.", pages: [[DOC, 44]], msp: [] };
  }

})();

// ===== groupe si-provoc =====
(function () {
  const K = window.KL;
  const { SK, SKD, SKS, HAIR, TEE, TEED, SHORT, BL, BLD, PANT, f, cap, C, P, T, arr, bolt, mark, dash, tableSide, tableTop, floor, svg, person, pose, merge, add, sub, mul, unit, pol, mid, palm, push, legend, head, rotArrow, supineSide, kine, scene, headTop, hand } = K;
  const S = window.KINE_SCHEMAS;
  const DOC = "333dc6e14e";
  const RED = "#e5485a", GRN = "#2f9a8f", BLU = "#2f6fb8", GRY = "#5a6b9a", PINK = "#c0306a";

  // ---------- outils propres au groupe ----------
  // gros plan : bas du dos et bassin vus de dos (patient debout) ; cx = axe ; renvoie aussi les repères
  const lowBack = (cx = 160, top = 30, opt = {}) => {
    const w = opt.w || 120, hipY = top + 92, y5 = top + 62;
    const L5 = [cx, y5], eipsL = [cx - 22, hipY - 15], eipsR = [cx + 22, hipY - 15];
    let s = P(`M${cx - w / 2 + 6},${top} L${cx + w / 2 - 6},${top} Q${cx + w / 2 + 2},${top + 50} ${cx + w / 2 + 12},${hipY} L${cx - w / 2 - 12},${hipY}Q${cx - w / 2 - 2},${top + 50} ${cx - w / 2 + 6},${top}Z`, SK, SKD);
    // sillon vertébral
    s += P(`M${cx},${top + 4} L${cx},${hipY - 2}`, "none", SKD, 1.2, 'stroke-dasharray="2 3"');
    // slip / short
    s += P(`M${cx - w / 2 - 12},${hipY} L${cx + w / 2 + 12},${hipY} Q${cx + w / 2 + 18},${hipY + 40} ${cx + w / 2 + 14},${hipY + 62} L${cx + 4},${hipY + 66} L${cx},${hipY + 30} L${cx - 4},${hipY + 66} L${cx - w / 2 - 14},${hipY + 62} Q${cx - w / 2 - 18},${hipY + 40} ${cx - w / 2 - 12},${hipY}Z`, SHORT, "#1b1b24");
    s += P(`M${cx - w / 2 - 12},${hipY} L${cx + w / 2 + 12},${hipY}`, "none", "#5a5f7a", 4);
    // fossettes (EIPS)
    s += C(eipsL[0], eipsL[1], 3, SKS) + C(eipsR[0], eipsR[1], 3, SKS);
    return { s, L5, eipsL, eipsR, hipY };
  };
  const finger = (tip, deg, fill = SK) => `<g transform="translate(${f(tip[0])} ${f(tip[1])}) rotate(${deg})"><rect x="-26" y="-3.2" width="22" height="6.4" rx="3.2" fill="${fill}" stroke="${SKD}" stroke-width="1.1"/><ellipse cx="-34" cy="2" rx="12" ry="9" fill="${fill}" stroke="${SKD}" stroke-width="1.1"/><path d="M-30,6 q6,4 10,2" fill="none" stroke="${SKD}" stroke-width="1.1"/></g>`;



  // tête de profil (headSide de la bibliothèque, retournée si dir = -1) ; tilt > 0 : nez vers le bas
  const headK = (c, dir = -1, tilt = 0, hair = "#2f2b3a", mood = "", r = .85) => `<g transform="translate(${f(c[0])} ${f(c[1])}) scale(${dir * r} ${r}) rotate(${tilt})">${K.headSide(0, 0, 0, mood, hair)}</g>`;
  // kiné vu de côté (person), penché : renvoie { b : corps (à dessiner avant la table / le patient), a : bras (à dessiner après) }
  const kSide = ({ hip, neck, head: hd, hands, feet, dir = -1, elS = 1, knS, tilt = 20 }) => {
    const sh = add(neck, [-dir * 2, 5]);
    const base = { kind: "kine", neck, facing: dir,
      n: { hp: add(hip, [dir * -2, 0]), an: feet[0], knS: knS || dir }, f: { hp: add(hip, [dir * 2, -2]), an: feet[1], knS: knS || dir } };
    const arms = { kind: "kine", n: { sh, wr: hands[0], elS }, f: { sh: add(sh, [dir * -3, 1]), wr: hands[1], elS } };
    const nk = cap(neck, mid(neck, hd, .5), 8, 8, SK);
    return { b: person(base) + nk + headK(hd, dir, tilt), a: person(arms) };
  };
  // ---------- DD vu de côté, hanche du premier plan fléchie à 90° (thigh thrust / 4P) ----------
  const otherLeg = [[150, 132], [206, 135], [260, 136]], armF0 = [[70, 132], [100, 134], [126, 134]], armL0 = [[70, 124], [96, 112], [118, 104]];
  const flexLeg = [[150, 130], [146, 76], Object.assign([196, 94], {})];
  const intoPage = (p, r = 7, c = RED) => C(p[0], p[1], r, "#fff", c, 2) + P(`M${p[0] - r * .6},${p[1] - r * .6} L${p[0] + r * .6},${p[1] + r * .6} M${p[0] + r * .6},${p[1] - r * .6} L${p[0] - r * .6},${p[1] + r * .6}`, "none", c, 2);
  const thrustSide = ({ mood = "", pain = null, sacrumHand = true, label = "" } = {}) => {
    const L = [flexLeg[0], flexLeg[1], flexLeg[2]];
    const k = kSide({ hip: [214, 104], neck: [176, 50], head: [164, 40], hands: [[152, 70], [146, 72]], elS: -1, feet: [[222, 184], [214, 184]] });
    let s = k.b + tableSide() + supineSide({ L, F: otherLeg, armF: armF0, armL: armL0, mood }) + k.a;
    s += arr([140, 16], [143, 56]) + T(132, 30, "pression dans l'axe du fémur", 7.5, RED, "end");
    if (pain === "post") s += bolt(134, 132, .8) + T(70, 176, "douleur POSTÉRIEURE (fesse)", 8.5, RED);
    if (pain === "none") s += T(70, 176, "pas de douleur", 8.5, GRN);
    if (label) s += label;
    return svg(s, "Vue de côté");
  };
  // vue de dessus : patient en DD, tête à gauche ; knee = position du genou fléchi (vu d'en haut)
  const supTop = (knee, extra = "") => { const hipN = [158, 112], hipF = [158, 90];
    return tableTop() + headTop(48, 100) + P("M62,82 H150 Q162,100 150,118 H62 Q54,100 62,82Z", TEE, TEED) + P("M136,82 H160 Q170,100 160,118 H136Z", SHORT) +
      cap(hipF, [214, 90], 20, 14, SK) + cap([214, 90], [266, 90], 13, 9, SK) + P("M266,84 q12,1 14,6 q-2,5 -14,6z", SK, SKD) +
      cap(knee, add(knee, [44, 2]), 13, 9, SK) + P(`M${knee[0] + 44},${knee[1] - 4} q10,0 12,4 q-2,5 -12,4z`, SK, SKD) + cap(hipN, knee, 20, 17, SK) + C(knee[0], knee[1], 10, SK, SKD) + extra; };

  // ===== Finger test de Fortin — diapo p. 13 =====
  {
    const fullBack = () => { const o = pose.stand({ x: 120, back: true, y: 186 });
      const eips = [o.n.hp[0] + 3, o.n.hp[1] - 9];
      o.n = Object.assign({}, o.n, { wr: add(eips, [-11, 4]), elS: 1 });
      return person(o) + cap(add(eips, [-8, 3]), eips, 3.4, 3, SK) + mark(eips[0], eips[1], "EIPS", -40, -16);
    };
    const zoom = (ok) => { const g = lowBack(130, 34); let s = g.s;
      s += mark(g.L5[0], g.L5[1], "épineuse de L5", -42, -6, GRY);
      if (ok) { s += C(g.eipsR[0], g.eipsR[1], 9, "none", GRN, 1.4) + finger([g.eipsR[0] + 2, g.eipsR[1] + 1], 200) + mark(g.eipsL[0], g.eipsL[1], "EIPS", -26, 8) + T(g.eipsR[0] - 4, g.eipsR[1] + 22, "< 1 cm", 8, GRN) + T(250, 70, "point unique, sous L5,", 8.5, GRN) + T(250, 82, "à moins d'1 cm de l'EIPS", 8.5, GRN) + T(250, 98, "(souvent la fossette", 7.5, GRY) + T(250, 108, "de Vénus)", 7.5, GRY); }
      else { s += `<ellipse cx="${g.L5[0] + 8}" cy="${g.L5[1] - 30}" rx="40" ry="20" fill="${RED}" opacity=".18"/>` + palm([g.L5[0] + 28, g.L5[1] - 32], 180) + mark(g.eipsR[0], g.eipsR[1], "EIPS", 26, 8) + T(250, 70, "zone large, loin de l'EIPS", 8.5, RED) + T(250, 82, "(pas un point précis)", 8, RED); }
      return s; };
    const v1 = svg(floor + fullBack() + legend(200, 70, ["un seul doigt,", "à 2 reprises,", "sur le point douloureux"], [GRN, GRN, GRY], 9), "Vue de dos (patient debout)");
    const A = svg(zoom(true), "Gros plan, de dos"), B = svg(zoom(false), "Gros plan, de dos");
    S["si-t-finger"] = { views: [[v1, "Anamnèse : le patient désigne à deux reprises, avec un seul doigt, le point douloureux."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : positif → douleur d'origine sacro-iliaque probable", "B : négatif (le point n'est pas à moins d'1 cm de l'EIPS)", "A : positif → atteinte SI certaine, pas besoin du cluster", "B : positif → origine sacro-iliaque"], ok: [0, 1] },
      tip: "Seuls deux éléments de l'anamnèse sont constants : l'unilatéralité et la localisation en dessous de l'épineuse de L5. Se 0,71 ; Sp 0,46 ; kappa 0,6 (Salmochi JF). TM complète : il faut la même localisation au moins 2 fois.",
      pages: [[DOC, 13]], msp: ["fingertest"] };
  }

  // ===== Thigh thrust — diapos p. 15, 24 =====
  {
    const view = thrustSide({ sacrumHand: false,  label: T(250, 60, "hanche fléchie à 90°", 8, BLU) + T(250, 71, "et ADDUCTÉE", 8, BLU) });
    const top = svg(supTop([170, 96], P("M40,101 H290", "none", GRY, 1, 'stroke-dasharray="4 3"') + T(286, 112, "axe du corps", 7, GRY, "end") +
      hand([164, 92], "#f6d2b4") + hand([176, 100], "#f6d2b4") + intoPage([170, 96], 5) + arr([166, 130], [171, 109], BLU) + T(180, 150, "genou amené vers la ligne médiane (ADD)", 7.5, BLU) +
      T(180, 34, "pression vers la table, dans l'axe du fémur", 7.5, RED)), "Vue de dessus");
    const A = thrustSide({ pain: "none" }), B = thrustSide({ pain: "post", mood: "aie" });
    S["si-t-thigh"] = { views: [[view, "Patient en DD, hanche fléchie et adductée du côté examiné ; TM assis ou debout à côté de la SIJ examinée : pressions postérieures dans l'axe du fémur (5×) ou maintien 5 s."], [top, "L'adduction amène le genou vers la ligne médiane. Étire les ligaments S-I postérieurs. Test bilatéral."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : positif → reproduit la douleur familière en postérieur = sacro-iliaque", "B : douleur antérieure → coxo-fémorale", "B : positif → étirement des ligaments S-I antérieurs"], ok: [0, 1] },
      tip: "Le test le plus SENSIBLE du cluster (90 %) : à faire en premier, avec la distraction (le plus spécifique). Si les deux sont (+) → atteinte SIJ ; si un seul (+) → test de compression. TM complète : doigts croisés, BM1-2-3 puis à-coups ; en hétérolatéral avec un contre-appui sous le sacrum.",
      pages: [[DOC, 15], [DOC, 24]], msp: ["thighthrust", "siclust"] };
  }

  // ===== 4P test — diapo p. 16 =====
  {
    const lab = (txt, c = RED) => T(90, 176, txt, 8.5, c);
    const side = (pain, txt) => { let v = thrustSide({ mood: "aie", sacrumHand: false }); return v.replace("</svg>", (pain === "post" ? bolt(134, 132, .8) : bolt(130, 112, .8)) + lab(txt) + "</svg>"); };
    const top = (pain, txt) => { const knee = [168, 114];
      const ex = hand([162, 108], "#f6d2b4") + hand([174, 118], "#f6d2b4") + intoPage(knee, 5) +
        (pain === "int" ? bolt(176, 100, .8) + T(186, 34, txt, 8.5, RED) : pain === "ext" ? bolt(160, 132, .8) + T(186, 34, txt, 8.5, RED) : T(186, 34, "pression vers la table, dans l'axe du fémur", 7.5, RED) + T(186, 176, "genou dans l'axe (pas d'adduction)", 8, BLU));
      return svg(supTop(knee, ex), "Vue de dessus"); };
    const v1 = thrustSide({ sacrumHand: false, label: T(250, 60, "hanche fléchie,", 8, BLU) + T(250, 71, "jambe au centre", 8, BLU) });
    S["si-t-4p"] = { views: [[v1, "Variante du thigh thrust : DD, hanche fléchie du côté examiné ; TM debout homolatéral ; pressions postérieures dans l'axe du fémur (5×) ou 5 s."], [top(), "Jambe au centre, sans adduction. Étire les ligaments S-I postérieurs. Test bilatéral."]],
      res: [["A", side("post", "douleur POSTÉRIEURE")], ["B", side("ant", "douleur ANTÉRIEURE (aine)")], ["C", top("int", "douleur INTERNE")], ["D", top("ext", "douleur EXTERNE")]],
      q: { t: "Que conclus-tu ?", o: ["A : D+ postérieure → SIJ", "B : D+ antérieure → coxo-fémorale", "C : D+ interne → tendinopathie des ADD", "D : D+ externe → tendinopathie glutéale (TFL) → test de Rennes", "B : D+ antérieure → SIJ"], ok: [0, 1, 2, 3] },
      tip: "4P = Pelvic Posterior Provocation Pain test, variante du thigh thrust (pas d'adduction). C'est la localisation de la douleur qui oriente : postérieure = SIJ ; antérieure = coxo-fémorale ; interne = tendinopathie ADD ; externe = tendinopathie glutéale (TFL).",
      pages: [[DOC, 16]] };
  }

  // ===== Distraction (Ericksen) — diapos p. 18, 24 =====
  {
    const BONE = "#f3ead8", BONED = "#b39a6a";
    // coupe du bassin vue depuis les pieds (patient en DD sur la table)
    const pelvisAx = () => `<rect x="40" y="150" width="200" height="9" rx="3" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/><rect x="52" y="159" width="7" height="27" fill="${K.TBL}"/><rect x="221" y="159" width="7" height="27" fill="${K.TBL}"/>` +
      P("M78,150 Q70,112 108,96 Q140,88 160,92 Q180,88 212,96 Q250,112 242,150Z", SHORT, "#1b1b24") +
      P("M114,104 Q100,110 98,126 Q104,142 136,144 L146,138 Q130,124 126,108Z", BONE, BONED) + P("M206,104 Q220,110 222,126 Q216,142 184,144 L174,138 Q190,124 194,108Z", BONE, BONED) +
      P("M146,138 L174,138 L168,148 L152,148Z", BONE, BONED) + P("M146,138 L141,145 M174,138 L179,145", "none", "#8a6f45", 1.4);
    const H1 = [128, 108], H2 = [192, 108];
    const arms = () => { const sh1 = [262, 66], sh2 = [272, 72], E1 = [228, 50], E2 = [158, 54];
      return cap(sh2, E2, 10, 9, BL, BLD) + cap(E2, mid(E2, H2, .35), 9, 8, BL, BLD) + cap(mid(E2, H2, .3), H2, 7.5, 6.5, SK) + hand(H2) +
        cap(sh1, E1, 10, 9, BL, BLD) + cap(E1, mid(E1, H1, .35), 9, 8, BL, BLD) + cap(mid(E1, H1, .3), H1, 7.5, 6.5, SK) + hand(H1); };
    const kineBody = () => cap([266, 186], [266, 112], 13, 15, PANT, "#1f2544") + P("M252,58 Q268,52 284,58 L288,118 H246Z", BL, BLD, 1.4) + headK([268, 40], -1, 15);
    const ax = (pain) => { let s = kineBody() + pelvisAx() + arms() + mark(116, 104, "EIAS", -14, -10) + mark(204, 104, "EIAS", 12, -36) +
        arr([H1[0] - 2, H1[1] + 4], [H1[0] - 24, H1[1] + 12]) + arr([H2[0] + 2, H2[1] + 4], [H2[0] + 24, H2[1] + 12]) + T(160, 70, "poussée", 7.5, RED) + T(160, 79, "divergente", 7.5, RED);
      if (pain === "post") s += bolt(140, 160, .7) + bolt(180, 160, .7) + T(160, 196, "douleur POSTÉRIEURE (SI)", 8.5, RED);
      if (pain === "hands") s += bolt(112, 92, .7) + bolt(208, 92, .7) + T(150, 196, "douleur sous les mains (devant)", 8.5, RED);
      if (pain === "none") s += T(150, 196, "pas de douleur", 8.5, GRN);
      return svg(s, "Coupe du bassin, vue depuis les pieds"); };
    const sideV = (() => { const k = kSide({ hip: [214, 100], neck: [170, 54], head: [158, 44], hands: [[146, 114], [154, 112]], elS: -1, feet: [[222, 184], [214, 184]] });
      return svg(k.b + tableSide() + supineSide({ L: otherLeg, F: [[150, 132], [206, 136], [260, 138]], armF: armF0, armL: [[70, 124], [100, 128], [124, 130]] }) + k.a +
        mark(140, 117, "EIAS", -30, -20) + T(250, 60, "avant-bras croisés,", 8, BLU) + T(250, 71, "mains sur les 2 EIAS", 8, BLU), "Vue de côté"); })();
    S["si-t-distraction"] = { views: [[sideV, "Patient en DD ; le TM place ses mains à l'intérieur des 2 EIAS, les avant-bras croisés (dans un plan frontal)."], [ax(), "Poussée divergente sur les EIAS (5×) ou maintien 5″. Étire les ligaments S-I antérieurs."]],
      res: [["A", ax("none")], ["B", ax("post")], ["C", ax("hands")]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : positif (reproduit la douleur familière, postérieure) → atteinte sacro-iliaque", "C : douleur sous les mains : ce n'est pas un test positif", "C : positif → atteinte sacro-iliaque", "B : positif → étirement des ligaments S-I postérieurs"], ok: [0, 1, 2] },
      tip: "Le test le plus SPÉCIFIQUE du cluster (90 %) ; Se 0,91, Sp 0,78. Si thigh thrust et distraction sont (+) : pas besoin d'aller plus loin ; si un seul est (+) : test de compression. TM complète : la douleur doit être postérieure ; si on fait mal en appuyant, ce n'est pas positif.",
      pages: [[DOC, 18], [DOC, 24]], msp: ["distraction"] };
  }

  // =====================================================================
  //  Suite du groupe : tests de compression, rebond, Gaenslen, Patrick, repères
  // =====================================================================
  const sleeve = (s, h, bend = 0, cs = BL, cd = BLD) => { const m = [(s[0] + h[0]) / 2 + bend, (s[1] + h[1]) / 2 + 4]; return cap(s, m, 10, 9, cs, cd) + cap(m, h, 8, 7, SK) + hand(h); };
  const pelvisCoupe = () => "";
  // ---------- Compression (Volkman) : DL, vue de dos ----------
  const compBack = (pain, kind) => {
    const ty = 128, py = ty;
    let s = tableSide(14, 306, ty);
    // patient en décubitus latéral, vu de dos : tête à gauche, jambes à droite (genoux fléchis vers l'avant, non visibles)
    s += cap([208, py - 28], [292, py - 26], 19, 17, K.SKS) + cap([208, py - 10], [292, py - 9], 19, 17, SK) + P(`M290,${py - 20} q12,0 12,8 q0,8 -12,8z`, SK, SKD);
    s += P(`M60,${py - 44} H156 V${py} H60 Q48,${py - 22} 60,${py - 44}Z`, TEE, TEED) + P(`M150,${py - 52} Q180,${py - 60} 212,${py - 48} V${py} H150Z`, SHORT, "#1b1b24");
    s += P(`M150,${py - 52} Q180,${py - 60} 212,${py - 48}`, "none", "#5a5f7a", 4);
    s += head([40, py - 24], [-1, -.3], "back", { hair: HAIR, r: 12 });
    s += mark(166, py - 56, "crête iliaque", -8, -18, GRY) + mark(206, py - 48, "trochanter", 12, -20, GRY);
    s += dash([156, py - 50], [208, py - 46], GRY);
    if (kind === "bil") return "";
    // kiné derrière : tronc en bas, avant-bras vers le bassin
    s += P(`M130,200 L140,164 Q205,150 270,164 L280,200Z`, BL, BLD, 1.6) + P(`M205,152 L205,200`, "none", BLD, 1.4);
    s += sleeve([160, 166], [182, py - 50], -22) + sleeve([250, 166], [200, py - 50], 24);
    s += arr([187, 18], [187, py - 66]) + T(196, 30, "poussée vers le bas (5× ou 5 s)", 7.5, RED, "start");
    if (pain === "post") s += bolt(176, py - 36, .8) + T(110, 190, "douleur familière, côté testé", 8.5, RED);
    if (pain === "none") s += T(110, 190, "pas de douleur", 8.5, GRN);
    return s;
  };
  const compBil = () => { const ty = 140;
    let s = `<rect x="30" y="${ty}" width="260" height="9" rx="3" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/>`;
    s += P(`M92,${ty} Q88,96 128,84 Q160,78 192,84 Q232,96 228,${ty}Z`, SHORT, "#1b1b24") + P(`M128,84 Q160,78 192,84`, "none", "#5a5f7a", 4);
    s += palm([84, 108], 0) + palm([236, 108], 180) + arr([34, 108], [70, 108]) + arr([286, 108], [250, 108]);
    s += mark(130, 92, "crête", -6, -16, GRY) + mark(190, 92, "crête", 6, -16, GRY) + T(160, 172, "poussées de part et d'autre : les 2 SI en même temps", 8, BLU);
    return s; };
  S["si-t-compression"] = { views: [[svg(compBack(), "Vue de dos : décubitus latéral"), "Patient en décubitus latéral ; TM : mains ENTRE la crête iliaque supra-latérale (dysfonctionnelle) et le trochanter ; poussée vers le bas (5×) ou maintien 5 s."], [svg(compBil(), "Variante : les 2 SI en même temps"), "Variante : les 2 SI sont testées en même temps. Test bilatéral."]],
    res: [["A", svg(compBack("none"), "Vue de dos")], ["B", svg(compBack("post"), "Vue de dos")]],
    q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : positif → étire les ligaments S-I postérieurs : atteinte sacro-iliaque", "Mains sur l'EIAS : c'est ce qu'il faut faire pour ne pas gêner", "B : positif → étire les ligaments S-I antérieurs"], ok: [0, 1] },
    tip: "3e test du cluster de Laslett (90 %), dit test de Volkman : à faire si UN SEUL des deux premiers est positif. Se 0,3-0,7, Sp 0,9. TM complète : main sur le grand trochanter et pas sur l'EIAS (sinon side bending) ; pas sur les crêtes (hypersensibles).",
    pages: [[DOC, 19], [DOC, 24]], msp: ["compsi"] };

  // ---------- Sacral thrust : DV ----------
  const sacSide = (pain) => {
    const o = pose.prone({ hip: [160, 126], dir: -1 });
    const k = kSide({ hip: [212, 98], neck: [178, 64], head: [166, 54], hands: [[150, 112], [156, 112]], elS: -1, feet: [[214, 184], [206, 184]] });
    let s = k.b + tableSide() + person(o) + k.a + arr([136, 52], [136, 104]) + T(130, 40, "pression vers la table", 7.5, RED, "end");
    s += mark(150, 118, "sacrum", -26, -14, PINK);
    if (pain) s += bolt(172, 150, .8) + T(70, 176, "reproduit la douleur familière", 8.5, RED);
    else if (pain === false) s += T(70, 176, "pas de douleur", 8.5, GRN);
    return svg(s, "Vue de côté");
  };
  const sacTop = (pain) => {
    let s = tableTop() + headTop(48, 100) + P("M62,82 H150 Q162,100 150,118 H62 Q54,100 62,82Z", TEE, TEED) + P("M136,82 H160 Q172,100 160,118 H136Z", SHORT) +
      cap([160, 92], [266, 92], 17, 11, SK) + cap([160, 108], [266, 108], 17, 11, SK) + P("M266,86 q12,1 14,6 q-2,5 -14,6z", SK, SKD) + P("M266,102 q12,1 14,6 q-2,5 -14,6z", SK, SKD) +
      cap([70, 86], [104, 112], 9, 8, SK) + cap([70, 114], [104, 124], 9, 8, SK);
    s += mark(150, 86, "EIPS", -10, -22) + mark(150, 114, "EIPS", -10, 24) + mark(172, 100, "AIL", 26, -28, PINK);
    s += palm([160, 100], 0) + palm([170, 100], 0) + intoPage([164, 100], 6);
    s += T(60, 150, "tête dans l'axe", 8, GRN, "start") + T(190, 168, "mains entre EIPS et AIL", 8, BLU, "start");
    if (pain) s += bolt(158, 80, .8) + T(190, 56, "douleur familière", 8.5, RED, "start");
    return svg(s, "Vue de dessus : décubitus ventral");
  };
  S["si-t-sacral"] = { views: [[sacSide(), "Patient en DV, tête dans l'axe ; TM : paume de main sur le sacrum, l'autre main en renfort ; pression perpendiculaire vers la table (postéro-antérieure), 5× ou 5″."], [sacTop(), "Étire les ligaments S-I antérieurs. Mains entre EIPS et AIL (sur les AIL on crée une nutation)."]],
    res: [["A", sacTop(false)], ["B", sacTop(true)]],
    q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : positif (reproduit la douleur familière) → atteinte sacro-iliaque", "Dernier test de l'algorithme de Laslett : si la compression est négative, un rebond (+) implique la SI", "B : positif → étire les ligaments S-I postérieurs", "Tête tournée sans conséquence"], ok: [0, 1, 2] },
    tip: "Test du rebond (70 %) ; Se 0,27-0,53, Sp 0,29-1,00. Tête dans l'axe : toute torsion de la tête entraîne une torsion jusqu'au sacrum. Mains entre EIPS et AIL : sur les AIL on crée une nutation.",
    pages: [[DOC, 20], [DOC, 24]], msp: ["sacralthrust"] };

  // ---------- Gaenslen ----------
  const gaenSide = (pain, mood) => {
    const hang = [[150, 130], [188, 150], [192, 184]], flex = [[150, 130], [128, 90], [100, 112]];
    const armF = [[70, 130], [100, 112], [128, 94]], armL = [[70, 124], [100, 128], [128, 130]];
    const k = kSide({ hip: [232, 114], neck: [184, 86], head: [172, 76], hands: [[136, 88], [176, 146]], elS: -1, feet: [[244, 184], [236, 184]] });
    let s = k.b + tableSide(14, 174) + supineSide({ L: hang, F: flex, armF, armL, mood }) + k.a;
    s += arr([154, 72], [138, 84]) + T(132, 64, "hyperflexion de hanche", 7.5, RED, "end") + arr([204, 126], [204, 146]) + T(150, 168, "extension de l'autre hanche", 7.5, RED, "end") + T(150, 177, "(jambe pendante)", 7.5, RED, "end");
    if (pain === "ant") s += bolt(146, 118, .7) + T(76, 194, "douleur côté jambe fléchie", 8.5, RED);
    if (pain === "post") s += bolt(176, 150, .7) + T(76, 194, "douleur côté jambe pendante", 8.5, RED);
    if (pain === "none") s += T(76, 194, "pas de douleur", 8.5, GRN);
    return svg(s, "Vue de côté");
  };
  const gaenPelvis = () => { const BONE = "#f3ead8", BONED = "#b39a6a";
    let s = P("M148,52 L172,52 L166,120 L154,120Z", "#e9dcc0", BONED) +
      P("M148,60 Q100,40 70,70 Q60,110 96,128 Q128,128 150,112Z", BONE, BONED) + P("M172,60 Q220,40 250,70 Q260,110 224,128 Q192,128 170,112Z", BONE, BONED) + T(160, 84, "sacrum", 8, "#8a6f45") +
      rotArrow([112, 90], 16, 200, 330, BLU).replace("none", "none") + rotArrow([208, 90], 16, 340, 210, RED);
    s += T(104, 150, "jambe fléchie : nutation", 8, BLU) + T(104, 161, "→ étire les lig. ANTÉRIEURS", 8, BLU) + T(216, 150, "jambe tendue : contre-nutation", 8, RED) + T(216, 161, "→ étire les lig. POSTÉRIEURS", 8, RED);
    return s; };
  S["si-t-gaenslen"] = { views: [[gaenSide(), "Patient en DD au bord de la table, une jambe fléchie, l'autre pendante en dehors ; TM latéral : il accentue l'hyperflexion d'une hanche et l'extension de l'autre, 5 s. Test bilatéral."], [svg(gaenPelvis(), "Schéma : ce qui est étiré"), "Tiraillement maximal en nutation (jambe fléchie) = lig. ant. et contre-nutation (jambe tendue) = lig. post."]],
    res: [["A", gaenSide("none")], ["B", gaenSide("ant", "aie")], ["C", gaenSide("post", "aie")]],
    q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : positif, côté de la jambe fléchie → ligaments antérieurs (nutation)", "C : positif, côté de la jambe pendante → ligaments postérieurs (contre-nutation)", "C : positif → ligaments antérieurs", "Test unilatéral : inutile de refaire de l'autre côté"], ok: [0, 1, 2] },
    tip: "Test de Gaenslen (90 %) ; Se 0,71, Sp 0,26. TM complète : en flexion l'iliaque va vers postérieur et le sacrum vers antérieur ; l'inverse du côté en extension.",
    pages: [[DOC, 21]], msp: ["gaenslen"] };

  // ---------- Patrick / FABER (version SI) ----------
  {
    const other = [[150, 130], [206, 133], [260, 134]], armL = [[70, 124], [100, 128], [128, 130]], armF = [[70, 132], [100, 134], [126, 134]];
    const fig4 = d => Object.assign([[150, 130], [186, 100 + d], [206, 128]], { up: false });
    const side = (d, mood, ex, kh) => svg(scene(K.kine(200, kh[0], kh[1]), tableSide() + supineSide({ L: fig4(d), F: other, armF, armL, mood })) + ex, "Vue de côté");
    const kh = [[186, 98], [150, 116]];
    const top = svg(tableTop() + headTop(48, 100) + P("M62,84 H150 Q160,100 150,116 H62 Q54,100 62,84Z", TEE, TEED) + P("M138,84 H160 Q170,100 160,116 H138Z", SHORT) +
      cap([158, 92], [214, 90], 20, 14, SK) + cap([214, 90], [266, 90], 13, 9, SK) + P("M266,84 q12,1 14,6 q-2,5 -14,6z", SK, SKD) +
      cap([158, 108], [200, 140], 20, 14, SK) + cap([200, 140], [212, 98], 13, 9, SK) + P("M206,94 q10,-4 14,0 q-2,6 -12,6z", SK, SKD) +
      mark(150, 86, "EIAS controlatérale", -10, -24) + hand([150, 86], "#f6d2b4") + hand([200, 140], "#f6d2b4") + arr([200, 170], [200, 152]) + T(212, 176, "poussée sèche :", 7.5, RED, "start") + T(212, 185, "ABD du genou", 7.5, RED, "start") +
      T(226, 118, "pied au niveau", 7, GRY, "start") + T(226, 127, "du genou opposé", 7, GRY, "start"), "Vue de dessus");
    const neg = side(16, "", T(90, 60, "pas de douleur", 9, GRN, "start"), kh);
    const posB = side(4, "aie", bolt(146, 150) + T(60, 60, "douleur POSTÉRIEURE", 9, RED, "start"), kh);
    const posA = side(4, "aie", bolt(160, 124) + T(60, 60, "douleur ANTÉRIEURE (aine)", 9, RED, "start"), kh);
    S["si-t-patrick"] = { views: [[side(16, "", T(60, 60, "main sur le genou : mouvement sec", 8, RED, "start"), kh), "Patient en DD, cuisse en légère ABD, genou fléchi, pied à hauteur du genou opposé ; TM : une main fixe l'EIAS opposée, l'autre sur la face interne du genou en « porte-à-faux »."], [top, "Mouvement sec de faible amplitude majorant l'ABD du genou, 5× ou 5 s. Étire les ligaments S-I antérieurs. Test bilatéral."]],
      res: [["A", neg], ["B", posB], ["C", posA]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : positif, douleur postérieure → sacro-iliaque", "C : douleur devant (aine) → surtout la hanche", "Test le plus sensible du cluster", "B : positif → ligaments S-I postérieurs étirés"], ok: [0, 1, 2] },
      tip: "Patrick / FABER (70 %) : le MOINS sensible du cluster (tension des ADD) ; Se 0,69-0,77, Sp 0,16-1,00. La douleur doit être postérieure ; devant, c'est surtout la hanche. Variante : amener à la BMF et pousser 5× ou maintenir.",
      pages: [[DOC, 22], [DOC, 23]], msp: [] };
  }

  // ---------- Tronc vu de face (compas, repères) ----------
  const frontTrunk = (cx = 160, top = 24, hipY = 130) => {
    const navel = [cx, hipY - 24], L = [cx - 46, hipY - 4], R = [cx + 46, hipY - 4];
    let s = P(`M${cx - 62},${top} L${cx + 62},${top} Q${cx + 52},${top + 70} ${cx + 56},${hipY + 4} L${cx - 56},${hipY + 4} Q${cx - 52},${top + 70} ${cx - 62},${top}Z`, SK, SKD) +
      P(`M${cx - 56},${hipY} L${cx + 56},${hipY} L${cx + 62},${hipY + 56} L${cx + 6},${hipY + 56} L${cx},${hipY + 34} L${cx - 6},${hipY + 56} L${cx - 62},${hipY + 56}Z`, SHORT, "#1b1b24") + P(`M${cx - 56},${hipY} L${cx + 56},${hipY}`, "none", "#5a5f7a", 5) +
      C(navel[0], navel[1], 2.4, SKD) + C(L[0], L[1], 3, SKS, SKD, .8) + C(R[0], R[1], 3, SKS, SKD, .8);
    return { s, navel, L, R };
  };
  // ---------- Compas ombilic-EIAS ----------
  const compas = (dl, dr, txt, c = GRY, tape = false) => { const g = frontTrunk(160, 24, 130); const nv = g.navel, L = [160 - dl, 126], R = [160 + dr, 126]; let s = g.s;
    const leg = (e) => tape ? dash(nv, e, GRN) + P(`M${nv[0]},${nv[1]} L${e[0]},${e[1]}`, "none", "#e8c14a", 3, 'opacity=".6"') : P(`M${(nv[0] + e[0]) / 2},${nv[1] - 34} L${nv[0]},${nv[1]}`, "none", "#6b7a8c", 2.4) + P(`M${(nv[0] + e[0]) / 2},${nv[1] - 34} L${e[0]},${e[1]}`, "none", "#6b7a8c", 2.4) + C((nv[0] + e[0]) / 2, nv[1] - 34, 3, "#8a8f99", "#555", 1);
    s += leg(L) + leg(R);
    s += C(L[0], L[1], 3.2, "#c0306a", "#fff", 1.2) + C(R[0], R[1], 3.2, "#c0306a", "#fff", 1.2) + mark(nv[0], nv[1], "ombilic", 0, 18, PINK) + T(L[0] - 4, L[1] + 16, "EIAS", 7.5, PINK, "end") + T(R[0] + 4, R[1] + 16, "EIAS", 7.5, PINK, "start");
    return svg(s + T(160, 196, txt, 8.5, c), tape ? "Mesure au mètre ruban" : "Mesure au compas pouce-index"); };
  S["si-t-compas"] = { views: [[compas(46, 46, "même distance des deux côtés", GRN), "Le praticien mesure, à l'aide de son compas « pouce-index », la distance entre l'ombilic et l'EIAS et la compare avec l'autre côté."], [compas(46, 46, "ou au mètre ruban", GRY, true), "Mesure possible aussi au mètre ruban."]],
    res: [["A", compas(46, 46, "distances égales", GRN)], ["B", compas(46, 58, "côté D : distance plus longue → iliaque antérieur", RED)], ["C", compas(46, 36, "côté D : distance plus courte → iliaque postérieur", RED)]],
    q: { t: "Que conclus-tu ?", o: ["A : pas d'asymétrie", "B : distance ombilic-EIAS plus longue → iliaque antérieur", "C : distance ombilic-EIAS plus courte → iliaque postérieur", "B : iliaque postérieur"], ok: [0, 1, 2] },
    tip: "Ce test permet d'affirmer une dysfonction d'ouverture ou de fermeture de l'iliaque : on compare la distance avec l'autre côté. TM complète : iliaque antérieur → distance plus longue ; iliaque postérieur → plus courte.",
    pages: [[DOC, 74]], msp: [] };

  // ---------- Repères anatomiques ----------
  const crests = (kind) => { const g = lowBack(160, 34); let s = g.s; const y = g.hipY;
    const yl = kind === "level" ? y - 6 : y - 6, yr = kind === "hi" ? y - 18 : kind === "lo" ? y + 6 : y - 6;
    if (kind === "level") { s += palm([88, yl], 0) + palm([232, yr], 180) + dash([80, yl], [240, yr], GRY) + mark(g.eipsL[0], g.eipsL[1], "EIPS", -26, 10) + mark(g.eipsR[0], g.eipsR[1], "EIPS", 26, 10) + legend(250, 52, ["mains à plat", "sur les crêtes"], GRN, 8.5); return s; }
    s += palm([88, yl], 0) + palm([232, yr], 180) + dash([80, yl], [240, yr], RED) + C(94, yl, 3, PINK, "#fff") + C(226, yr, 3, PINK, "#fff") + T(160, 190, kind === "hi" ? "crête HAUTE du côté TFD (+)" : "crête BASSE du côté TFD (+) (droit)", 8.5, RED);
    return s; };
  const reperesFace = () => { const g = frontTrunk(160, 20, 124); let s = g.s;
    s += P(`M${g.L[0] - 6},${g.L[1] + 6} q8,2 12,-4`, "none", "#c98f6b", 5) + P(`M${g.R[0] + 6},${g.R[1] + 6} q-8,2 -12,-4`, "none", "#c98f6b", 5);
    s += mark(g.L[0], g.L[1], "EIAS (pouces dessous)", -8, -22) + mark(g.R[0], g.R[1], "EIAS", 12, -22) + mark(g.navel[0], g.navel[1], "ombilic", 0, -16, PINK);
    s += dash([160, g.navel[1] + 4], [160, 154], BLU) + C(160, 154, 3, PINK, "#fff") + T(166, 163, "pubis : branches pubiennes (« escalier »)", 7.5, BLU, "start");
    return svg(s, "Vue de face : EIAS, ombilic, pubis"); };
  const ischions = () => { let s = P("M88,20 H232 Q244,70 236,100 L84,100 Q76,70 88,20Z", SK, SKD) + P("M84,100 H236 Q250,120 244,150 L76,150 Q70,120 84,100Z", SHORT, "#1b1b24") + P("M84,100 H236", "none", "#5a5f7a", 5);
    s += P("M160,104 V150", "none", "#1b1b24", 1.5) + cap([112, 150], [112, 190], 34, 24, SK) + cap([208, 150], [208, 190], 34, 24, SK);
    s += P("M92,152 Q112,164 134,152", "none", "#c98f6b", 2) + P("M186,152 Q208,164 228,152", "none", "#c98f6b", 2);
    s += mark(112, 160, "ischion", -30, 14) + mark(208, 160, "ischion", 30, 14) + T(160, 176, "« sourire » du pli fessier", 8, BLU) + hand([118, 164], "#f6d2b4") + hand([202, 164], "#f6d2b4");
    return svg(s, "Vue de dos : ischions"); };
  S["si-t-reperes"] = { views: [[svg(crests("level"), "Debout, vue de dos : crêtes et EIPS"), "Le patient se tient debout, le praticien derrière lui ; ses mains à l'horizontal sur les crêtes ; il note la différence de hauteur."], [reperesFace(), "Debout, le praticien à genoux devant : pouces sous les EIAS (hauteur, écartement par rapport au nombril). En DD : branches pubiennes à mi-chemin ombilic-pubis."], [ischions(), "Ischions : pouces sur les tubérosités ischiatiques, sous le pli fessier ; observer le « sourire » des plis fessiers."]],
    res: [["A", svg(crests("hi"), "Debout, vue de dos")], ["B", svg(crests("lo"), "Debout, vue de dos")]],
    q: { t: "Que conclus-tu ?", o: ["A : crête haute du côté TFD (+) → vraie jambe longue, iliaque antérieur, spasme du carré des lombes ou du moyen fessier", "B : crête basse du côté TFD (+) → vraie jambe courte, iliaque postérieur, spasme de l'I-J ou du piriforme", "EIPS proéminente → iliaque postérieur ; fuyante → antérieur", "« sourire » marqué et large → iliaque antérieur", "B : crête basse → iliaque antérieur"], ok: [0, 1, 2] },
    tip: "Crête « haute » du côté TFD (+) : vraie jambe longue, iliaque ant., spasme du carré des lombes ou du moyen fessier ; « basse » : vraie jambe courte, iliaque post., spasme de l'I-J ou du piriforme. EIPS proéminente = postérieure, fuyante = antérieure ; « sourire » > marqué et large ≈ iliaque post., < marqué et court ≈ iliaque ant. Ils ne prouvent pas une asymétrie osseuse réelle : ils confirment les tests de mobilité.",
    pages: [[DOC, 69], [DOC, 71], [DOC, 73], [DOC, 74], [DOC, 75]], msp: ["reperes"] };

  // ---------- Trigger points piriforme / carré des lombes ----------
  {
    const g = lowBack(160, 34), y = g.hipY; let s = g.s;
    s += P(`M70,${34 + 14} H250`, "none", GRY, 1.2, 'stroke-dasharray="3 3"') + T(252, 52, "dernière côte", 7.5, GRY, "start") + P(`M70,${y - 10} H250`, "none", GRY, 1.2, 'stroke-dasharray="3 3"') + T(252, y - 12, "crête", 7.5, GRY, "start");
    const sac = [174, y + 4], gt = [222, y + 30], pir = mid(sac, gt), ql = [200, (34 + 14 + y - 10) / 2];
    s += dash(sac, gt, BLU) + mark(sac[0], sac[1], "bord du sacrum", -16, 26, PINK) + mark(gt[0], gt[1], "grand trochanter", 10, 16, PINK) + mark(g.eipsR[0], g.eipsR[1], "EIPS", 6, -14) +
      C(pir[0], pir[1], 6, "none", RED, 1.8) + bolt(pir[0] - 2, pir[1] - 8, .6) + T(pir[0] + 6, pir[1] - 12, "piriforme : douleur vive", 7.5, RED, "start") +
      C(ql[0], ql[1], 6, "none", RED, 1.8) + T(ql[0] + 10, ql[1] + 3, "carré des lombes", 7.5, RED, "start") + dash([ql[0], 48], [ql[0], y - 10], GRY);
    const back = svg(s, "Vue de dos, patient en DV");
    // vue de côté : patient décolle le tronc
    const o = pose.prone({ hip: [190, 126], dir: -1 }); o.neck = [146, 106]; o.head = [131, 96]; o.look = [-1, -.4]; o.n.sh = [150, 108]; o.f.sh = [152, 106]; o.n.wr = [186, 118]; o.f.wr = [188, 116];
    const k = kSide({ hip: [262, 100], neck: [222, 62], head: [210, 52], hands: [[176, 100], [182, 104]], elS: -1, feet: [[270, 184], [262, 184]] });
    const sd = svg(k.b + tableSide() + person(o) + k.a + mark(176, 102, "carré des lombes", -14, -26, RED) + T(14, 176, "le patient décolle le tronc :", 8, GRN, "start") + T(14, 187, "appui sur la partie externe des paravertébraux", 8, GRN, "start"), "Vue de côté : carré des lombes");
    S["si-t-trigger-pir"] = { views: [[back, "Piriforme : repérer l'AIL, l'EIPS et le grand trochanter ; au milieu de la droite reliant le milieu du bord latéral du sacrum au grand trochanter → douleur vive."], [sd, "Carré des lombes : à mi-distance dernière côte / crête iliaque, le patient décolle le tronc, appui sur la partie externe des paravertébraux."]],
      q: { t: "Que conclus-tu ?", o: ["Douleur vive au milieu de la droite sacrum – grand trochanter → piriforme", "Point à mi-distance dernière côte / crête iliaque, tronc décollé → carré des lombes", "Douleur vive à ce point → deltoïde", "Appui sur l'EIAS → piriforme"], ok: [0, 1] },
      tip: "TM complète : piriforme (milieu de la droite sacrum – grand trochanter) ; carré des lombes (mi-distance dernière côte / crête iliaque, patient qui décolle le tronc). Piriforme et carré des lombes sont mis en évidence p. 76.",
      pages: [[DOC, 76]], msp: [] };
  }
})();

// ===== groupe si-fonc =====
// Groupe « si-fonc » : sacro-iliaque, tests fonctionnels (TFD, TFA, Gillet, longueur de jambe, Downing, balance)
// et tests d'instabilité (ASLR, pelvic belt, Stork, prone instability, symphyse). Cours : TM Sacro-iliaque Papalia (333dc6e14e).
(function () {
  const K = window.KL;
  const { SK, SKD, SKS, HAIR, TEE, TEED, SHORT, BL, BLD, PANT, f, cap, C, P, T, arr, bolt, mark, dash, tableSide, tableTop, floor, svg,
    add, sub, mul, unit, rot, mid, pol, person, pose, merge, stool, wall, belt, push, palm, legend, angle, headTop } = K;
  const S = window.KINE_SCHEMAS;
  const G = "#2f9a8f", R = "#e5485a", B = "#2f6fb8", V = "#5a6b9a";
  const PG = n => ["333dc6e14e", n];

  // ---------- outils propres au groupe ----------
  // tête de profil (la calotte de cheveux est dessinée du côté de l'arrière du crâne)
  const headP = (c, upv, look, mood = "", hair = HAIR, r = 11) => {
    const up = unit(upv), lv = unit(look), back = unit(sub(mul(up, .75), mul(lv, .9))), p = [-back[1], back[0]];
    let s = C(c[0], c[1], r, SK, SKD) + P(`M${f(c[0] + p[0] * r)},${f(c[1] + p[1] * r)} A${r},${r} 0 0 0 ${f(c[0] - p[0] * r)},${f(c[1] - p[1] * r)} Q${f(c[0] + back[0] * 2)},${f(c[1] + back[1] * 2)} ${f(c[0] + p[0] * r)},${f(c[1] + p[1] * r)}Z`, hair);
    const eye = add(add(c, mul(lv, 6.5)), mul(up, 2.5)), mo = add(add(c, mul(lv, 7.5)), mul(up, -5)), ear = add(c, mul(lv, -1.5)), nose = add(add(c, mul(lv, r - 1)), mul(up, -.5));
    s += C(nose[0], nose[1], 2.2, SK, SKD, .9) + C(ear[0], ear[1], 2.6, SKS, SKD, .8);
    s += mood === "aie" ? P(`M${f(eye[0] - 2)},${f(eye[1] - 2)} L${f(eye[0] + 1)},${f(eye[1])} L${f(eye[0] - 2)},${f(eye[1] + 2)}`, "none", "#2f2b3a", 1.3) + C(mo[0], mo[1], 2.1, "#7a2f3a")
      : C(eye[0], eye[1], 1.6, "#2f2b3a") + C(mo[0], mo[1], 1.3, "#2f2b3a", "", 0);
    return s + C(c[0] + lv[0] * 3 - up[0] * 3, c[1] + lv[1] * 3 - up[1] * 3, 2.2, "#ff9fc0");
  };
  // personnage dont la tête de profil est redessinée par headP (o.look = [dx,dy])
  const pers = o => { if (!o.head || !Array.isArray(o.look)) return person(o);
    const kin = (o.kind || "pat") === "kine", z = o.scale || 1;
    return person(Object.assign({}, o, { head: undefined })) + cap(o.neck, mid(o.neck, o.head, .55), 9 * z * .86, 9 * z * .86, SK) + headP(o.head, sub(o.head, o.neck), o.look, o.mood, kin ? "#2f2b3a" : HAIR, 11 * z); };
  // pouce / main du kiné vue de dos : avant-bras depuis « from », paume en « pal », pouce jusqu'à « tip », doigts vers « fing »
  const thumbHand = (from, pal, tip, fing) => {
    let s = cap(from, mid(from, pal, .55), 15, 13, BL, BLD) + cap(mid(from, pal, .5), pal, 11, 10, SK);
    const fv = unit(sub(fing, pal)), n = [-fv[1], fv[0]];
    for (let i = -1.5; i <= 1.5; i++) { const a = add(pal, mul(n, i * 3.6)); s += cap(a, add(add(a, mul(sub(fing, pal), .9 - Math.abs(i) * .1)), [0, 0]), 4.6, 4, SK); }
    s += `<ellipse cx="${f(pal[0])}" cy="${f(pal[1])}" rx="10" ry="8" fill="${SK}" stroke="${SKD}" stroke-width="1.1" transform="rotate(${f(Math.atan2(fv[1], fv[0]) * 180 / Math.PI)} ${f(pal[0])} ${f(pal[1])})"/>`;
    return s + cap(pal, tip, 6.5, 5.5, SK);
  };
  // gros plan, vue de dos du bassin. o.dL / o.dR : élévation (px, vers le haut) de l'EIPS gauche / droite (G = à gauche de l'image)
  // o.thumbs : "eips" (2 pouces sous les EIPS) | "gillet" (pouce sous l'EIPS o.side + pouce sur S2) | "none" ; o.ref : lignes de départ
  const backClose = (o = {}) => {
    const dL = o.dL || 0, dR = o.dR || 0, y0 = 104, eL = [132, y0 - dL], eR = [188, y0 - dR], s2 = [160, 120];
    let s = P("M96,20 Q90,62 66,112 L56,200 H264 L254,112 Q230,62 224,20Z", SK, SKD) +
      P("M86,0 H234 L232,24 Q160,32 88,24Z", TEE, TEED) +
      P(`M60,${128} Q160,118 260,${128} L266,200 H54Z`, SHORT, "#1b1b24") + P("M160,124 L160,200", "none", "#1b1b24", 1.4) +
      P("M160,30 L160,112", "none", SKD, 1, 'stroke-dasharray="2 3"') +
      P(`M${eL[0] + 2},${eL[1] - 2} Q118,${(eL[1] + 70) / 2} 78,${86 - dL * .6}`, "none", "#c98f6b", 1.4, 'stroke-dasharray="4 3"') +
      P(`M${eR[0] - 2},${eR[1] - 2} Q202,${(eR[1] + 70) / 2} 242,${86 - dR * .6}`, "none", "#c98f6b", 1.4, 'stroke-dasharray="4 3"') +
      P(`M142,${y0 - 2} L178,${y0 - 2} L160,146Z`, "none", "#b07a55", 1, 'stroke-dasharray="3 2" opacity=".8"') +
      `<ellipse cx="${eL[0]}" cy="${eL[1]}" rx="4" ry="2.6" fill="${SKD}" opacity=".55"/><ellipse cx="${eR[0]}" cy="${eR[1]}" rx="4" ry="2.6" fill="${SKD}" opacity=".55"/>`;
    if (o.ref) s += dash([100, y0 + 4], [220, y0 + 4], V) + T(160, y0 + 16, "niveau de départ", 7, V);
    const th = o.thumbs || "eips";
    if (th === "eips") s += thumbHand([-14, 196], [eL[0] - 36, eL[1] + 16], [eL[0] - 3, eL[1] + 6], [eL[0] - 50, eL[1] - 10]) + thumbHand([334, 196], [eR[0] + 36, eR[1] + 16], [eR[0] + 3, eR[1] + 6], [eR[0] + 50, eR[1] - 10]);
    if (th === "gillet") { const e = o.side === "D" ? eR : eL, sg = o.side === "D" ? 1 : -1;
      s += thumbHand([160 + sg * 170, 214], [160 + sg * 58, e[1] + 30], [e[0] - sg, e[1] + 6], [160 + sg * 90, e[1] + 6]) +
        thumbHand([160 - sg * 170, 214], [160 - sg * 50, 150], [s2[0] - sg * 4, s2[1] + 4], [160 - sg * 80, 140]); }
    s += mark(eL[0], eL[1], "EIPS G", -14, -16) + mark(eR[0], eR[1], "EIPS D", 14, -16);
    if (o.s2) s += mark(s2[0], s2[1], "S2", 0, -10);
    return s;
  };
  // élévation de l'EIPS : flèche + étiquette
  const rise = (x, yA, yB, c) => arr([x, yA], [x, yB + 4], c);

  // ===================== TFD — test de flexion debout (p. 49-52) =====================
  { // vue de côté : patient en flexion complète (regarde à droite), kiné assis derrière, pouces sous les EIPS
    const side = (lbl) => {
      const pat = pers({ kind: "pat", neck: [222, 136], head: [230, 152], look: [0.3, 1], facing: 1,
        n: { sh: [220, 140], wr: [214, 182], elS: 1, hp: [170, 106], kn: [171, 144], an: [172, 181] },
        f: { sh: [218, 138], wr: [208, 180], elS: 1, hp: [166, 104], kn: [166, 143], an: [166, 181] } });
      const kin = pers(merge(pose.sit({ seat: [80, 148], dir: 1, kind: "kine", lean: 28 }), { n: { wr: [158, 96], elS: 1 }, f: { wr: [156, 92], elS: 1 } }));
      return floor + stool(58, 186, 44, 38) + kin + pat + mark(162, 96, "EIPS", -4, -20) + (lbl || "");
    };
    const v1 = svg(side(arr([262, 70], [262, 96]) + T(262, 62, "flexion complète", 8, R) + T(262, 110, "« toucher le bout", 7.5, V) + T(262, 120, "des pieds »", 7.5, V)), "Vue de côté : fin de flexion");
    const v2 = svg(backClose({ ref: false }) + T(160, 190, "pouces SOUS les EIPS", 8.5, R), "Vue de dos (gros plan) : départ");
    const rA = svg(backClose({ dL: 12, dR: 12, ref: true }) + rise(146, 108, 92, B) + rise(174, 108, 92, B) + T(160, 46, "les 2 EIPS montent autant", 9, G), "Vue de dos : fin de flexion");
    const rB = svg(backClose({ dL: 26, dR: 10, ref: true }) + rise(146, 108, 78, R) + rise(174, 108, 94, B) + T(160, 40, "l'EIPS G monte PLUS haut", 9, R) + T(160, 52, "(balistique plus importante)", 7.5, V), "Vue de dos : fin de flexion");
    S["si-t-tfd"] = {
      views: [[v1, "Patient debout, genoux tendus, pieds sous les coxo-fémorales ; le TM, derrière, regard à hauteur des EIPS, pouces sous les EIPS. Flexion complète du tronc, en débutant par la tête (« comme pour aller toucher le bout des pieds avec les doigts »)."],
        [v2, "Mains horizontales sur les crêtes iliaques, puis pouces placés sous les EIPS. Manœuvre préparatoire : bouger le bassin, lever les jambes (« effacer le tableau »)."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : TFD négatif (même ascension des deux EIPS)", "B : TFD positif à gauche : le côté gauche est en dysfonction iliaque", "B : dysfonction iliaque ANTÉRIEURE gauche", "B : dysfonction SACRÉE à gauche"], ok: [0, 1] },
      tip: "Le TFD localise le CÔTÉ en dysfonction (droit ou gauche) et non le type (antérieur ou postérieur) : à compléter par Gillet, longueur de jambe, Downing, balance. Genoux légèrement fléchis si ischio-jambiers hypoextensibles ; non analysable si trop de douleur.",
      pages: [PG(49), PG(50), PG(51), PG(52)], msp: ["tfd"] };
  }

  // ---------- scènes communes ----------
  const { supineSide, kine, scene, headSide, foot, hand, rotArrow } = K;
  // kiné assis derrière le patient (à gauche), mains vers « hands » (n, f)
  const kineSit = (x, hn, hf, lean = 28) => stool(x - 22, 186, 44, 38) + pers(merge(pose.sit({ seat: [x, 148], dir: 1, kind: "kine", lean }), { n: { wr: hn, elS: 1 }, f: { wr: hf, elS: 1 } }));
  // patient debout face au mur (mur à droite), appui du bout des doigts ; legN / legF : { kn, an } (null = jambe d'appui)
  const standWall = ({ legN, legF, mood } = {}) => {
    const hp = [232, 106], st = { hp, kn: [233, 144], an: [234, 181] };
    const n = Object.assign({ sh: [236, 53], wr: [281, 62], elS: 1 }, st, legN || {}), fl = Object.assign({ sh: [233, 52], wr: [279, 56], elS: 1 }, st, { hp: [229, 104], kn: [229, 143], an: [228, 181] }, legF || {});
    return pers({ kind: "pat", neck: [236, 48], head: [240, 34], look: [1, 0], facing: 1, mood, n, f: fl });
  };
  // gros plan sur les malléoles internes (vue de dessus, pieds à droite) ; G = MI gauche (en haut), D = MI droit (en bas)
  // dG / dD : décalage (px) de la malléole vers les pieds ; o.pen : trait de marquage (Départ) ; o.penG / o.penD : position du trait sur chaque jambe
  const mall = (o = {}) => {
    const dG = o.dG || 0, dD = o.dD || 0, mG = [206 + dG, 86], mD = [206 + dD, 114];
    let s = `<rect x="0" y="40" width="${o.tableEnd || 170}" height="120" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.5"/>`;
    const leg = (m, dy, far) => { const c = far ? SKS : SK;
      return cap([-10, m[1] + dy * .4], [m[0] - 4, m[1] + dy * .2], 24, 18, c) + `<ellipse cx="${f(m[0] + 13)}" cy="${f(m[1] + dy * .25)}" rx="17" ry="13" fill="${c}" stroke="${SKD}" stroke-width="1.2"/>` +
        P(`M${f(m[0] + 22)},${f(m[1] + dy * .25 - 9)} q8,9 0,18`, "none", SKD, 1); };
    s += leg(mG, -10, false) + leg(mD, 10, false);
    s += C(mG[0], mG[1] + 7, 4.5, SKS, SKD) + C(mD[0], mD[1] - 7, 4.5, SKS, SKD);
    s += T(30, 68, "MI G", 8.5, V, "start") + T(30, 140, "MI D", 8.5, V, "start");
    if (o.pen) s += P(`M${o.pen},${mG[1] - 6} V${mD[1] + 6}`, "none", "#2f2b3a", 1.6);
    if (o.penG != null) s += P(`M${o.penG},${mG[1] - 6} V${mG[1] + 12}`, "none", "#2f2b3a", 1.6);
    if (o.penD != null) s += P(`M${o.penD},${mD[1] - 12} V${mD[1] + 6}`, "none", "#2f2b3a", 1.6);
    if (o.marks !== false) s += mark(mG[0], mG[1] + 7, "malléole interne", 0, -36) + C(mD[0], mD[1] - 7, 3.2, "#c0306a", "#fff", 1.2);
    return s;
  };

  // ===================== TFA — test de flexion assis (p. 54-55) =====================
  { const side = svg(floor + stool(150, 186, 46, 40) +
      pers({ kind: "kine", neck: [96, 100], head: [106, 88], look: [1, .4], facing: -1,
        n: { sh: [98, 105], wr: [156, 128], elS: 1, hp: [64, 142], kn: [66, 182], an: [30, 183] }, f: { sh: [96, 103], wr: [154, 122], elS: 1, hp: [60, 140], kn: [58, 180], an: [24, 181] } }) +
      pers({ kind: "pat", neck: [212, 128], head: [224, 140], look: [.4, 1], facing: 1,
        n: { sh: [208, 130], wr: [192, 138], elS: -1, hp: [170, 144], kn: [208, 142], an: [210, 181] }, f: { sh: [206, 128], wr: [196, 132], elS: -1, hp: [168, 142], kn: [206, 140], an: [206, 181] } }) +
      mark(160, 128, "EIPS", -6, -26) + T(262, 60, "antéflexion maximale", 8, R) + arr([262, 66], [262, 92]) + T(262, 112, "assis, pieds à plat,", 7.5, V) + T(262, 122, "bras croisés", 7.5, V), "Vue de côté");
    const rA = svg(backClose({ dL: 12, dR: 12, ref: true }) + rise(146, 108, 92, B) + rise(174, 108, 92, B) + T(160, 46, "les 2 EIPS montent autant", 9, G), "Vue de dos : fin de flexion assis");
    const rB = svg(backClose({ dL: 10, dR: 26, ref: true }) + rise(146, 108, 94, B) + rise(174, 108, 78, R) + T(160, 40, "l'EIPS D monte PLUS haut", 9, R) + T(160, 52, "(balistique plus importante)", 7.5, V), "Vue de dos : fin de flexion assis");
    S["si-t-tfa"] = {
      views: [[side, "Patient assis sur un tabouret, pieds bien à plat, bras croisés ; le praticien, derrière lui, positionne ses pouces sous les EIPS et demande une antéflexion maximum du buste."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ? (le TFD était négatif)", o: ["A : TFD (−) et TFA (−) → investiguer autre chose (lombaire…)", "B : TFD (−) et TFA (+) → dysfonction sacrée : traiter le sacrum (côté droit)", "B : dysfonction iliaque droite : traiter l'ilium", "Si TFD (+) et TFA (+) → traiter le sacrum en priorité"], ok: [0, 1, 3] },
      tip: "En position assise, la flexion du tronc intéresse préférentiellement le sacrum par rapport aux iliaques ; le parasitage des muscles des membres inférieurs est éliminé. 4 possibilités : TFD+/TFA− → ilium ; TFD−/TFA+ → sacrum ; TFD+/TFA+ → sacrum en priorité ; TFD−/TFA− → autre chose (lombaire…).",
      pages: [PG(54), PG(55)], msp: ["tfd"] };
  }

  // ===================== Gillet – Rucklaüft (p. 56-57) =====================
  { const kineStand = (x, hn, hf) => pers(merge(pose.stand({ x, y: 184, dir: 1, kind: "kine", lean: 20 }), { n: { wr: hn, elS: 1 }, f: { wr: hf, elS: 1 } }));
    const gil = svg(floor + wall(290) + standWall({ legN: { kn: [272, 102], an: [274, 140] } }) + kineStand(168, [224, 98], [226, 112]) +
      mark(226, 96, "EIPS", -10, -22) + T(274, 166, "flexion de", 7.5, R, "end") + T(274, 176, "hanche ≥ 90°", 7.5, R, "end") + arr([254, 128], [266, 110], R, 6), "a. Gillet (vue de côté)");
    const ruck = svg(floor + wall(290) + standWall({ legN: { kn: [222, 144], an: [200, 180], toe: [212, 184] } }) + kineStand(158, [224, 98], [226, 112]) +
      mark(226, 96, "EIPS", -10, -22) + T(150, 60, "extension « glissée »", 8, R) + T(150, 70, "de hanche", 8, R) + arr([214, 176], [194, 176]), "b. Rucklaüft (vue de côté)");
    // vue de dos du patient debout : hanche gauche fléchie, pouces du kiné (derrière lui) sur l'EIPS et sur S2
    const back = svg(floor + (() => { const x = 160, p = pose.stand({ x, y: 186, back: true, z: 1.1 }), hy = p.n.hp[1];
      const pat = person(merge(p, { n: { kn: [x - 9, hy + 26], an: [x - 9, hy + 56], toe: [x - 9, hy + 54] } }));
      return pat + thumbHand([60, 150], [124, hy + 8], [x - 11, hy - 1], [x - 4, hy + 12]) + thumbHand([260, 150], [198, hy + 8], [x + 2, hy + 3], [x + 8, hy + 14]) +
        mark(x - 11, hy - 1, "EIPS", -26, -12) + mark(x + 2, hy + 3, "S2", 30, -18); })() + T(236, 150, "flexion de hanche", 7.5, R, "start") + T(236, 160, "du côté testé", 7.5, R, "start"), "Gillet : vue de dos, patient debout");
    const dos = svg(backClose({ thumbs: "gillet", side: "G", s2: true }) + T(160, 190, "pouce EIPS (mobile) + pouce S1 ou S2 (fixe)", 8, R), "Vue de dos : repères");
    const rA = svg(backClose({ thumbs: "gillet", side: "G", s2: true, dL: -12, ref: true }) + arr([132, 74], [132, 86], B) + T(160, 46, "l'EIPS G descend (sillon creusé)", 9, G), "Gillet G : vue de dos");
    const rB = svg(backClose({ thumbs: "gillet", side: "G", s2: true, ref: true }) + T(160, 46, "l'EIPS G ne descend PAS", 9, R), "Gillet G : vue de dos");
    S["si-t-gillet"] = {
      views: [[back, "Vue de dos : un pouce sur l\u2019EIPS (« mobile ») du côté testé, l\u2019autre sous S1 (« fixe ») ou sur S2."], [gil, "Debout, appui léger du bout des doigts contre un mur. Gillet : flexion de hanche ≥ 90° ; l'os iliaque homolatéral migre vers la postériorité."], [ruck, "Rucklaüft : extension « glissée » de hanche ; l'iliaque migre vers l'antériorité, l'EIPS monte vers l'avant, le sillon sacro-iliaque se comble."],
        [dos, "Repères : un pouce sur l'EIPS (« mobile ») du côté testé (ici gauche), l'autre sous S1 (« fixe ») ou sur S2."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ? (Gillet à gauche)", o: ["A : normal : l'EIPS descend vers le bas et l'arrière, creusement du sillon", "B : Gillet (+) → iliaque gauche ANTÉRIEUR", "B : Gillet (+) → iliaque gauche POSTÉRIEUR", "Si au Rucklaüft l'EIPS ne remonte pas → iliaque postérieur", "Le patient lève la cuisse opposée au côté palpé"], ok: [0, 1, 3] },
      tip: "Apprécie la mobilité de l'iliaque par rapport au sacrum. Iliaque antérieur : l'EIPS ne descend pas lors de la flexion de hanche à 90° (membre apparemment plus long, EIAS basse). Iliaque postérieur : l'EIPS ne remonte pas lors de l'extension (membre apparemment plus court, EIAS haute). Ne pas confondre avec le Stork test (Gillet inversé, côté en charge).",
      pages: [PG(56), PG(57), PG(95), PG(102)], msp: ["gillet"] };
  }

  // ===================== Longueur de jambe (p. 58-59) =====================
  { // vue de dessus : DD, pieds hors de la table, TM au bout de la table, pouces sous les malléoles
    const top = svg(tableTop(14, 40, 236, 120) + headTop(40, 100) + P("M54,84 H150 Q160,100 150,116 H54 Q46,100 54,84Z", TEE, TEED) + P("M134,84 H158 Q168,100 158,116 H134Z", SHORT) +
      cap([158, 91], [212, 93], 20, 14, SK) + cap([212, 93], [262, 95], 13, 9, SK) + cap([158, 109], [212, 107], 20, 14, SK) + cap([212, 107], [262, 105], 13, 9, SK) +
      `<ellipse cx="272" cy="90" rx="11" ry="7" fill="${SK}" stroke="${SKD}"/><ellipse cx="272" cy="110" rx="11" ry="7" fill="${SK}" stroke="${SKD}"/>` +
      cap([340, 60], [290, 82], 13, 10, BL, BLD) + cap([290, 82], [268, 96], 8, 7, SK) + cap([340, 140], [290, 118], 13, 10, BL, BLD) + cap([290, 118], [268, 104], 8, 7, SK) +
      C(264, 97, 2.6, "#c0306a", "#fff", 1) + C(264, 103, 2.6, "#c0306a", "#fff", 1) + T(262, 176, "pouces sous les malléoles internes", 7.5, "#c0306a") +
      T(30, 64, "MI G", 8, V, "start") + T(30, 144, "MI D", 8, V, "start") + T(160, 176, "", 7, V), "Vue de dessus : mesure");
    const pont = svg(tableSide() + supineSide({ L: [[150, 112], [184, 84], [206, 134]], F: [[150, 116], [180, 86], [202, 134]], armL: [[70, 122], [100, 130], [128, 134]], armF: [[70, 128], [100, 134], [126, 134]], y: 120 }) +
      arr([150, 150], [150, 126]) + T(250, 60, "1° remise à « 0 » :", 8.5, R) + T(250, 72, "2-3 « ponts »", 8, V) + T(250, 82, "(ou 2-3 triples flexions)", 7.5, V), "Vue de côté : remise à zéro");
    const rB = svg(mall({ dG: 10 }) + dash([206, 50], [206, 150], V) + T(250, 160, "MI G plus LONG", 9, R), "Gros plan : malléoles internes");
    const rC = svg(mall({ dG: -10 }) + dash([206, 50], [206, 150], V) + T(250, 160, "MI G plus COURT", 9, R), "Gros plan : malléoles internes");
    S["si-t-longueur"] = {
      views: [[pont, "1° Remise à « 0 » : le praticien effectue 2 ou 3 triples flexions des 2 MI, ou le patient réalise 2 ou 3 mouvements type « faire le pont »."],
        [top, "2° Pieds en dehors de la table, légère flexion dorsale (position neutre) ; le TM prend comme repères les malléoles internes, les rapproche et les compare (pouces sous les malléoles si elles sont peu saillantes). Position impérative, la même pour le Downing."]],
      res: [["B", rB], ["C", rC]],
      q: { t: "Que conclus-tu ? (TFD positif à gauche)", o: ["B : jambe plus longue du côté du TFD (+) → iliaque gauche probablement fixé en ANTÉRIORITÉ", "C : jambe plus courte du côté du TFD (+) → iliaque gauche POSTÉRIEUR", "B : jambe longue → iliaque postérieur", "On compare la hauteur des crêtes iliaques debout"], ok: [0, 1] },
      tip: "La jambe investiguée est celle du côté de la positivité du TFD. Fausse jambe longue = outflare (iliaque antérieur) ; fausse jambe courte = inflare (iliaque postérieur).",
      pages: [PG(58), PG(59)], msp: ["longjambe"] };
  }

  // ===================== Downing (p. 60-64) =====================
  { const L90 = [[150, 130], [154, 90], [194, 92]], other = [[150, 130], [206, 133], [260, 134]], armL = [[70, 124], [100, 128], [128, 130]], armF = [[70, 132], [100, 134], [126, 134]];
    const side = (title, txt, ex) => svg(scene(kine(232, [156, 86], [198, 94]), tableSide() + supineSide({ L: L90, F: other, armL, armF })) + ex + legend(16, 40, txt, R, 8.5), title);
    const allo = side("Allongement (vue de côté)", ["ADDuction + rotation EXTERNE", "+ traction dans l'axe fémoral"], arr([150, 104], [154, 62]) + rotArrow([176, 100], 14, 200, 330, B) + T(176, 120, "RE", 8, B));
    const racc = side("Raccourcissement (vue de côté)", ["ABDuction + rotation INTERNE", "+ impaction dans l'axe fémoral"], arr([160, 58], [156, 80]) + rotArrow([176, 100], 14, 330, 200, B) + T(176, 120, "RI", 8, B));
    const dep = svg(mall({ pen: 206 }) + T(250, 160, "Départ : marquage", 9, V) + T(250, 172, "(pieds retenus en neutre)", 7.5, V), "Gros plan : malléoles internes");
    const res = (dG, txt, c) => svg(mall({ dG, penG: 206 + dG, penD: 206 }) + dash([206, 50], [206, 150], V) + T(250, 160, txt, 8.5, c), "Gros plan : après la manœuvre (MI G)");
    const A = res(14, "décalage de 15 à 20 mm", G), Bv = res(0, "allongement = 0", R), Cv = res(0, "raccourcissement = 0", R);
    S["si-t-downing"] = {
      views: [[allo, "Test d'allongement : tend à « antérioriser » l'aile iliaque, donc à objectiver une possible fixation en postériorité. ADD + RE (+ traction dans l'axe fémoral) → mise en tension du ligament de Bertin."],
        [racc, "Test de raccourcissement : tend à « postérioriser » l'aile iliaque, donc à objectiver un possible blocage en antériorité. ABD + RI (+ impaction dans l'axe fémoral) → mise en tension du ligament ischio-fémoral."],
        [dep, "Même position que le test de longueur ; marquage préalable des malléoles ; les pieds du patient sont retenus en position neutre par les cuisses du TM. Tester d'abord la jambe saine ; triple flexion entre les manœuvres."]],
      res: [["A", A], ["B (allongement)", Bv], ["C (raccourcissement)", Cv]],
      q: { t: "Que conclus-tu ?", o: ["A : physiologique (15 à 20 mm dans chaque sens)", "B : allongement = 0 → ilium POSTÉRIEUR primaire", "C : raccourcissement = 0 → ilium ANTÉRIEUR primaire", "B : allongement = 0 → ilium antérieur primaire", "Allongement < raccourcissement → ilium postérieur secondaire"], ok: [0, 1, 2, 4] },
      tip: "Le test qui met le plus en évidence la mobilité sacro-iliaque, mais utilisé seul il n'a aucune validité. Raccourcissement < allongement → ilium antérieur secondaire. Petit (+) : rajouter une impaction dans le fût fémoral. La triple flexion rétablit la longueur initiale.",
      pages: [PG(60), PG(61), PG(62), PG(63), PG(64)], msp: ["downing"] };
  }

  // ===================== Balance (p. 65-67) =====================
  { const other = [[150, 130], [206, 133], [260, 134]], F = [[150, 132], [206, 135], [258, 136]], armL = [[70, 124], [100, 128], [128, 130]], armF = [[70, 132], [100, 134], [126, 134]];
    const side = svg(scene(kine(150, [140, 112], [158, 110]), tableSide() + supineSide({ L: other, F, armL, armF })) + mark(149, 118, "EIAS", 30, -30) + arr([150, 74], [150, 100]) +
      T(240, 60, "légère poussée vers l'arrière", 8, R) + T(240, 72, "et le dehors", 8, R) + T(46, 170, "tête à plat", 8, V), "Vue de côté");
    const top = svg(tableTop() + headTop(48, 100) + P("M62,84 H150 Q160,100 150,116 H62 Q54,100 62,84Z", TEE, TEED) + P("M138,80 H160 Q170,100 160,120 H138Z", SHORT) +
      cap([160, 92], [214, 92], 20, 14, SK) + cap([214, 92], [266, 92], 13, 9, SK) + cap([160, 108], [214, 108], 20, 14, SK) + cap([214, 108], [266, 108], 13, 9, SK) +
      P("M266,86 q12,1 14,6 q-2,5 -14,6z M266,102 q12,1 14,6 q-2,5 -14,6z", SK, SKD) +
      palm([150, 80], -90) + palm([150, 120], 90) + mark(150, 84, "EIAS G", -20, -20) + mark(150, 116, "EIAS D", -20, 26) + arr([162, 76], [170, 58]) + arr([162, 124], [170, 142]) +
      T(250, 176, "appui alterné, sens des « petits bras » auriculaires", 7, R), "Vue de dessus");
    S["si-t-balance"] = {
      views: [[side, "Patient en DD, la tête doit être à plat ; le kiné pose ses mains sur les deux EIAS et réalise une légère poussée vers l'arrière et le dehors (sens des petits bras auriculaires)."], [top, "Appui alternativement sur chaque EIAS ; on recherche des « fuites » postérieures ou des « butées » précoces."]],
      q: { t: "Que ressens-tu, que conclus-tu ?", o: ["Léger déplacement postérieur, SFC souple, remontée immédiate de l'autre EIAS, retour élastique → physiologique", "Enfoncement de l'EIAS (« fuite ») → iliaque POSTÉRIEUR", "Butée précoce et peu de remontée controlatérale → iliaque ANTÉRIEUR", "Enfoncement de l'EIAS → iliaque antérieur"], ok: [0, 1, 2] },
      tip: "Renseigne sur la qualité de la mobilité sacro-iliaque : très subjectif, toujours à comparer avec les autres tests.",
      pages: [PG(65), PG(67)], msp: ["balance"] };
  }

  // ===================== Instabilité : scènes communes =====================
  const { supineSide: sup, kine: kn, scene: sc } = K;
  const L_flat = [[150, 130], [206, 133], [260, 134]], F_flat = [[150, 132], [206, 135], [258, 136]], armL0 = [[70, 124], [100, 128], [128, 130]], armF0 = [[70, 132], [100, 134], [126, 134]];
  const aslrScene = ({ extra = "", hn = [132, 112], hf = [140, 114], bel = false, mood } = {}) =>
    sc(kn(104, hn, hf), tableSide() + sup({ L: [[150, 130], [188, 119], [226, 108]].map((p, i) => p), F: F_flat, armL: armL0, armF: armF0, mood }) + (bel ? belt([141, 114], [141, 140], 8) : "")) + extra;
  const effort = (x, y) => legend(x, y, ["Effort :", "0 aucune difficulté", "1 difficulté minime", "2 difficile", "3 assez difficile", "4 très difficile", "5 impossible", "+ la douleur"], [V, "#2f2b3a", "#2f2b3a", "#2f2b3a", "#2f2b3a", "#2f2b3a", "#2f2b3a", R], 8.5);

  // ===================== ASLR (p. 80-81) =====================
  { const raise = arr([226, 138], [226, 118], R) + T(262, 116, "20-30 cm max", 8, R) + dash([226, 112], [226, 138], R);
    const base = aslrScene({ extra: raise + mark(153, 119, "EIAS hétéro", -16, -26) });
    const a = svg(base, "Vue de côté : lever la jambe");
    const ev = svg(effort(20, 50) + T(250, 80, "genou tendu,", 8.5, V) + T(250, 91, "pied en position neutre,", 8.5, V) + T(250, 102, "sans s'accrocher", 8.5, V) + T(250, 113, "à la table", 8.5, V), "Évaluation par le patient");
    const rA = svg(aslrScene({ extra: mark(153, 119, "EIAS hétéro", -16, -26) + dash([153, 112], [153, 100], G) + T(246, 60, "l'EIAS hétéro reste en place", 8.5, G) + T(246, 72, "effort faible, pas de compensation", 8, V) }), "A : ASLR normal");
    const rB = svg(aslrScene({ mood: "aie", extra: mark(153, 119, "EIAS hétéro", -16, -26) + arr([160, 112], [160, 90], R) + T(246, 52, "l'EIAS hétéro part vers l'AVANT", 8.5, R) + T(246, 64, "(compensation), effort difficile", 8, V) + bolt(176, 118, .9) }), "B : ASLR positif");
    S["si-t-aslr"] = {
      views: [[a, "Patient en DD ; il lève la jambe activement (20-30 cm max), sans plier le genou, si possible en maintenant le pied en position neutre, sans s'accrocher à la table ni autre compensation. Le TM observe la réaction de la SI hétéro."],
        [ev, "Le patient évalue l'effort (0 : aucune difficulté, 1 : minime, 2 : difficile, 3 : assez difficile, 4 : très difficile, 5 : impossible) et la douleur."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : test négatif", "B : EIAS hétéro qui part vers l'avant → test positif (compensation)", "B : test positif → instabilité sacro-iliaque, test le plus discriminant (Se 90 %, Sp 94 %)", "B : EIAS hétéro qui part vers l'arrière → test positif"], ok: [0, 1, 2] },
      tip: "Test le plus discriminant ; Se 90 %, Sp 94 %. Le TM observe la réaction de la SI hétéro car compensation hétéro possible : si l'EIAS hétéro part vers antérieur, le test est (+). Pour faciliter (p. 81) : contraction du grand dorsal, chaîne antérieure (main sur l'épaule). TM complète : maintien ~10 s ; tremblements notés 0-10 ; stratégies d'aide = positif.",
      pages: [PG(80), PG(81)], msp: ["aslr"] };
    S["msp:aslr"] = S["si-t-aslr"];
  }

  // ===================== Pelvic belt (p. 82-83) =====================
  { const top = svg(tableTop() + headTop(48, 100) + P("M62,84 H150 Q160,100 150,116 H62 Q54,100 62,84Z", TEE, TEED) + P("M138,80 H160 Q170,100 160,120 H138Z", SHORT) +
      cap([160, 92], [214, 92], 20, 14, SK) + cap([214, 92], [266, 92], 13, 9, SK) + cap([160, 108], [214, 108], 20, 14, SK) + cap([214, 108], [266, 108], 13, 9, SK) +
      P("M266,86 q12,1 14,6 q-2,5 -14,6z M266,102 q12,1 14,6 q-2,5 -14,6z", SK, SKD) + belt([146, 74], [146, 126], 8) +
      palm([128, 76], 90) + palm([128, 124], -90) + arr([128, 62], [128, 72], R) + arr([128, 138], [128, 128], R) +
      mark(146, 100, "sangle sur les SIJ", 14, -34, "#6a4fb3") + T(160, 184, "variante : compression des ailes iliaques par le TM", 7.5, R), "Vue de dessus : sangle et compression");
    const sg = aslrScene({ bel: true, extra: raise2() + mark(141, 114, "sangle (SIJ)", -18, -24, "#6a4fb3") });
    function raise2() { return arr([226, 138], [226, 118], R) + T(262, 116, "20-30 cm max", 8, R); }
    const rA = svg(aslrScene({ bel: true, extra: mark(141, 114, "sangle (SIJ)", -18, -24, "#6a4fb3") + T(246, 52, "l'effort diminue sensiblement,", 8.5, G) + T(246, 64, "la douleur diminue", 8.5, G) }), "A : avec la sangle");
    const rB = svg(aslrScene({ bel: true, mood: "aie", extra: mark(141, 114, "sangle (SIJ)", -18, -24, "#6a4fb3") + T(246, 52, "aucune amélioration :", 8.5, R) + T(246, 64, "même effort, même douleur", 8.5, R) + bolt(176, 118, .9) }), "B : avec la sangle");
    S["si-t-belt"] = {
      views: [[svg(sg, "Vue de côté : ASLR avec sangle"), "ASLR réalisé avec une ceinture compressive au niveau des SIJ (sangle de Mulligan)."], [top, "Variantes : compression des ailes iliaques par le TM ; contraction du transverse (contrôle moteur) ; effet stabilisant."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ? (ASLR initialement difficile ou douloureux)", o: ["A : l'exercice s'améliore sensiblement et/ou la douleur diminue → instabilité", "B : aucune amélioration avec la sangle → test négatif", "A : amélioration avec la sangle → instabilité sacro-iliaque", "A : l'exercice s'améliore → instabilité de la symphyse pubienne"], ok: [0, 1, 2] },
      tip: "Positif si l'exercice s'améliore sensiblement et/ou si la D+ diminue → instabilité. Même principe que l'ASLR, avec compression (sangle ou mains) ; l'effet stabilisant est évalué.",
      pages: [PG(82), PG(83)], msp: ["aslr"] };
  }

  // ===================== Stork (p. 84-85) =====================
  { const legUp = { legF: { kn: [270, 104], an: [272, 142] } };
    const sk = (lbl) => floor + wall(290) + standWall(legUp) + kineSit(160, [224, 98], [226, 112]) + mark(226, 96, "EIPS (jambe portante)", -10, -24) + (lbl || "");
    const side = svg(sk(T(258, 170, "cuisse opposée", 7.5, R, "end") + T(258, 180, "levée à 90°", 7.5, R, "end") + arr([246, 152], [258, 128], R, 6)), "Vue de côté");
    const dos = svg(backClose({ thumbs: "gillet", side: "G", s2: true }) + T(160, 190, "pouce sous l'EIPS de la jambe PORTANTE + pouce sur S2", 7.5, R), "Vue de dos : repères");
    const rA = svg(backClose({ thumbs: "gillet", side: "G", s2: true, dL: -12, ref: true }) + arr([132, 74], [132, 86], B) + T(160, 46, "l'EIPS en charge bascule vers l'ARRIÈRE", 8.5, G) + T(160, 58, "(contrôle neuromusculaire)", 7.5, V), "A : Stork normal");
    const rB = svg(backClose({ thumbs: "gillet", side: "G", s2: true, dL: 10, ref: true }) + arr([132, 100], [132, 84], R) + bolt(100, 90, .8) + T(160, 40, "l'EIPS en charge bascule vers l'AVANT", 8.5, R) + T(160, 52, "± fasciculations", 8, V), "B : Stork pathologique");
    S["si-t-stork"] = {
      views: [[side, "Patient debout face au mur ; le TM place ses pouces sous l'EIPS de la jambe portante et sur S2 ; le patient lève la cuisse hétéro (opposée) à 90°."], [dos, "Pouces : sous l'EIPS de la jambe portante et sur S2."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : l'EIPS en charge bascule vers postérieur → normal", "B : bascule vers antérieur → instabilité de la SIJ", "B : fasciculations → instabilité", "Le pouce est placé sur l'EIPS du côté qui lève la cuisse"], ok: [0, 1, 2] },
      tip: "Stork = Gillet inversé : on palpe le côté EN CHARGE (Gillet : côté qui lève la cuisse). Hungerford 2007 ; non référencé comme tel dans la littérature. Contrôle neuromusculaire (Vleeming 2007).",
      pages: [PG(84), PG(85)], msp: ["stork"] };
    S["msp:stork"] = S["si-t-stork"];
  }

  // ===================== Prone instability test (p. 86-87) =====================
  { const TY = 106, tb = tableSide(14, 214, TY);
    const pat = (legsUp, mood) => { const hp = [196, 96];
      return pers({ kind: "pat", neck: [138, 94], head: [123, 96], look: [-1, .6], facing: 1, mood, front: false,
        n: { sh: [146, 99], wr: [122, 112], elS: -1, hp, kn: legsUp ? undefined : [204, 134], an: legsUp ? [272, 90] : [206, 170], knS: legsUp ? -1 : 1 },
        f: { sh: [144, 97], wr: [120, 110], elS: -1, hp: [194, 94], kn: legsUp ? undefined : [200, 133], an: legsUp ? [274, 87] : [201, 170], knS: legsUp ? -1 : 1 } }); };
    const sp = [176, 84];
    const scn = (legsUp, ex = "", mood) => svg(sc(kn(170, [178, 74], [182, 76]), tb + pat(legsUp, mood)) + mark(sp[0] - 14, sp[1] + 8, "épineuse", -18, -26) + arr([178, 48], [178, 68], R) + ex, legsUp ? "Vue de côté : jambes levées" : "Vue de côté : pieds au sol");
    const v1 = scn(false, T(246, 150, "pieds au sol", 8, V) + bolt(206, 60, .9), false);
    const v2 = scn(true, T(246, 130, "jambes levées", 8, V));
    const rA = scn(true, T(250, 40, "la D+ DIMINUE", 9, G) + T(250, 52, "(≥ 30 % ou disparaît)", 7.5, V));
    const rB = scn(true, T(250, 40, "la D+ est la même", 9, R) + T(250, 52, "ou augmente", 7.5, V), "aie");
    S["si-t-prone"] = {
      views: [[v1, "1° DV sur la table, pieds au sol ; pression P/A sur toutes les épineuses à la recherche d'une D+ : retenir l'étage douloureux."], [v2, "2° Le patient lève les 2 jambes, le TM appuie sur la même épineuse."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : la D+ diminue jambes levées → test positif", "B : la D+ ne diminue pas jambes levées → test négatif", "A : positif → instabilité lombaire (les extenseurs stabilisent)", "A : positif → instabilité sacro-iliaque"], ok: [0, 1, 2] },
      tip: "Test lombaire. Positif si la D+ diminue (au moins 30 % ou disparaît) jambes levées : les extenseurs stabilisent → travail de « core stability ».",
      pages: [PG(86), PG(87)], msp: ["prone"] };
    S["msp:prone"] = S["si-t-prone"];
  }

  // ===================== 4P + abduction de hanche à 45° (p. 88) =====================
  // vue de face (depuis les pieds), patient en DD sur la table
  const front = ({ flex = true, both = false, extra = "", mood } = {}) => {
    const hd = headTop(161, 90);
    let s = `<rect x="30" y="148" width="260" height="9" rx="3" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/>` + hd +
      P("M134,106 Q161,98 188,106 L190,136 H132Z", TEE, TEED) + P("M130,128 H192 L194,150 H128Z", SHORT);
    if (both) s += cap([146, 138], [140, 100], 20, 15, SK) + cap([176, 138], [182, 100], 20, 15, SK) + C(140, 96, 8, SK, SKD) + C(182, 96, 8, SK, SKD) + cap([140, 98], [140, 110], 13, 11, SK) + cap([182, 98], [182, 110], 13, 11, SK) + C(140, 112, 5.5, SK, SKD) + C(182, 112, 5.5, SK, SKD);
    else s += cap([146, 142], [146, 148], 20, 17, SK) + C(146, 148, 8, SK, SKD) + cap([178, 138], [206, 102], 20, 15, SK) + cap([206, 102], [204, 140], 14, 10, SK) + P("M198,140 h14 l2,8 h-18z", SK, SKD);
    return svg(s + extra, "Vue de face (depuis les pieds)");
  };
  { const ex1 = palm([212, 98], -40) + palm([144, 130], 0) + arr([234, 72], [214, 92], R) + dash([178, 134], [178, 80], V) + angle([178, 134], 36, -90, -45, "45°", B) + mark(143, 128, "EIAS opposée tenue", -12, -22) + T(306, 176, "compression dans l'axe du fémur", 7.5, R, "end");
    const A = front({ extra: ex1 + T(246, 50, "pas de douleur", 9, G) }), Bv = front({ extra: ex1 + bolt(168, 130, .9) + T(246, 50, "D+ dans l'AINE", 9, R) });
    const side = svg(sc(kn(232, [158, 86], [146, 114]), tableSide() + sup({ L: [[150, 130], [154, 92], [190, 114]], F: F_flat, armL: armL0, armF: armF0 })) + arr([154, 58], [154, 80], R) + T(14, 44, "hanche à 90° de flexion", 8, V, "start") + T(14, 56, "et 45° d'ABD", 8, V, "start"), "Vue de côté");
    const view45 = front({ extra: ex1 });
    S["si-t-4pabd"] = {
      views: [[side, "Patient en DD, hanche à 90° de flexion et 45° d'ABDuction. Manœuvre : le TM comprime dans l'axe."], [view45, "Vue de face : abduction de 45°, compression dans l'axe du fémur ; l'autre main tient l'EIAS opposée (TM complète)."]],
      res: [["A", A], ["B", Bv]],
      q: { t: "Que conclus-tu ?", o: ["A : pas de douleur → test négatif", "B : D+ dans l'aine → instabilité de la symphyse pubienne", "B : D+ dans l'aine → instabilité sacro-iliaque", "B : D+ lombaire → instabilité de la symphyse"], ok: [0, 1] },
      tip: "Test (+) si D+ dans l'aine = instabilité de la symphyse pubienne (SP). Dans le cours hanche, la même position est aussi un test de coxarthrose.",
      pages: [PG(88)], msp: ["symph"] };
    S["msp:symph"] = S["si-t-4pabd"];
  }

  // ===================== Adduction contre résistance (p. 89) =====================
  { const ex = palm([152, 98], 180) + palm([170, 98], 0) + arr([112, 100], [130, 100], R) + arr([208, 100], [190, 100], R) + T(161, 70, "adduction (isométrique)", 8, R) + T(161, 60, "résistance du TM aux genoux", 8, V);
    const A = front({ both: true, extra: ex + T(260, 50, "pas de douleur", 9, G) }), Bv = front({ both: true, extra: ex + bolt(161, 132, .9) + T(260, 50, "D+ dans l'AINE", 9, R) });
    const side = svg(sc(kn(232, [158, 86], [162, 94]), tableSide() + sup({ L: [[150, 130], [154, 92], [192, 108]], F: [[150, 132], [156, 93], [194, 110]], armL: armL0, armF: armF0 })) + arr([210, 84], [168, 88], R) + T(14, 44, "hanches à 90° de flexion", 8, V, "start"), "Vue de côté");
    S["si-t-addcr"] = {
      views: [[side, "DD, hanches à 90° ; le TM oppose sa résistance."], [front({ both: true, extra: ex }), "Vue de face : contraction isométrique des ADD contre la résistance du TM."]],
      res: [["A", A], ["B", Bv]],
      q: { t: "Que conclus-tu ?", o: ["A : pas de douleur → test négatif", "B : D+ dans l'aine → instabilité de la symphyse pubienne", "B : D+ dans l'aine → instabilité sacro-iliaque", "B : une décoaptation survient → on reste dans le testing (test positif)"], ok: [0, 1] },
      tip: "Contraction isométrique des ADD contre la résistance du TM ; (+) si D+ dans l'aine. Si une décoaptation survient : c'est un traitement ; à compléter par du contrôle moteur.",
      pages: [PG(89)], msp: ["symph"] };
  }
})();

// ===== groupe desmet =====
(function () {
  const K = window.KL;
  const { SK, SKD, SKS, HAIR, TEE, TEED, SHORT, BL, BLD, PANT, f, cap, C, P, T, arr, bolt, mark, dash, tableSide, tableTop, floor, svg, add, sub, mul, unit, rot, mid, pol, ik, person, pose, merge, chair, stool, angle, rotArrow, palm, push, hammer, pulse, legend, cushion, wall } = K;
  const S = window.KINE_SCHEMAS;
  const RED = "#e5485a", GRN = "#2f9a8f", BLU = "#2f6fb8", GRY = "#5a6b9a";
  const lb = (x, y, s, c = GRY, a = "middle", z = 8.5) => T(x, y, s, z, c, a);
  // trajet douloureux (radiculalgie) : pointillé rouge + éclairs
  const painPath = (pts, bolts = []) => P("M" + pts.map(p => f(p[0]) + "," + f(p[1])).join(" L"), "none", RED, 2.2, 'stroke-dasharray="4 3" opacity=".9"') + bolts.map(b => bolt(b[0], b[1], .8)).join("");

  // kiné debout vu de côté, séparé en corps (à dessiner AVANT la table) et bras (APRÈS le patient)
  // hn / hf : mains (premier plan / fond) ; lean : inclinaison du tronc vers dir
  const kineSide = (x, dir, hn, hf, { lean = 10, y = 184, elN = 1, elF = 1, look } = {}) => {
    const p = pose.stand({ x, y, dir, kind: "kine", lean });
    const arms = { kind: "kine", n: { sh: p.n.sh, wr: hn, elS: elN }, f: { sh: p.f.sh, wr: hf, elS: elF } };
    const body = Object.assign({}, p, { n: Object.assign({}, p.n, { wr: undefined }), f: Object.assign({}, p.f, { wr: undefined }) });
    if (look) body.look = look;
    return { b: person(body), a: person(arms), sh: p.n.sh };
  };
  // ===================== LASÈGUE et sensibilisations =====================
  const LAS = (() => {
    const hip = [150, 128];
    // a = angle de la jambe levée (degrés au-dessus de la table)
    const scene = ({ a = 45, mood = "", neck = false, df = false, ex = "", kx = 0 } = {}) => {
      const p = pose.supine({ hip, dir: -1 });
      const an = pol(hip, 76, -a), kn = pol(hip, 40, -a);
      if (neck) { p.head = [p.neck[0] - 10, p.neck[1] - 12]; p.look = [1, -.3]; }
      p.n = Object.assign({}, p.n, { an, kn, toe: df ? add(an, rot(unit(sub(an, hip)), -100).map(v => v * 10)) : add(an, rot(unit(sub(an, hip)), -70).map(v => v * 10)) });
      p.mood = mood;
      const k = kineSide(240 + kx, -1, add(an, [5, 4]), add(kn, [-3, -7]), { lean: 12, elN: -1, elF: -1 });
      return k.b + tableSide() + person(p) + k.a + ex;
    };
    return { hip, scene };
  })();
  const D20 = "f06f8b96b8", D21 = "f06f8b96b8";
  const dl = (doc, p, t) => `<a href="#/ortho/doc/${doc}/${p}">${t || "diapo p. " + p}</a>`;
  const RAD = ["lomb-radic", "lomb-hernie", "lomb-discale"];
  S["lomb-t-lasegue"] = {
    titre: "Manœuvre de Lasègue (et sensibilisations : Bragard, Néri, piriforme)", zone: "lomb", cat: "Test (Mme Desmet)",
    html: `<p>Patient en DD ; le thérapeute réalise une <b>flexion de hanche passive, genou en extension</b> ; le patient dit stop quand il reconnaît sa douleur. Commencer par le côté <b>controlatéral</b> (sain), puis le côté de la radiculalgie. (${dl(D20, 38)} à ${dl(D20, 42)})</p>
<p>Positif si reproduit la symptomatologie, normalement entre <b>20 et 70°</b> de flexion de hanche.</p>
<p>Douleur <b>lombaire</b> → irritation de la <b>dure-mère</b> ; <b>radiculalgie</b> → <b>Lasègue vrai</b>. Essentiellement racines <b>L5/S1</b> (négatif pour une atteinte L3). L'irritation est d'autant plus importante que le signe apparaît <b>tôt</b>.</p>
<p><b>Sensibilité 92 %, spécificité 28 %</b> → test pour déceler une radiculalgie, pas spécifiquement une HD ; intéressant quand il est négatif.</p>
<p><b>Manœuvres de sensibilisation</b> (on redescend de 10°) : <b>Bragard</b> = −10° + <b>flexion dorsale</b> de cheville ; <b>Néri</b> = + <b>flexion de nuque</b> ; −10° + <b>adduction et rotation interne</b> de hanche = <b>piriforme</b>. Si Lasègue négatif, on ne fait pas les autres. Rapprochement des racines de la partie antérieure du canal lombaire (${dl(D20, 41)}).</p>
<p><b>Faux positifs</b> : douleur liée à la prise à la cheville, tiraillement des IJ → demander si le patient <b>reconnaît sa douleur</b> ; tendinose des IJ : test aussi positif → confirmer par test isométrique.</p>
<p><b>Lasègue controlatéral positif → HD massive !!!</b> (bonne spécificité et sensibilité) (${dl(D20, 42)}).</p>`,
    src: ["lomb-R38", "lomb-R39", "lomb-R40", "lomb-R41", "lomb-R42", "lomb-syn"], pathos: RAD, pages: [[D20, 38], [D20, 39], [D20, 40], [D20, 41], [D20, 42]],
    msp: ["or_lasegue", "or_bragard", "or_neri"],
    views: [
      [svg(LAS.scene({ a: 45, ex: angle(LAS.hip, 34, -45, 0, "20-70°") + lb(14, 54, "flexion de hanche passive", RED, "start") + lb(14, 64, "genou en extension", RED, "start") }), "Lasègue : vue de côté"), "DD ; le thérapeute fléchit la hanche, genou en extension, jusqu'au « stop » du patient. Côté sain d'abord, puis côté de la radiculalgie."],
      [svg(LAS.scene({ a: 35, df: true, ex: lb(14, 54, "−10° + flexion dorsale", RED, "start") + lb(14, 64, "de cheville = Bragard", RED, "start") }), "Bragard"), "Sensibilisation : on redescend de 10°, puis flexion dorsale de cheville (Bragard)."],
      [svg(LAS.scene({ a: 35, neck: true, ex: lb(14, 54, "−10° + flexion de nuque", RED, "start") + lb(14, 64, "= Néri", RED, "start") }), "Néri"), "Sensibilisation : on redescend de 10°, puis flexion de nuque (Néri)."]],
    res: [["A", svg(LAS.scene({ a: 75, ex: lb(14, 54, "aucune douleur : négatif", GRN, "start") }), "Négatif")],
      ["B", svg(LAS.scene({ a: 45, mood: "aie", ex: painPath([[150, 120], [185, 108], [225, 90]], [[190, 100]]) + lb(14, 54, "douleur DANS la jambe", RED, "start") + lb(14, 64, "avant 70° : Lasègue vrai", RED, "start") }), "Radiculalgie")],
      ["C", svg(LAS.scene({ a: 45, mood: "aie", ex: bolt(150, 112, 1) + lb(14, 54, "douleur LOMBAIRE", RED, "start") + lb(14, 64, "irritation de la dure-mère", RED, "start") }), "Lombalgie")]],
    q: { t: "Que conclus-tu ?", o: ["A : négatif (on ne fait pas Bragard ni Néri)", "B : positif, radiculalgie → Lasègue vrai (essentiellement L5/S1)", "C : douleur lombaire → irritation de la dure-mère", "Lasègue controlatéral positif → HD massive", "Un signe qui apparaît tard témoigne d'une irritation plus importante"], ok: [0, 1, 2, 3] },
    tip: "Sensibilité 92 %, spécificité 28 % : intéressant quand il est négatif. L'irritation est d'autant plus importante que le signe apparaît tôt ; faux positifs : douleur liée à la prise à la cheville, tiraillement des IJ."
  };

  // ---------- personnage assis vu de face (ou de dos) : buste + jambes pendantes ----------
  // cx : axe ; shY : hauteur des épaules ; hd : [dx,dy] tête par rapport au cou ; aL / aR : [coude, poignet] du bras gauche / droit de l'IMAGE
  const bust = ({ cx = 160, shY = 92, hipY = 146, kind = "pat", hd = [0, -14], look, mood = "", aL, aR, legs = true, sw = 18, back = false } = {}) => {
    const neck = [cx, shY - 4], head = add(neck, hd);
    const shL = [cx - sw, shY], shR = [cx + sw, shY];
    const dL = aL || [[cx - sw - 4, shY + 26], [cx - sw - 5, shY + 50]], dR = aR || [[cx + sw + 4, shY + 26], [cx + sw + 5, shY + 50]];
    let lg = "";
    if (legs) [-1, 1].forEach(sd => { const hp = [cx + sd * 10, hipY], kn = [cx + sd * 14, hipY + 8], an = [cx + sd * 15, hipY + 36];
      lg += cap(kn, an, 12, 9, SK) + `<ellipse cx="${f(an[0] + sd * 1)}" cy="${f(an[1] + 3)}" rx="6" ry="4" fill="${SK}" stroke="${SKD}" stroke-width="1.1"/>` + cap(hp, kn, 19, 15, kind === "kine" ? PANT : SHORT, "#1b1b24") + C(kn[0], kn[1] + 2, 6.5, SK, SKD); });
    const o = { kind, front: true, neck, head, look: back ? "back" : look, mood,
      n: { sh: shL, el: dL[0], wr: dL[1], hp: [cx - 12, hipY - 2] }, f: { sh: shR, el: dR[0], wr: dR[1], hp: [cx + 12, hipY - 2] } };
    return lg + person(o);
  };
  // kiné debout DERRIÈRE un patient assis vu de face : corps (avant le patient) et bras (après)
  const kineBehind = (cx, hl, hr, { shY = 52, el, hx = 0 } = {}) => {
    const neck = [cx, shY - 4], sL = [cx - 22, shY], sR = [cx + 22, shY];
    const body = person({ kind: "kine", front: true, neck, head: [cx + hx, shY - 20], n: { sh: sL, hp: [cx - 16, shY + 80] }, f: { sh: sR, hp: [cx + 16, shY + 80] } });
    const e = el || [[sL[0] - 6, sL[1] + 24], [sR[0] + 6, sR[1] + 24]];
    const arms = (hl ? person({ kind: "kine", n: { sh: sL, el: e[0], wr: hl } }) : "") + (hr ? person({ kind: "kine", n: { sh: sR, el: e[1], wr: hr } }) : "");
    return { b: body, a: arms };
  };
  const tmr = (x, y, s) => C(x, y, 10, "#fff", GRY, 1.6) + P(`M${x},${y} V${y - 7} M${x},${y} L${x + 5},${y + 3}`, "none", GRY, 1.6) + T(x + 14, y + 4, s, 8.5, GRY, "start");
  const stoolF = (cx = 160, top = 148) => `<rect x="${cx - 32}" y="${top}" width="64" height="8" rx="4" fill="#5a6b7f"/><rect x="${cx - 3}" y="${top + 8}" width="6" height="${182 - top}" fill="#3e4a59"/><rect x="${cx - 24}" y="181" width="48" height="5" rx="2" fill="#3e4a59"/>`;

  // ===================== SLUMP =====================
  // stage : 1 délordose + flexion cervicale ; 2 + flexion de hanche / extension de genou ; 3 + flexion dorsale ; 4 + RI du MI et toux
  const SLP = (() => {
    const hp = [100, 129];
    const scene = ({ stage = 3, kx = 236, ex = "", mood = "" } = {}) => {
      const p = pose.sit({ seat: hp, dir: 1, lean: 38 });
      const nk = p.neck;
      p.head = add(nk, [11, 11]); p.look = [.55, .85];
      p.n.wr = [hp[0] - 15, hp[1] - 14]; p.n.elS = -1;
      p.f.wr = [hp[0] - 17, hp[1] - 10]; p.f.elS = -1;
      p.mood = mood;
      const kn = [hp[0] + 40, hp[1] - 2];
      let an = [kn[0] + 2, kn[1] + 37], toe;
      if (stage >= 2) { an = [kn[0] + 38, kn[1] - 3]; toe = add(an, [stage >= 3 ? 0 : 11, stage >= 3 ? -11 : 4]); }
      p.n = Object.assign({}, p.n, { kn, an, toe });
      let k = { b: "", a: "" };
      k = stage >= 2 ? kineSide(52, 1, add(an, [-3, -6]), add(p.head, [-12, -4]), { lean: 24, elN: 1, elF: 1 }) : kineSide(52, 1, add(kn, [-6, -8]), add(p.head, [-12, -4]), { lean: 14, elN: 1, elF: 1 });
      return k.b + tableSide(14, 142) + person(p) + k.a + ex;
    };
    return { hp, scene };
  })();
  S["lomb-t-slump"] = {
    titre: "Slump test", zone: "lomb", cat: "Test (Mme Desmet)",
    html: `<p>Positif si les <b>symptômes neurologiques</b> sont reproduits ; savoir le distinguer d'une raideur des IJ. (${dl(D20, 43)}, ${dl(D20, 44)})</p>
<p>Séquentiel, <b>sensibilité +++</b> : assis en <b>délordose maximale</b> → <b>flexion cervicale</b> maximale → <b>flexion de hanche + extension de genou</b> → <b>flexion dorsale</b> de cheville → rotation interne du MI → <b>toux</b>.</p>
<p>Accumulation des contraintes d'origine discale sur les racines du nerf sciatique (racines L4-L5-S1 selon la Synthèse).</p>`,
    src: ["lomb-R43", "lomb-R44", "lomb-syn"], pathos: RAD, pages: [[D20, 43], [D20, 44]], msp: ["or_slump"],
    views: [
      [svg(SLP.scene({ stage: 1, ex: lb(120, 40, "1. délordose maximale", RED, "start") + lb(120, 52, "2. flexion cervicale maximale", RED, "start") + lb(206, 112, "mains dans le dos", GRY, "start", 7.5) }), "Assis : délordose + flexion cervicale"), "Assis au bord de la table, creux poplités au contact, mains dans le dos : délordose maximale, puis flexion cervicale maximale."],
      [svg(SLP.scene({ stage: 2, ex: lb(14, 30, "3. flexion de hanche + extension de genou", RED, "start") + arr([156, 150], [186, 150]) }), "Extension du genou"), "Le thérapeute tend le genou (flexion de hanche + extension de genou), tronc et nuque restent en flexion."],
      [svg(SLP.scene({ stage: 3, ex: lb(14, 30, "4. flexion dorsale de cheville", RED, "start") + lb(14, 42, "puis RI du MI et toux", RED, "start") + arr([200, 152], [200, 128], RED) }), "Flexion dorsale"), "On ajoute la flexion dorsale de cheville, puis la rotation interne du MI et la toux ; le test s'arrête dès que les symptômes neurologiques sont reproduits."]],
    q: { t: "Que conclus-tu ?", o: ["Positif : les symptômes neurologiques du patient sont reproduits (tension sur les racines du nerf sciatique)", "Positif : une simple raideur des ischio-jambiers suffit à conclure à une atteinte radiculaire", "Le test se fait en DD, genou tendu, jusqu'au « stop » du patient (c'est le Lasègue)", "On commence par la flexion dorsale de cheville, puis la délordose maximale"], ok: [0] },
    tip: "Séquentiel, sensibilité +++ : délordose maximale → flexion cervicale → flexion de hanche + extension de genou → flexion dorsale → rotation interne du MI → toux. Savoir le distinguer d'une raideur des IJ."
  };
  // ===================== TOUX / VALSALVA =====================
  const COUGH = (() => {
    const scene = ({ mood = "", ex = "", valsalva = false } = {}) => {
      const hp = [150, 129], p = pose.sit({ seat: hp, dir: 1 }); p.mood = mood;
      p.n.wr = valsalva ? [hp[0] + 22, hp[1] - 6] : add(p.head, [8, 8]); p.n.elS = 1;
      p.n.kn = [hp[0] + 40, hp[1] - 2]; p.n.an = [hp[0] + 42, hp[1] + 34];
      const pres = arr([hp[0] - 34, hp[1] - 8], [hp[0] - 34, hp[1] - 40], RED) + arr([hp[0] - 22, hp[1] - 8], [hp[0] - 22, hp[1] - 40], RED);
      return tableSide(14, 196) + person(p) + pres + ex;
    };
    return { scene };
  })();
  S["lomb-t-toux"] = {
    titre: "Toux et manœuvre de Valsalva", zone: "lomb", cat: "Test (Mme Desmet)",
    html: `<p>Par l'<b>élévation de la pression intra-rachidienne</b> : toux, Valsalva (Milgram : retiré). (${dl(D20, 37)})</p>
<p><b>Toux, Valsalva</b> (expiration forcée contre résistance) : <b>plutôt spécifique</b> ; bonne indication d'atteinte discale (demander au patient de tousser devant nous). (${dl(D20, 49)})</p>`,
    src: ["lomb-R37", "lomb-R49", "lomb-syn"], pathos: RAD, pages: [[D20, 37], [D20, 49]], msp: ["or_toux"],
    views: [
      [svg(COUGH.scene({ ex: T(236, 70, "Toux !", 11, RED) + lb(14, 30, "pression intra-rachidienne ↑", RED, "start") }), "Toux"), "On demande au patient de tousser devant nous."],
      [svg(COUGH.scene({ valsalva: true, ex: lb(14, 30, "pression intra-rachidienne ↑", RED, "start") + lb(236, 70, "expiration forcée", RED, "start", 8) + lb(236, 81, "contre résistance", RED, "start", 8) }), "Valsalva"), "Valsalva : expiration forcée contre résistance."]],
    res: [["A", svg(COUGH.scene({ ex: lb(14, 30, "pas de douleur reproduite", GRN, "start") }), "Négatif")],
      ["B", svg(COUGH.scene({ mood: "aie", ex: bolt(138, 112, 1) + lb(14, 30, "douleur lombaire / radiculaire reproduite", RED, "start") + painPath([[140, 126], [180, 126], [196, 150], [194, 170]]) }), "Positif")]],
    q: { t: "Que conclus-tu ?", o: ["B : la toux ou le Valsalva reproduit la douleur → bonne indication d'atteinte discale", "Le test est plutôt spécifique", "Le test élève la pression intra-rachidienne", "B : douleur reproduite → arthrose facettaire"], ok: [0, 1, 2] },
    tip: "Toux, Valsalva (expiration forcée contre résistance) : plutôt spécifique ; bonne indication d'atteinte discale. Milgram : retiré du cours."
  };
  // ===================== ROT : rotulien, achilléen, Jendrassik =====================
  const ROT = (() => {
    // rotulien : patient assis sur la table, jambes pendantes ; ext = angle de la jambe (90 = pendante ; plus petit = jambe qui s'étend)
    const hp = [130, 129];
    const knee = ({ ext = 88, hit = true, mood = "", ex = "", kx = 250 } = {}) => {
      const p = pose.sit({ seat: hp, dir: 1 }); p.mood = mood;
      const kn = [hp[0] + 40, hp[1] - 2], an = pol(kn, 38, ext);
      p.n = Object.assign({}, p.n, { kn, an, wr: [hp[0] + 18, hp[1] - 5], elS: 1, toe: add(an, [8, 6]) });
      p.f = Object.assign({}, p.f, { kn: add(kn, [-3, -2]), an: [kn[0] - 1, kn[1] + 36], wr: [hp[0] + 16, hp[1] - 2] });
      const tend = add(kn, [5, 9]);
      const k = kineSide(kx, -1, add(tend, [14, -26]), add(kn, [10, -10]), { lean: 14, elN: -1, elF: -1 });
      return k.b + tableSide(14, 175) + person(p) + (hit ? hammer(tend, -150) : "") + k.a + ex;
    };
    // achilléen : patient à genoux sur une chaise (coussin), pieds dans le vide
    const achil = ({ pf = 0, ex = "" } = {}) => {
      const hip = [156, 98], kn = [158, 138], an = [122, 136];
      const o = { kind: "pat", neck: add(hip, rot([0, -56], 22)), facing: -1,
        n: { sh: add(hip, rot([0, -52], 22)), wr: [178, 72], elS: 1, hp: hip, kn, an, toe: add(an, [-3 + pf * 4, 11 - pf * 2]) },
        f: { sh: add(hip, rot([0, -50], 22)), wr: [176, 74], elS: 1, hp: add(hip, [-2, 0]), kn: add(kn, [-2, 0]), an: add(an, [0, 1]), toe: add(an, [-3, 12]) } };
      o.head = add(o.neck, [10, -12]); o.look = [1, 0];
      const k = kineSide(62, 1, [112, 108], [98, 120], { lean: 8, elN: 1, elF: 1 });
      return floor + k.b + chair(128, 186, 52, 44, -1) + cushion(132, 130, 44, 8) + person(o) + hammer([126, 130], 150) + k.a + ex;
    };
    // Jendrassik vu de face
    const jend = (ex = "") => { const cx = 160;
      const aL = [[cx - 34, 104], [cx - 5, 112]], aR = [[cx + 34, 104], [cx + 5, 112]];
      return floor + stoolF() + bust({ cx, aL, aR, hd: [0, -14], mood: "" }) + hammer([cx + 28, 166], 160) + ex; };
    return { knee, achil, jend };
  })();
  S["lomb-t-rot"] = {
    titre: "ROT du membre inférieur : rotulien, achilléen, manœuvre de Jendrassik", zone: "lomb", cat: "Test (Mme Desmet)",
    html: `<p>Patient bien relâché, <b>hors du champ visuel</b>, <b>comparatif</b>, au marteau, tendon bien mis en tension ; si diminué → compression de racine ? (${dl(D21, 52)}, ${dl(D21, 53)})</p>
<p><b>Manœuvre de Jendrassik</b> si nécessaire (MI : le patient accroche ses doigts et tire ; MS : serrer les dents).</p>
<p>2 ROT importants : <b>rotulien : L2, L3, L4</b> ; <b>achilléen : S1</b> ; <b>L5 : pas de ROT !!!</b></p>
<p>Positions : rotulien patient assis sur table ; achilléen genou sur une chaise (avec coussin), pied en dehors.</p>`,
    src: ["lomb-R52", "lomb-R53", "lomb-qe", "lomb-syn"], pathos: ["lomb-radic", "lomb-hernie"], pages: [[D21, 52], [D21, 53]], msp: ["or_reflexesmi"],
    views: [
      [svg(ROT.knee({ ex: lb(14, 30, "ROTULIEN (L2, L3, L4)", RED, "start") + lb(14, 42, "patient assis sur la table", GRY, "start", 7.5) + mark(172, 138, "tendon rotulien", -8, 26) }), "Rotulien"), "Patient assis sur la table, relâché, hors du champ visuel ; le marteau frappe le tendon, tendon bien mis en tension. Comparer avec l'autre côté."],
      [svg(ROT.achil({ ex: lb(196, 40, "ACHILLÉEN (S1)", RED, "start") + lb(196, 52, "genou sur chaise", GRY, "start", 7.5) + lb(196, 62, "(avec coussin)", GRY, "start", 7.5) + mark(124, 134, "tendon d'Achille", 10, 30) }), "Achilléen"), "Genou sur une chaise (avec coussin), pied en dehors ; percussion du tendon d'Achille."],
      [svg(ROT.jend(lb(14, 30, "Jendrassik : le patient accroche ses doigts et tire", RED, "start") + arr([138, 112], [112, 112]) + arr([182, 112], [208, 112])), "Jendrassik"), "Manœuvre de Jendrassik pour le MI : le patient accroche ses doigts et tire pendant la percussion (au MS : serrer les dents)."]],
    res: [["A", svg(ROT.knee({ ext: 55, kx: 250, ex: arr([192, 164], [212, 148], RED, 6) + lb(14, 30, "la jambe s'étend", GRN, "start") }), "Réflexe présent")],
      ["B", svg(ROT.knee({ ext: 82, ex: lb(14, 30, "réponse nettement diminuée d'un côté", RED, "start") }), "Réflexe diminué")]],
    q: { t: "Que conclus-tu ?", o: ["A : réflexe présent et symétrique : pas d'argument pour une compression", "B : diminué d'un côté → compression de racine ? (rotulien L2-L3-L4 ; achilléen S1)", "Un réflexe achilléen diminué oriente vers L5", "On doit tester le réflexe de L5 (ischio-jambiers) comme 3e ROT"], ok: [0, 1] },
    tip: "Rotulien : L2, L3, L4 ; achilléen : S1 ; L5 : pas de ROT. Jendrassik : le patient accroche ses doigts et tire (MI)."
  };
  // ===================== FORCE par racine L3-S1 =====================
  const FOR = (() => {
    const stand = (o) => { const p = pose.stand({ dir: 1, x: 150, lean: o.lean || 0 }); return merge(p, o.p || {}); };
    // L3 : se relever d'une chaise en unipodal
    const l3 = (ex = "") => { const hip = [138, 118], nk = add(hip, rot([0, -56], 24));
      const o = { kind: "pat", neck: nk, head: add(nk, rot([0, -14], 30)), look: [1, 0], facing: 1,
        n: { sh: add(nk, [0, 5]), wr: [186, 100], elS: 1, hp: hip, an: [148, 183], knS: -1 },
        f: { sh: add(nk, [-3, 6]), wr: [184, 102], elS: 1, hp: add(hip, [-2, 0]), an: [182, 150], knS: -1 } };
      return floor + chair(86, 186, 46, 44, 1) + person(o) + arr([132, 80], [132, 52], RED) + ex; };
    // L4 : marche sur les talons / dorsiflexion debout
    const l4 = (ex = "") => { const x = 150, hp = [x, 104], nk = [x, hp[1] - 56];
      const o = { kind: "pat", neck: nk, head: add(nk, [0, -14]), look: [1, 0], facing: 1,
        n: { sh: add(nk, [0, 5]), wr: [x + 4, nk[1] + 52], elS: 1, hp, an: [x + 3, 180], knS: -1, toe: [x + 14, 170] },
        f: { sh: add(nk, [-3, 6]), wr: [x - 2, nk[1] + 52], elS: 1, hp: add(hp, [-2, 0]), an: [x - 8, 180], knS: -1, toe: [x + 3, 170] } };
      return floor + person(o) + arr([x + 34, 168], [x + 34, 146], RED) + ex; };
    // S1 : marche sur la pointe des pieds (unipodal)
    const s1 = (ex = "") => { const x = 150, hp = [x, 98], nk = [x, hp[1] - 56];
      const o = { kind: "pat", neck: nk, head: add(nk, [0, -14]), look: [1, 0], facing: 1,
        n: { sh: add(nk, [0, 5]), wr: [x + 4, nk[1] + 52], elS: 1, hp, an: [x + 1, 172], knS: -1, toe: [x + 8, 182] },
        f: { sh: add(nk, [-3, 6]), wr: [x - 2, nk[1] + 52], elS: 1, hp: add(hp, [-2, 0]), an: [x - 14, 140], knS: 1, toe: [x - 22, 146] } };
      return floor + person(o) + arr([x + 34, 168], [x + 34, 140], RED) + ex; };
    // L5 : gros plan du pied, relever le gros orteil contre résistance
    const leh = (ex = "") => {
      const foot = cap([30, 140], [118, 138], 26, 18, SK) + P("M110,126 L126,126 Q150,130 172,142 Q190,146 188,156 L108,158Z", SK, SKD, 1.6) +
        cap([172, 146], [196, 128], 11, 9, SK) + C(120, 150, 4, SKS, SKD, .8);
      return `<rect x="14" y="160" width="190" height="9" rx="3" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/>` + foot + cap([226, 64], [200, 112], 12, 10, BL, BLD) + cap([200, 112], [197, 124], 8, 7, SK) +
        push([196, 120], 90, BLU, 1) + arr([180, 150], [198, 138], RED) + mark(196, 128, "gros orteil (LEH)", 24, 22) + ex; };
    return { l3, l4, l5: leh, s1 };
  })();
  S["lomb-t-force"] = {
    titre: "Force par racine L3 à S1 (muscle « révélateur »)", zone: "lomb", cat: "Test (Mme Desmet)",
    html: `<p>Tests <b>en charge</b>, <b>suffisamment longtemps</b> et <b>plusieurs fois</b> (éviter les faux négatifs ; déficit parfois très minime), comparatifs. (${dl(D21, 54)} à ${dl(D21, 57)})</p>
<p>Muscle « révélateur » : <b>L3</b> : quadriceps → se relever d'une chaise en unipodal ; <b>L4</b> : releveurs du pied → dorsiflexion debout contre résistance ou marche sur les talons ; <b>L5</b> : <b>LEH</b> (relever le gros orteil contre résistance), marche sur les talons (aussi en unipodal), + <b>moyen fessier en DLAT</b> ; <b>S1</b> : <b>marche sur la pointe des pieds</b> (aussi en unipodal).</p>
<p>Détails (${dl(D21, 57)}) : tibial antérieur (L4, L5), LEO (L5, S1), LEH (L5, S1) ; triceps sural (S1, S2), LFO et LFH (L5, S1, S2), tibial postérieur et fibulaires (L5, S1). Retenir <b>un muscle par racine</b>. Côté faible : le pied/talon descend vers le sol à la marche.</p>`,
    src: ["lomb-R54", "lomb-R55", "lomb-R56", "lomb-R57", "lomb-qe", "lomb-syn"], pathos: ["lomb-radic", "lomb-hernie"], pages: [[D21, 54], [D21, 55], [D21, 56], [D21, 57]], msp: ["or_myotomesmi"],
    views: [
      [svg(FOR.l3(lb(14, 30, "L3 : quadriceps", RED, "start") + lb(14, 42, "se relever d'une chaise en unipodal", GRY, "start", 7.5)), "L3"), "L3 : quadriceps → se relever d'une chaise en unipodal."],
      [svg(FOR.l4(lb(14, 30, "L4 : releveurs du pied", RED, "start") + lb(14, 42, "marche sur les talons", GRY, "start", 7.5)), "L4"), "L4 : releveurs du pied → dorsiflexion debout contre résistance ou marche sur les talons."],
      [svg(FOR.l5(lb(14, 30, "L5 : LEH", RED, "start") + lb(14, 42, "relever le gros orteil contre résistance", GRY, "start", 7.5) + lb(14, 54, "(+ moyen fessier en DLAT)", GRY, "start", 7.5)), "L5"), "L5 : LEH (relever le gros orteil contre résistance), marche sur les talons (aussi en unipodal), + moyen fessier en DLAT."],
      [svg(FOR.s1(lb(14, 30, "S1 : triceps sural", RED, "start") + lb(14, 42, "marche sur la pointe des pieds", GRY, "start", 7.5) + lb(14, 54, "(aussi en unipodal)", GRY, "start", 7.5)), "S1"), "S1 : marche sur la pointe des pieds (aussi en unipodal)."]],
    q: { t: "Que conclus-tu ?", o: ["L3 : quadriceps (se relever d'une chaise en unipodal)", "L4 : releveurs du pied (dorsiflexion debout contre résistance, marche sur les talons)", "L5 : LEH (relever le gros orteil contre résistance)", "S1 : triceps sural (marche sur la pointe des pieds)", "L5 : triceps sural ; S1 : quadriceps"], ok: [0, 1, 2, 3] },
    tip: "Tests en charge, suffisamment longtemps et plusieurs fois (déficit parfois très minime) ; comparatif. Retenir un muscle par racine. Côté faible : le pied/talon descend vers le sol à la marche."
  };
  // ===================== DERMATOMES L3-S1 =====================
  const DER = (() => {
    const CL = { L3: "#4f8bd6", L4: "#3fb36b", L5: "#f0a030", S1: "#b05fc9" };
    // jambes vues de face (patient debout, vu de devant) ; sd = -1 (côté image gauche) / +1
    const legs = (zones, ex = "") => { let g = ""; const X = 238;
      [-1, 1].forEach(sd => { const cx = X + sd * 27, hp = [cx, 76], kn = [cx - sd * 2, 120], an = [cx - sd * 3, 170];
        g += cap(hp, kn, 38, 26, SK) + cap(kn, an, 26, 16, SK) + P(`M${an[0] - 9},${an[1] + 2} h22 q8,0 9,9 h-40z`, SK, SKD) + C(kn[0], kn[1], 12, SK, SKD, .8); });
      g += P(`M${X - 58},50 H${X + 58} L${X + 62},84 H${X - 62}Z`, SHORT);
      const cx = X - 27, o = ".55", Z = (d, c) => P(d, c, "", 0, `opacity="${o}"`);
      if (zones) {
        g += Z(`M${cx - 15},86 H${cx + 15} V118 H${cx - 15}Z`, CL.L3) + C(cx, 120, 11, CL.L3, "", 0).replace("/>", ' opacity=".55"/>');
        g += Z(`M${cx - 19},86 H${cx - 15} V118 H${cx - 19}Z`, CL.L4) + Z(`M${cx + 9},128 H${cx + 14} V166 H${cx + 7}Z`, CL.L4) + C(cx + 8, 168, 4, CL.L4, "", 0);
        g += Z(`M${cx - 13},130 H${cx - 6} V166 H${cx - 12}Z`, CL.L5) + Z(`M${cx - 16},174 H${cx + 14} V182 H${cx - 16}Z`, CL.L5);
      }
      return g + ex; };
    // S1 : pied vu de côté (malléole externe, bord externe) et plante
    const foot = (ex = "") => {
      const side = cap([40, 100], [100, 124], 26, 20, SK) + P("M82,118 L108,116 L176,142 Q186,146 184,156 L84,158Z", SK, SKD, 1.5) + C(92, 142, 7, SKS, SKD, 1.2) +
        P("M86,150 L184,152 Q186,156 180,158 L86,160Z", CL.S1, "", 0, 'opacity=".65"') + P("M82,132 q10,-8 20,2 q-2,14 -12,16 q-10,-2 -8,-18Z", CL.S1, "", 0, 'opacity=".6"');
      const sole = P("M220,150 C214,120 232,100 262,100 C292,100 304,126 296,150 C292,172 270,176 252,172 C236,172 222,166 220,150Z", SK, SKD, 1.5) + P("M226,146 C224,124 238,108 258,106 L262,170 C240,170 228,164 226,146Z", CL.S1, "", 0, 'opacity=".6"');
      return side + sole + lb(94, 90, "malléole externe", RED, "middle", 7.5) + lb(260, 92, "plante du pied", RED, "middle", 7.5) + lb(140, 174, "bord externe", RED, "middle", 7.5) + ex; };
    const touch = (x, y) => palm([x, y], 20);
    return { legs, foot, CL, touch };
  })();
  S["lomb-t-dermatomes"] = {
    titre: "Sensibilité : dermatomes L3 à S1", zone: "lomb", cat: "Test (Mme Desmet)",
    html: `<p>Hypo- et (hyper)esthésie ; hors du champ visuel ; comparatif (les 2 côtés en même temps) ; rarement précis (variations anatomiques des dermatomes). (${dl(D21, 62)}, ${dl(D21, 63)})</p>
<p>Dermatome — <b>L3</b> : face antérieure de la cuisse et du genou ; <b>L4</b> : face latérale (de la cuisse) puis bord interne de la jambe → malléole interne ; <b>L5</b> : face externe de la jambe, bord interne et dos du pied ; <b>S1</b> : malléole externe, bord externe du pied, plante du pied. (${dl(D21, 58)} à ${dl(D21, 61)})</p>
<p>Sclérotome = partie du squelette plus sensible (à la palpation) ; toujours associé au dermatome.</p>`,
    src: ["lomb-R58", "lomb-R59", "lomb-R60", "lomb-R61", "lomb-R62", "lomb-R63", "lomb-syn"], pathos: ["lomb-radic", "lomb-hernie"], pages: [[D21, 58], [D21, 59], [D21, 60], [D21, 61], [D21, 62], [D21, 63]], msp: ["or_dermatomesmi"],
    views: [
      [svg(DER.legs({ L3: 1, L4: 1, L5: 1 }, lb(14, 38, "L3 : face antérieure cuisse, genou", DER.CL.L3, "start", 7.5) + lb(14, 49, "L4 : face latérale cuisse, bord int. jambe", DER.CL.L4, "start", 7.5) + lb(14, 60, "L5 : face externe jambe, dos du pied", DER.CL.L5, "start", 7.5) + DER.touch(204, 96) + DER.touch(272, 96) + lb(14, 78, "touche des 2 côtés,", GRY, "start", 7.5) + lb(14, 88, "hors du champ visuel", GRY, "start", 7.5)), "Dermatomes L3, L4, L5"), "Hors du champ visuel du patient, on touche les deux côtés en même temps et on compare."],
      [svg(DER.foot(), "S1 : pied"), "S1 : malléole externe, bord externe du pied, plante du pied."]],
    q: { t: "Que conclus-tu ?", o: ["L3 : face antérieure de la cuisse et du genou", "L4 : face latérale de cuisse puis bord interne de la jambe → malléole interne", "L5 : face externe de la jambe, bord interne et dos du pied", "S1 : malléole externe, bord externe du pied, plante du pied", "L5 : plante du pied ; S1 : dos du pied"], ok: [0, 1, 2, 3] },
    tip: "Hors du champ visuel, comparatif (les 2 côtés en même temps) ; rarement précis (variations anatomiques des dermatomes). Le sclérotome est toujours associé au dermatome."
  };
  // ===================== RACHIS CERVICAL / DÉFILÉ : scènes =====================
  const D3 = "3893deb961";
  const CPA = ["cerv-p-hd", "cerv-p-arthrose", "cerv-p-radic"];
  // patient assis sur un tabouret, vu de côté (regarde à droite) ; dh = décalage de la tête, hd = dir du nez
  const SIT = (() => {
    const hp = [150, 145];
    const scene = ({ dh = [0, 0], look = [1, 0], hands = null, kine = true, wr, mood = "", ex = "", kx = 92, chest = 0, armUp = null } = {}) => {
      const p = pose.sit({ seat: hp, dir: 1, y: 182 });
      p.n.kn = [hp[0] + 40, hp[1] - 2]; p.n.an = [hp[0] + 42, 181]; p.f.kn = [hp[0] + 38, hp[1] - 4]; p.f.an = [hp[0] + 40, 181];
      p.head = add(p.head, dh); p.look = look; p.mood = mood;
      if (chest) { p.neck = add(p.neck, [-chest, 0]); p.head = add(p.head, [-chest, 0]); p.n.sh = add(p.n.sh, [-chest, 0]); }
      if (wr) { p.n.wr = wr; p.n.elS = 1; }
      let k = { b: "", a: "" };
      if (hands) k = kineSide(kx, 1, hands[0], hands[1], { lean: 6, elN: 1, elF: 1 });
      return floor + k.b + stool(128, 186, 46, 32) + person(p) + k.a + ex;
    };
    return { hp, scene };
  })();
  S["cerv-t-spurling"] = {
    titre: "Spurling test", zone: "cerv", cat: "Test (Mme Desmet)",
    html: `<p><b>Sensibilité 50 %, spécificité 86 %</b> → <b>valeur clinique modérée</b>. ⚠️ voir remarques. (${dl(D3, 10)})</p>
<p>Réalisation : <b>extension + inclinaison (SB) côté douloureux</b> ; parfois décrit avec une <b>rotation côté D+</b> en plus ; <b>compression dans l'axe si pas de D+</b>.</p>
<p><b>Positif s'il reproduit ou aggrave la D+</b> du patient. Met en évidence une radiculalgie (arthrose ou hernie).</p>`,
    src: ["cerv-r10", "cerv-syn"], pathos: ["cerv-p-hd", "cerv-p-arthrose", "cerv-p-radic"], pages: [[D3, 10]], msp: ["or_spurling"],
    views: [
      [svg(floor + (() => { const k = kineBehind(160, [148, 63], [168, 77], { el: [[122, 72], [196, 84]] }); return k.b + stoolF() + bust({ hd: [-8, -13] }) + k.a; })() + lb(14, 34, "inclinaison côté douloureux", RED, "start") + arr([200, 70], [186, 80], RED, 8), "Vue de face"), "Patient assis ; le thérapeute, derrière, incline la tête du côté douloureux (D+)."],
      [svg(SIT.scene({ dh: [-9, -9], look: [.7, -.7], hands: [[142, 62], [148, 64]], ex: arr([140, 36], [140, 52], RED) + lb(200, 34, "extension + inclinaison", RED, "start") + lb(200, 45, "côté D+, puis compression", RED, "start") + lb(200, 56, "dans l'axe si pas de D+", RED, "start") }), "Vue de côté"), "Extension (+ rotation côté D+ parfois), puis compression dans l'axe si pas de D+."]],
    res: [["A", svg(SIT.scene({ dh: [-9, -9], look: [.7, -.7], hands: [[142, 62], [148, 64]], ex: lb(200, 34, "aucune douleur :", GRN, "start") + lb(200, 45, "négatif", GRN, "start") }), "Négatif")],
      ["B", svg(SIT.scene({ dh: [-9, -9], look: [.7, -.7], mood: "aie", hands: [[142, 62], [148, 64]], ex: painPath([[158, 92], [190, 96], [218, 112], [240, 132]], [[196, 98]]) + lb(200, 34, "douleur du patient", RED, "start") + lb(200, 45, "reproduite / aggravée", RED, "start") }), "Positif")]],
    q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : positif, la D+ du patient est reproduite ou aggravée → radiculalgie (arthrose ou hernie)", "Positif : il distingue la hernie de l'arthrose", "Sensibilité 50 %, spécificité 86 % : valeur clinique modérée"], ok: [0, 1, 3] },
    tip: "Extension + SB côté D+ (parfois avec rotation côté D+) ; compression dans l'axe si pas de D+. Met en évidence une radiculalgie (arthrose ou hernie), sans les distinguer."
  };
  S["cerv-t-bakody"] = {
    titre: "Signe de Bakody (shoulder abduction sign)", zone: "cerv", cat: "Test (Mme Desmet)",
    html: `<p><b>Sensibilité 46 %, spécificité 85 %</b>. (${dl(D3, 11)})</p>
<p>Atteinte du <b>plexus brachial</b> ou <b>radiculopathie (C4 à C6)</b>.</p>
<p>Patient : main posée sur la tête (épaule en abduction, coude fléchi). <b>Positif si la manœuvre DIMINUE les symptômes</b> (il faut donc une douleur au départ) : diminue la tension sur le plexus brachial.</p>`,
    src: ["cerv-r11", "cerv-syn"], pathos: ["cerv-p-hd", "cerv-p-arthrose", "cerv-p-radic"], pages: [[D3, 11]], msp: ["or_bakody"],
    views: [[svg(floor + stoolF() + bust({ aL: [[110, 72], [152, 62]] }) + lb(14, 34, "main sur la tête : épaule en abduction,", RED, "start") + lb(14, 45, "coude fléchi", RED, "start") + arr([120, 120], [120, 100], RED), "Vue de face"), "Le patient pose la main du côté douloureux sur sa tête."]],
    res: [["A", svg(floor + stoolF() + bust({ aL: [[110, 72], [152, 62]] }) + lb(14, 34, "les symptômes DIMINUENT : positif", RED, "start") + arr([200, 80], [214, 100], BLU), "Soulagement")],
      ["B", svg(floor + stoolF() + bust({ aL: [[110, 72], [152, 62]], mood: "aie" }) + painPath([[110, 100], [100, 124], [98, 146]], [[104, 118]]) + lb(14, 34, "pas de changement : négatif", GRN, "start"), "Pas de soulagement")]],
    q: { t: "Que conclus-tu ?", o: ["A : positif si la manœuvre diminue les symptômes (diminue la tension sur le plexus brachial)", "Le signe est positif quand la manœuvre reproduit la douleur", "Atteinte du plexus brachial ou radiculopathie (C4 à C6)", "Manœuvre soulageante pour la hernie discale, mais pas pour l'arthrose"], ok: [0, 2, 3] },
    tip: "Sensibilité 46 %, spécificité 85 %. Il faut une douleur au départ. Manœuvre soulageante pour la hernie discale, mais pas pour l'arthrose."
  };
  S["cerv-t-compression"] = {
    titre: "Compression cervicale axiale", zone: "cerv", cat: "Test (Mme Desmet)",
    html: `<p>Dorsalgie et radiculalgie provoquées par : <b>manœuvre de Valsalva</b> ; <b>flexion cervicale maximale</b> (synthèse : chasse le noyau vers l'arrière) ; <b>manœuvre visant à fermer le trou de conjugaison</b> ; <b>compression cervicale</b>. (${dl(D3, 9)})</p>`,
    src: ["cerv-r9", "cerv-syn"], pathos: ["cerv-p-hd"], pages: [[D3, 9], [D3, 10]], msp: ["or_compcerv"],
    views: [[svg(SIT.scene({ dh: [5, -1], hands: [[146, 62], [152, 64]], ex: arr([148, 34], [148, 52], RED) + arr([158, 34], [158, 52], RED) + lb(200, 34, "compression dans l'axe", RED, "start") }), "Vue de côté"), "Patient assis ; le thérapeute, derrière, comprime la tête dans l'axe."]],
    res: [["A", svg(SIT.scene({ dh: [5, -1], hands: [[146, 62], [152, 64]], ex: lb(200, 34, "pas de douleur", GRN, "start") }), "Négatif")],
      ["B", svg(SIT.scene({ dh: [5, -1], hands: [[146, 62], [152, 64]], mood: "aie", ex: bolt(150, 100, 1) + painPath([[156, 104], [190, 108], [220, 124], [240, 140]]) + lb(200, 34, "dorsalgie haute /", RED, "start") + lb(200, 45, "radiculalgie du bras", RED, "start") }), "Positif")]],
    q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : dorsalgie et radiculalgie provoquées par la compression → signe de hernie discale cervicale", "La compression cervicale est un signe de hernie, comme le Valsalva et la flexion cervicale maximale", "B : positif → syndrome du défilé thoracique"], ok: [0, 1, 2] },
    tip: "Hernie discale cervicale : dorsalgie et radiculalgie provoquées par Valsalva, flexion cervicale maximale, manœuvre fermant le trou de conjugaison, compression cervicale."
  };
  // ===================== DÉFILÉ THORACIQUE : Roos, Adson, Eden, Wright =====================
  const TOS = ["cerv-p-tos"];
  const wave = (amp, label, c) => svg(`<rect x="20" y="50" width="280" height="110" rx="8" fill="#fff" stroke="#cfd8e6"/>` + P(`M30,110 ` + Array.from({ length: 7 }, (_, i) => `l12,${-amp} l8,${amp * 1.6} l8,${-amp * .6} l10,${amp * .0}`).join(" "), "none", c, 2.4) + lb(160, 38, label, c, "middle", 9), "Pouls radial");
  const pulseRes = [["A", wave(26, "pouls présent (une diminution est normale)", GRN)], ["B", wave(8, "pouls diminué", GRY)], ["C", `${wave(0, "pouls aboli : positif", RED)}`]];
  const tosScene = ({ aL, aR, hd = [0, -14], ex = "", kine = null, mood = "", kineB = null } = {}) => { if (kineB) { const k = kineBehind(160, kineB[0], kineB[1], { shY: 56, el: [[122, 76], [198, 78]] }); return floor + stoolF() + k.b + bust({ aL, aR, hd, mood }) + k.a + ex; } return floor + stoolF() + bust({ aL, aR, hd, mood }) + (kine || "") + ex; };
  const fist = (x, y, open) => open ? C(x, y, 5, SK, SKD) + P(`M${x - 4},${y - 5} l-1,-5 M${x},${y - 6} l0,-6 M${x + 4},${y - 5} l1,-5`, "none", SKD, 1.6) : C(x, y, 5.5, SK, SKD);
  S["cerv-t-roos"] = {
    titre: "Test de Roos / EAST", zone: "cerv", cat: "Test (Mme Desmet)",
    html: `<p><b>Roos / EAST</b> — TOS (global) — Bras à 90° d'abduction, fermeture/ouverture des poings pendant 3 min — Positif : symptômes avant 3 min. (${dl(D3, 31)} à ${dl(D3, 35)})</p>`,
    src: ["cerv-r31", "cerv-r32", "cerv-r33", "cerv-r34", "cerv-r35", "cerv-syn"], pathos: TOS, pages: [[D3, 31], [D3, 32], [D3, 33], [D3, 34], [D3, 35]], msp: ["or_roos"],
    views: [[svg(tosScene({ aL: [[100, 92], [100, 56]], aR: [[220, 92], [220, 56]], ex: fist(100, 48, true) + fist(220, 48, false) + tmr(262, 40, "3 min") + lb(14, 120, "bras à 90° d'abduction", RED, "start") + lb(14, 131, "ouvrir / fermer les poings", RED, "start") }), "Vue de face"), "Bras à 90° d'abduction, ouverture/fermeture des poings pendant 3 minutes."]],
    res: [["A", svg(tosScene({ aL: [[100, 92], [100, 56]], aR: [[220, 92], [220, 56]], ex: fist(100, 48, true) + fist(220, 48, true) + tmr(262, 40, "3 min") + lb(14, 120, "3 min sans symptôme :", GRN, "start") + lb(14, 131, "négatif", GRN, "start") }), "Négatif")],
      ["B", svg(tosScene({ aL: [[100, 92], [100, 56]], aR: [[220, 92], [220, 56]], mood: "aie", ex: fist(100, 48, false) + fist(220, 48, false) + bolt(96, 80, .9) + tmr(262, 40, "< 3 min") + lb(14, 120, "symptômes avant 3 min :", RED, "start") + lb(14, 131, "positif", RED, "start") }), "Positif")]],
    q: { t: "Que conclus-tu ?", o: ["A : négatif (aucun symptôme pendant 3 min)", "B : positif, symptômes avant 3 min → TOS", "Positif si les symptômes apparaissent après 3 min", "Le test cible l'Adson : le défilé interscalénique"], ok: [0, 1] },
    tip: "Roos / EAST : bras à 90° d'abduction, fermeture/ouverture des poings pendant 3 min ; positif si symptômes avant 3 min. Lien de consultation (diapo p. 36) : « pas à l'examen »."
  };
  S["cerv-t-adson"] = {
    titre: "Test d'Adson", zone: "cerv", cat: "Test (Mme Desmet)",
    html: `<p><b>Adson</b> — Défilé <b>interscalénique</b> (scalènes) — Extension + rotation côté testé, inspiration profonde, pouls radial — Positif : abolition du pouls radial ou symptômes à l'inspiration profonde (une diminution est normale). (${dl(D3, 31)} à ${dl(D3, 35)})</p>`,
    src: ["cerv-r31", "cerv-r32", "cerv-syn"], pathos: TOS, pages: [[D3, 31], [D3, 32]], msp: ["or_adson"],
    views: [[svg(floor + stoolF() + (() => { const k = kineBehind(160, [144, 88], [200, 108], { shY: 60, el: [[126, 82], [210, 86]] }); return k.b + bust({ hd: [-3, -15], look: [1, -.6], aR: [[194, 120], [200, 106]] }) + k.a; })() + pulse([200, 106], "pouls radial") + lb(14, 34, "extension + rotation côté testé", RED, "start") + lb(14, 45, "inspiration profonde", RED, "start") + arr([128, 70], [118, 58], RED, 6), "Vue de face"), "Le thérapeute, derrière, prend le pouls radial ; extension + rotation de la tête côté testé, inspiration profonde."]],
    res: pulseRes,
    q: { t: "Que conclus-tu ?", o: ["A : pouls présent, pas de symptôme : négatif", "B : une diminution du pouls est normale", "C : abolition du pouls radial (ou symptômes à l'inspiration profonde) : positif → défilé interscalénique", "C : positif → pince costo-claviculaire", "C : positif → tête humérale (billot huméral)"], ok: [0, 1, 2] },
    tip: "Une diminution du pouls est normale mais une disparition non. Adson : scalènes (défilé interscalénique) ; Eden : pince costo-claviculaire ; Wright : tête humérale."
  };
  S["cerv-t-eden"] = {
    titre: "Test d'Eden", zone: "cerv", cat: "Test (Mme Desmet)",
    html: `<p><b>Eden</b> — <b>Pince costo-claviculaire</b> — Abaissement + rétropulsion de l'épaule en palpant le pouls radial pendant 1 min (en bilatéral ou avec Adson) — Positif : symptômes reproduits ou pouls aboli/diminué. (${dl(D3, 31)} à ${dl(D3, 35)})</p>`,
    src: ["cerv-r31", "cerv-r33", "cerv-syn"], pathos: TOS, pages: [[D3, 31], [D3, 33]], msp: ["or_eden"],
    views: [[svg(floor + stoolF() + (() => { const k = kineBehind(160, [138, 90], [182, 90], { shY: 56, el: [[122, 76], [198, 76]] }); return k.b + bust({ hd: [0, -14], aL: [[118, 112], [128, 130]], aR: [[202, 112], [192, 130]] }) + k.a; })() + arr([122, 78], [122, 98], RED) + arr([198, 78], [198, 98], RED) + pulse([130, 132], "pouls radial") + lb(14, 34, "épaules tirées vers le bas", RED, "start") + lb(14, 45, "et l'arrière, pouls radial 1 min", RED, "start"), "Vue de face"), "Abaissement + rétropulsion de l'épaule en palpant le pouls radial pendant 1 min."]],
    res: pulseRes,
    q: { t: "Que conclus-tu ?", o: ["A : pouls présent, pas de symptôme : négatif", "C : pouls aboli ou diminué, ou symptômes reproduits : positif → pince costo-claviculaire", "C : positif → scalènes (défilé interscalénique)", "Le test dure 3 minutes"], ok: [0, 1] },
    tip: "Eden : pince costo-claviculaire ; abaissement + rétropulsion de l'épaule, pouls radial pendant 1 min (en bilatéral ou avec Adson)."
  };
  S["cerv-t-wright"] = {
    titre: "Test de Wright", zone: "cerv", cat: "Test (Mme Desmet)",
    html: `<p><b>Wright</b> — <b>Tête humérale</b> — Prise du pouls radial ; abduction – flexion de coude 90° puis hyper-abduction — Positif : pouls aboli ou diminué, ou symptômes reproduits. (${dl(D3, 31)} à ${dl(D3, 35)})</p>`,
    src: ["cerv-r31", "cerv-r34", "cerv-syn"], pathos: TOS, pages: [[D3, 31], [D3, 34]], msp: ["or_wright"],
    views: [[svg(tosScene({ aL: [[100, 92], [100, 56]], aR: [[220, 98], [226, 124]], kineB: [[100, 58], [182, 86]], ex: pulse([100, 54], "pouls radial") + lb(200, 34, "abduction + coude à 90°", RED, "start") + lb(200, 45, "puis hyper-abduction", RED, "start") }), "1. Abduction, coude à 90°"), "Prise du pouls radial ; abduction – flexion de coude 90°."],
      [svg(tosScene({ aL: [[124, 60], [128, 26]], aR: [[220, 98], [226, 124]], kineB: [[128, 28], [182, 86]], ex: pulse([128, 24], "pouls radial") + arr([96, 74], [104, 50], RED, 6) + lb(200, 34, "hyper-abduction", RED, "start") }), "2. Hyper-abduction"), "Puis hyper-abduction, en cherchant le pouls et les symptômes."]],
    res: pulseRes,
    q: { t: "Que conclus-tu ?", o: ["A : pouls présent, pas de symptôme : négatif", "C : pouls aboli ou diminué, ou symptômes reproduits : positif → tête humérale (billot huméral)", "C : positif → pince costo-claviculaire", "Le patient ouvre et ferme les poings pendant 3 min"], ok: [0, 1] },
    tip: "Wright : tête humérale (syndrome du billot huméral sous la clavicule) ; abduction – flexion de coude 90° puis hyper-abduction."
  };
  // ===================== TESTS MSP SEULS =====================
  const msp = (id, o) => { S["msp:" + id] = Object.assign({ msp: [id] }, o); };
  const TB = (x0, x1) => tableSide(x0, x1);
  // ---- Léri (nerf fémoral)
  const LERI = ({ mood = "", ex = "", flex = 90 } = {}) => {
    const p = pose.prone({ hip: [130, 126], dir: -1 }); p.mood = mood;
    const kn = [169, 116], an = pol(kn, 38, -flex);
    p.n = Object.assign({}, p.n, { kn, an, toe: add(an, [-3, -10]) });
    const k = kineSide(214, -1, add(an, [5, -3]), [152, 116], { lean: 14, elN: -1, elF: -1 });
    return k.b + TB(14, 306) + person(p) + k.a + ex;
  };
  msp("or_leri", {
    titre: "Test de Léri (Prone Knee Bend, nerf fémoral)", zone: "lomb", cat: "Test MSP",
    views: [[svg(LERI({ ex: lb(14, 34, "procubitus :", RED, "start") + lb(14, 45, "flexion de genou à partir de 90°", RED, "start") + lb(14, 56, "+ extension de cuisse d'environ 15°", RED, "start") + arr([150, 96], [150, 78], RED) }), "Vue de côté"), "Procubitus ; le kiné fléchit progressivement le genou (à partir de 90°) avec une extension de cuisse d'environ 15°. Variante en décubitus latéral, avec ou sans flexion de nuque (« slump knee bend »)."]],
    res: [["A", svg(LERI({ flex: 120, ex: lb(14, 34, "aucune douleur", GRN, "start") }), "Négatif")],
      ["B", svg(LERI({ flex: 120, mood: "aie", ex: bolt(156, 112, 1) + painPath([[132, 114], [156, 112], [176, 118]]) + lb(14, 34, "douleur face antérieure de cuisse", RED, "start") + lb(14, 45, "aine / antéro-interne = L3 ;", RED, "start", 7.5) + lb(14, 55, "jusqu'au tibia = L4", RED, "start", 7.5) }), "Positif")]],
    q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : douleur vive à la face antérieure de la cuisse → cruralgie (nerf fémoral, L3-L4)", "Douleur à l'aine et face antéro-interne de la cuisse → L3 ; jusqu'au tibia → L4", "Si la flexion de nuque majore la douleur : origine radiculaire plutôt que musculaire", "Positif → atteinte du nerf sciatique (L5-S1)"], ok: [0, 1, 2, 3] },
    tip: "Ne pas confondre avec l'extensibilité du droit fémoral, testée dans la même position."
  });
  // ---- Roger-Bikelas, ULNT
  const ARMV = ({ aL, aR, hd = [0, -14], ex = "" }) => floor + stoolF() + bust({ aL, aR, hd }) + ex;
  msp("or_rogerbikelas", {
    titre: "Test de Roger-Bikelas (« Lasègue du membre supérieur »)", zone: "cerv", cat: "Test MSP",
    views: [[svg(ARMV({ aL: [[108, 92], [78, 92]], aR: undefined, hd: [7, -13], ex: lb(14, 34, "MS mis en tension (« Lasègue du bras »)", RED, "start") + lb(14, 45, "inclinaison controlatérale du cou : ↑ symptômes", RED, "start") + arr([186, 64], [200, 70], RED, 6) }), "Vue de face"), "Schéma indicatif : position non détaillée dans les cours ; on compare gauche et droite, l'inclinaison controlatérale du cou augmente les symptômes."]],
    q: { t: "Que conclus-tu ?", o: ["Positif : reproduction des symptômes du patient (augmentés par l'inclinaison controlatérale du cou)", "Évalue l'importance d'une névralgie cervico-brachiale (provocation)", "Test très sensible, peu spécifique", "Test de choix du syndrome du défilé thoracique"], ok: [0, 1, 2] },
    tip: "Très sensible, peu spécifique ; on compare gauche et droite."
  });
  msp("or_ulnt", {
    titre: "Tests neurodynamiques du membre supérieur (ULNT 1, 2, 3)", zone: "cerv", cat: "Test MSP",
    views: [
      [svg(ARMV({ aL: [[100, 92], [66, 92]], ex: lb(14, 34, "ULNT 1 : nerf médian (C5 à T1)", RED, "start") }), "ULNT 1"), "Schéma indicatif (positions non détaillées dans les cours)."],
      [svg(ARMV({ aL: [[108, 104], [92, 132]], ex: lb(14, 34, "ULNT 2 : nerf radial (C6 à T1)", RED, "start") }), "ULNT 2"), "Schéma indicatif (positions non détaillées dans les cours)."],
      [svg(ARMV({ aL: [[96, 88], [128, 70]], ex: lb(14, 34, "ULNT 3 : nerf ulnaire (C8-T1)", RED, "start") }), "ULNT 3"), "Schéma indicatif (positions non détaillées dans les cours)."]],
    q: { t: "Que conclus-tu ?", o: ["ULNT 1 : nerf médian ; ULNT 2 : nerf radial ; ULNT 3 : nerf ulnaire", "Positif : reproduction de la douleur ou des symptômes de consultation, ou amplitude très inférieure au côté opposé", "ULNT 1 : nerf ulnaire ; ULNT 3 : nerf médian", "Médian : racines C5 à T1 ; radial : C6 à T1 ; ulnaire : C8-T1"], ok: [0, 1, 3] },
    tip: "À utiliser en cas de névralgie cervico-brachiale ; comparer avec le côté opposé ; Se et Sp différentes selon les pathologies."
  });
  // ---- Supinateur inversé
  const SUP = ({ ex = "", mood = "" } = {}) => SIT.scene({ wr: [190, 128], mood, hands: [[196, 112], [190, 126]], kx: 262, ex });
  msp("or_supinv", {
    titre: "Signe du supinateur inversé (myélopathie cervicale)", zone: "cerv", cat: "Test MSP",
    views: [[svg(SUP({ ex: hammer([192, 128], 150) + lb(14, 34, "percussion du supinateur (brachio-radial)", RED, "start") }), "Vue de côté"), "Percussion du muscle supinateur (brachio-radial) et observation de la réponse."]],
    res: [["A", svg(SUP({ ex: arr([176, 122], [166, 104], RED, -6) + lb(14, 34, "réponse normale", GRN, "start") }), "Réponse normale")],
      ["B", svg(SUP({ ex: arr([176, 122], [206, 118], RED) + lb(14, 34, "extension du coude + pronation", RED, "start") + lb(14, 45, "(réponse inversée)", RED, "start") }), "Réponse inversée")]],
    q: { t: "Que conclus-tu ?", o: ["A : réponse normale", "B : extension du coude + pronation (réponse inversée) : signe positif → myélopathie cervicale", "B : positif → radiculalgie C6 simple", "C'est un des 5 éléments de la règle de prédiction de la myélopathie (avec âge > 45 ans, Hoffmann, Babinski, anomalie de la marche)"], ok: [0, 1, 3] },
    tip: "Un des 5 éléments de la règle de prédiction de la myélopathie (cours « approche multi »)."
  });
  // ---- Rancurel, Kleyne, Tillaux
  const RANC = ({ ex = "" } = {}) => { const p = pose.supine({ hip: [220, 126], dir: -1 }); p.head = add(p.head, [-6, 14]); p.look = [.2, -1];
    const k = kineSide(60, 1, [118, 142], [112, 124], { lean: 6, elN: 1, elF: 1 });
    return k.b + TB(150, 312) + person(p) + k.a + ex; };
  msp("or_rancurel", {
    titre: "Test de Rancurel (artère vertébrale)", zone: "cerv", cat: "Test MSP",
    views: [[svg(RANC({ ex: lb(150, 34, "tête hors de la table", RED, "start") + lb(150, 45, "extension + rotation maximale", RED, "start") + lb(150, 56, "côté opposé à l'artère testée", RED, "start") + rotArrow([126, 134], 22, 200, 320, RED) }), "Vue de côté"), "Décubitus dorsal, tête hors de la table ; le praticien, à la tête, tient le menton d'une main et la région pariétale de l'autre ; il amène PROGRESSIVEMENT la tête en extension et rotation maximale du côté opposé à l'artère testée et maintient 10 à 15 s."]],
    q: { t: "Que conclus-tu ?", o: ["Positif : vertige avec nystagmus, nausées ou bourdonnements d'oreille (diminution du flux artériel)", "Syndrome vertébro-basilaire (Barré-Liéou)", "Examen de référence : doppler", "Positif : douleur lombaire reproduite"], ok: [0, 1, 2] },
    tip: "Pas pour tout patient (plutôt personne âgée, hypertendue, diabétique) ; maintien 10 à 15 s ; examen de référence : doppler."
  });
  msp("or_kleyne", {
    titre: "Test de Kleyne (artère vertébrale)", zone: "cerv", cat: "Test MSP",
    views: [[svg(SIT.scene({ dh: [-9, -9], look: [.7, -.7], hands: [[138, 74], [142, 72]], ex: lb(200, 34, "extension progressive", RED, "start") + lb(200, 45, "compression des 2 artères", RED, "start") + lb(200, 56, "vertébrales, 30 à 45 s", RED, "start") }), "Vue de côté"), "Patient assis ; le praticien amène progressivement le rachis cervical en extension et comprime les deux artères vertébrales (30 à 45 s)."]],
    q: { t: "Que conclus-tu ?", o: ["Positif : vertiges ou nystagmus", "Syndrome vertébro-basilaire", "Patient en décubitus dorsal, tête hors de la table (c'est Rancurel)", "Positif : douleur du bras reproduite (radiculalgie)"], ok: [0, 1] },
    tip: "Le cours décrit aussi l'appui des pouces 30 s à 1 min dans le triangle de Tillaux (sous-occipital, bilatéral)."
  });
  msp("or_tillaux", {
    titre: "Test de Tillaux (artère vertébrale)", zone: "cerv", cat: "Test MSP",
    views: [[svg(C(160, 100, 40, SK, SKD) + P("M120,100 a40,40 0 0 1 80,0 q-20,-14 -40,-12 q-20,-2 -40,12z", HAIR) + C(160, 100, 40, "none", SKD).replace("/>", ' />') + cap([160, 138], [160, 180], 28, 32, SK) +
      C(160, 100, 40, HAIR, "#2e1f16") + C(121, 104, 6, SK, SKD, .8) + C(199, 104, 6, SK, SKD, .8) + cap([140, 140], [147, 130], 12, 11, "#f6d2b4") + cap([180, 140], [173, 130], 12, 11, "#f6d2b4") + mark(160, 136, "triangle de Tillaux", 50, 22) + lb(160, 190, "(région sous-occipitale)", RED, "middle", 7.5) + lb(14, 34, "appui des 2 pouces, 30 s à 1 min", RED, "start") + arr([140, 160], [146, 144], RED) + arr([180, 160], [174, 144], RED), "Vue de dos"), "Appui des deux pouces, de façon bilatérale, pendant 30 s à 1 min dans la région sous-occipitale, dans le triangle de Tillaux (trigone de l'artère vertébrale : grand droit postérieur, oblique inférieur et oblique supérieur de la tête)."]],
    q: { t: "Que conclus-tu ?", o: ["Appui bilatéral des pouces dans la région sous-occipitale, 30 s à 1 min", "Test voisin de Rancurel et de Kleyne, qui sont positifs en cas de vertiges ou de nystagmus", "Le critère de positivité de Tillaux n'est pas précisé dans les cours", "Appui sur l'épineuse douloureuse en procubitus"], ok: [0, 1, 2] },
    tip: "Cité à côté des tests de Rancurel et de Kleyne ; syndrome vertébro-basilaire (Barré-Liéou)."
  });
  // ---- Flexion-rotation cervicale
  const FR = (deg, ex = "") => { const hx = 160, hy = 100, g = `<g transform="rotate(${deg} ${hx} ${hy})">` + headTopX(hx, hy) + `</g>`;
    return `<rect x="110" y="60" width="100" height="120" rx="14" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4" opacity=".5"/>` + P("M130,150 q30,-18 60,0 v26 h-60z", TEE, TEED) + g + cap([110, 100], [140, 96], 10, 9, BL, BLD) + cap([210, 100], [180, 96], 10, 9, BL, BLD) + ex; };
  const headTopX = (x, y) => C(x, y, 22, SK, SKD) + P(`M${x - 22},${y} a22,22 0 0 1 44,0 q-22,-8 -44,0z`, HAIR) + C(x - 23, y + 2, 4, SKS, SKD, .8) + C(x + 23, y + 2, 4, SKS, SKD, .8) + P(`M${x - 3},${y + 20} l3,5 l3,-5`, "none", SKD, 1.4);
  msp("flexrot", {
    titre: "Test de flexion-rotation cervicale", zone: "cerv", cat: "Test MSP",
    views: [[svg((() => { const p = pose.supine({ hip: [220, 126], dir: -1 }); p.head = [p.neck[0] - 10, p.neck[1] - 12]; p.look = [1, .2]; const k = kineSide(60, 1, [128, 134], [120, 120], { lean: 6, elN: 1, elF: 1 }); return k.b + TB(14, 312) + person(p) + k.a + lb(150, 34, "flexion cervicale maximale", RED, "start") + rotArrow([126, 116], 18, 200, 320, RED); })(), "Vue de côté"), "Patient couché (ou assis), flexion cervicale maximale."],
      [svg(FR(40, lb(14, 34, "rotation de chaque côté", RED, "start") + lb(14, 45, "amplitude comparée", RED, "start") + rotArrow([160, 100], 38, -60, -10, RED)), "Vue de dessus"), "Le kiné amène la rotation de chaque côté et compare les amplitudes."]],
    res: [["A", svg(FR(50, lb(14, 34, "rotation ≥ 45°, symétrique", GRN, "start")), "Normal")], ["B", svg(FR(25, lb(14, 34, "moins de 45° (ou asymétrie)", RED, "start")), "Limité")]],
    q: { t: "Que conclus-tu ?", o: ["A : rotation suffisante des deux côtés", "B : moins de 45° de rotation (ou asymétrie) → investiguer la charnière occipito-atlo-axoïdienne (dysfonction C1-C2)", "B : positif → hernie discale C6-C7", "Le test évalue la rotation de C1-C2 (céphalées cervicogènes, cervicalgie)"], ok: [0, 1, 3] },
    tip: "Moins de 45° de rotation (ou asymétrie) : investiguer la charnière occipito-atlo-axoïdienne."
  });
})();

// ===== groupe msp-rachis =====
(function () {
  const K = window.KL;
  const { SK, SKD, SKS, HAIR, TEE, TEED, SHORT, BL, BLD, PANT, TBL, f, cap, C, P, T, hand, head, arr, bolt, mark, dash, tableSide, tableTop, floor, svg,
    add, sub, mul, unit, rot, mid, pol, ik, L, person, chair, stool, wall, step, cushion, belt, angle, rotArrow, palm, push, legend, merge, pose } = K;
  const S = window.KINE_SCHEMAS;
  const RED = "#e5485a", GRN = "#2f9a8f", BLU = "#2f6fb8", GRY = "#5a6b9a", PINK = "#c0306a";
  // ---------- outils propres au groupe ----------
  // manomètre du Stabilizer : centre c, rayon r, valeur v (0-200 mmHg)
  const gauge = (c, r, v, lab = true, ghost = null) => { const ang = x => 135 + x / 200 * 270; let s = C(c[0], c[1], r + 3, "#2f3566") + C(c[0], c[1], r, "#fff", "#2f3566", 1.5);
    for (let x = 0; x <= 200; x += 10) { const a = ang(x), big = x % 20 === 0; s += P(`M${f(pol(c, r - (big ? 7 : 4), a)[0])},${f(pol(c, r - (big ? 7 : 4), a)[1])} L${f(pol(c, r - 1, a)[0])},${f(pol(c, r - 1, a)[1])}`, "none", "#2f3566", big ? 1.3 : .8);
      if (lab && x % 40 === 0 && r > 30) { const q = pol(c, r - 15, a); s += `<text x="${f(q[0])}" y="${f(q[1] + 3)}" font-size="7.5" font-weight="800" fill="#2f3566" text-anchor="middle" font-family="Nunito,sans-serif">${x}</text>`; } }
    if (ghost !== null) { const g = pol(c, r - 6, ang(ghost)); s += P(`M${c[0]},${c[1]} L${f(g[0])},${f(g[1])}`, "none", "#9aa6c4", 1.6, 'stroke-dasharray="2 2"'); }
    const e = pol(c, r - 5, ang(v)); return s + P(`M${c[0]},${c[1]} L${f(e[0])},${f(e[1])}`, "none", RED, 2.2) + C(c[0], c[1], 3, "#2f3566"); };
  const pad = (x, y, w = 34, h = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#6fc3ef" stroke="#2c8fc4" stroke-width="1.2"/>`;
  const tube = (a, b) => P(`M${f(a[0])},${f(a[1])} Q${f((a[0] + b[0]) / 2)},${f(Math.max(a[1], b[1]) + 14)} ${f(b[0])},${f(b[1])}`, "none", "#9aa6c4", 1.6);
  const chrono = (x, y, t) => C(x, y, 11, "#fff", "#2f3566", 2) + P(`M${x - 3},${y - 14} h6`, "none", "#2f3566", 2.4) + P(`M${x},${y} L${x + 5},${y - 6}`, "none", RED, 1.6) + T(x + 15, y + 3, t, 8, "#2f3566", "start");
  // rachis vu de dos : épineuses de a à b
  const spineDots = (a, b, n = 8, col = "#8a5a44") => { let s = ""; for (let i = 0; i < n; i++) { const p = mid(a, b, i / (n - 1)); s += C(p[0], p[1], 1.4, col); } return s; };
  const ruler = (a, b, lab, col = BLU, side = 1, a2 = "start") => { const m = mid(a, b); return P(`M${f(a[0])},${f(a[1])} L${f(b[0])},${f(b[1])}`, "none", col, 1.5) + P(`M${f(a[0] - 3)},${f(a[1])} h6 M${f(b[0] - 3)},${f(b[1])} h6`, "none", col, 1.5) + (lab ? T(m[0] + side * 6, m[1] + 3, lab, 7.5, col, a2) : ""); };
  const NU = { shirt: SK, shirtD: SKD };       // patient torse nu (examen du rachis)
  // patient debout vu de côté, penché en avant de « lean » degrés (dir = sens du regard) ; renvoie {s, back(t), o}
  const bend = ({ x = 150, lean = 0, dir = 1, nu = true, kind = "pat", wr, extra = {}, z = 1.2 } = {}) => {
    const b = pose.stand({ x, dir, lean, kind, z }), pel = [x, b.n.hp[1]], u = unit(sub(b.neck, pel)), backN = mul([-u[1], u[0]], -dir);
    const hd = lean > 30 ? add(add(b.neck, mul(u, 12 * z)), [0, 5 * z]) : b.head;
    const o = merge(b, Object.assign({ head: hd, look: lean > 30 ? [dir, .9] : [dir, 0] }, nu ? NU : {}, extra));
    if (wr) { o.n = Object.assign({}, o.n, { wr: wr[0] }); o.f = Object.assign({}, o.f, { wr: wr[1] }); }
    const back = t => add(mid(pel, b.neck, t), mul(backN, 11.5 * z));
    return { s: person(o), back, o, pel, neck: b.neck, u };
  };
  // patient debout vu de dos, torse nu (gros personnage) : x centre ; options d'inclinaison du bassin / décalage
  const backFig = ({ x = 160, tilt = 0, shL = 0, shR = 0, hump = 0, arms = "down", hipShift = 0, nu = true, incl = 0, twist = 0 } = {}) => {
    const top = 52, wy = 100, hy = 116, pL = [x - 20 + hipShift, hy + tilt / 2], pR = [x + 20 + hipShift, hy - tilt / 2];
    const sL = [x - 27, top + 6 + shL], sR = [x + 27, top + 6 + shR];
    let s = "";
    // jambes
    s += cap([x - 10 + hipShift, hy + 4], [x - 11, 150], 18, 13, SK) + cap([x - 11, 150], [x - 11, 178], 13, 10, SK) + `<ellipse cx="${x - 13}" cy="181" rx="9" ry="4" fill="${SK}" stroke="${SKD}"/>`;
    s += cap([x + 10 + hipShift, hy + 4], [x + 11, 150], 18, 13, SK) + cap([x + 11, 150], [x + 11, 178], 13, 10, SK) + `<ellipse cx="${x + 13}" cy="181" rx="9" ry="4" fill="${SK}" stroke="${SKD}"/>`;
    let up = "";
    // bras (derrière)
    const arm = (sh, side) => arms === "down" ? cap(sh, [sh[0] + side * 5, sh[1] + 30], 10, 8, SK) + cap([sh[0] + side * 5, sh[1] + 30], [sh[0] + side * 6, sh[1] + 56], 8, 7, SK) + C(sh[0] + side * 6, sh[1] + 60, 4.5, SK, SKD)
      : arms === "hips" ? cap(sh, [sh[0] + side * 14, sh[1] + 24], 10, 8, SK) + cap([sh[0] + side * 14, sh[1] + 24], [sh[0] - side * 2, wy + 4], 8, 7, SK) + C(sh[0] - side * 3, wy + 4, 4.5, SK, SKD) : "";
    up += arm(sL, -1) + arm(sR, 1) + (arms === "cross" ? cap(sL, [sL[0] - 6, sL[1] + 20], 10, 9, SK) + cap(sR, [sR[0] + 6, sR[1] + 20], 10, 9, SK) : "");
    // tronc
    up += P(`M${sL[0]},${sL[1] - 2} Q${x},${top - 2} ${sR[0]},${sR[1] - 2} Q${sR[0] + 3},${sR[1] + 20} ${x + 19},${wy} Q${x + 23},${hy - 8} ${pR[0] + 2},${pR[1]} L${pL[0] - 2},${pL[1]} Q${x - 23},${hy - 8} ${x - 19},${wy} Q${sL[0] - 3},${sL[1] + 20} ${sL[0]},${sL[1] - 2}Z`, nu ? SK : TEE, nu ? SKD : TEED, 1.4);
    if (hump) up += P(`M${x + (hump > 0 ? 4 : -4)},${top + 12} q${hump * 14},4 ${hump * 18},20 q${-hump * 2},10 ${-hump * 14},14`, "none", SKD, 1.4);
    // short
    s += P(`M${pL[0] - 3},${pL[1] - 2} L${pR[0] + 3},${pR[1] - 2} L${pR[0] + 4},${pR[1] + 22} L${x + hipShift + 1},${hy + 20} L${x + hipShift - 1},${hy + 20} L${pL[0] - 4},${pL[1] + 22}Z`, SHORT, "#1b1b24");
    // cou et tête (de dos)
    up += cap([x, top], [x, top - 8], 10, 10, SK) + C(x, top - 20, 13, HAIR, "#2e1f16") + C(x - 13, top - 18, 2.8, SK, SKD, .8) + C(x + 13, top - 18, 2.8, SK, SKD, .8);
    // scapulas
    up += P(`M${x - 8 + twist},${top + 12} l-14,3 l4,22z M${x + 8 + twist},${top + 12} l14,3 l-4,22z`, "none", SKD, 1, 'opacity=".7"');
    s += incl ? `<g transform="rotate(${incl} ${x} ${hy})">${up}</g>` : up;
    return { pivot: [x, hy], s, c7: [x, top + 4], s2: [x + hipShift, hy + 2], eipsL: [x - 8 + hipShift, hy + 1 + tilt / 4], eipsR: [x + 8 + hipShift, hy + 1 - tilt / 4], cL: pL, cR: pR, sL, sR };
  };
  // ===== Indice de Schöber modifié =====
  { const backZoom = (gap, lab, col) => { // gros plan du bas du dos, 1 cm = 5 px
      let s = P("M60,22 Q74,80 88,112 Q80,150 78,200 H242 Q240,150 232,112 Q246,80 260,22Z", SK, SKD, 1.4) + P("M78,172 Q160,164 242,172 V200 H78Z", SHORT, "#1b1b24");
      s += P("M160,24 V170", "none", SKD, 1, 'stroke-dasharray="1 5"');
      s += P("M137,150 q2,3 0,6 M183,150 q-2,3 0,6", "none", SKD, 1.3);
      const yL = 128, yT = yL - 50, yB = yL + 25;
      s += P(`M146,${yT} h28 M146,${yB} h28`, "none", BLU, 2.6) + P(`M150,${yL} h20`, "none", GRY, 1.4, 'stroke-dasharray="2 2"');
      s += mark(160, yT, "trait à 10 cm au-dessus", 30, -6) + mark(160, yL, "interligne L5-S1", 34, 4) + mark(160, yB, "trait à 5 cm en dessous (S2)", 36, -2) + mark(137, 153, "EIPS", -26, 6) + mark(183, 153, "", 0, 0);
      s += dash([120, yT], [120, yB], BLU) + P(`M114,${yT} h12 M114,${yB} h12`, "none", BLU, 1.4) + T(114, (yT + yB) / 2 + 3, "15 cm", 8.5, BLU, "end");
      return s; };
    const flex = (lean, d, txt, c) => { const B = bend({ x: 110, lean, wr: lean > 70 ? [[205, 176], [200, 172]] : null }); const a = B.back(.2), b = B.back(.2 + d / 70), o = mul(unit(sub(B.back(.5), mid(B.pel, B.neck, .5))), 9);
      return svg(floor + B.s + P(`M${f(a[0] - 4)},${f(a[1] - 1)} l7,-3 M${f(b[0] - 4)},${f(b[1] - 1)} l7,-3`, "none", BLU, 2.4) + dash(add(a, o), add(b, o), BLU) + T(mid(a, b)[0] + 4, mid(a, b)[1] - 16, d > 20 ? "écart augmenté" : "écart peu augmenté", 8, BLU) +
        mark(a[0], a[1], "trait inf.", -16, 18) + T(250, 40, txt, 8.5, c), "Vue de côté : flexion maximale"); };
    const Z = svg(backZoom(), "Gros plan, de dos (debout)");
    const A = flex(82, 26, "l'écart s'ouvre bien", GRN), B = flex(52, 18, "l'écart s'ouvre peu", RED);
    S["msp:or_schober"] = { views: [[Z, "Debout : un trait au niveau de S2 et un autre 15 cm plus haut (autre repérage : 10 cm au-dessus et 5 cm en dessous de l'interligne L5-S1)."], [A, "Le patient se penche au maximum en avant ; on mesure le nouvel écart entre les traits (cm)."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : mobilité de la flexion lombo-sacrée conservée", "B : écart réduit = raideur lombaire (processus dégénératif ou inflammatoire, SPA)", "B : distance doigts-sol augmentée = hypo-extensibilité des ischio-jambiers", "B : mobilité en rotation diminuée (acromion-EIPS)"], ok: [0, 1] },
      tip: "Fiable en intra-observateur, faible reproductibilité inter-observateur. Ce n'est PAS la distance doigts-sol (confusion écrite dans un CR de gériatrie). Valeurs normales : chiffres différents selon les supports.", msp: ["or_schober"] };
  }

  // ===== Étoile de Maigne =====
  { const star = (c, R) => { const br = [["Flexion", -90], ["Extension", 90], ["Incl. G", 180], ["Incl. D", 0], ["Rot. G", 225], ["Rot. D", -45]];
      let s = "";
      br.forEach(([l, a]) => { const e = pol(c, R, a), q = pol(c, R + 11, a); s += P(`M${c[0]},${c[1]} L${f(e[0])},${f(e[1])}`, "none", "#2f3566", 2.2) + T(q[0], q[1] + 3, l, 8, "#2f3566", Math.abs(Math.cos(a * Math.PI / 180)) < .2 ? "middle" : Math.cos(a * Math.PI / 180) > 0 ? "start" : "end"); });
      // cotation de l'exemple : barre = limitation ; croix = limitation douloureuse ; croix cerclée = passage douloureux
      const bar = (a, t) => { const p = pol(c, R * t, a), n = rot([1, 0], a + 90); return P(`M${f(p[0] - n[0] * 8)},${f(p[1] - n[1] * 8)} L${f(p[0] + n[0] * 8)},${f(p[1] + n[1] * 8)}`, "none", RED, 2.6); };
      const cross = (a, t, circ) => { const p = pol(c, R * t, a); return P(`M${f(p[0] - 6)},${f(p[1] - 6)} l12,12 M${f(p[0] + 6)},${f(p[1] - 6)} l-12,12`, "none", RED, 2.4) + (circ ? C(p[0], p[1], 9, "none", RED, 1.6) : ""); };
      s += bar(0, .7) + cross(90, .55) + cross(225, .5, true);
      return s; };
    const lg = (x, y) => P(`M${x},${y - 7} v14`, "none", RED, 2.6) + T(x + 14, y - 1, "barre :", 8, "#2f3566", "start") + T(x + 14, y + 9, "limitation", 8, "#2f3566", "start") +
      P(`M${x - 6},${y + 22} l12,12 M${x + 6},${y + 22} l-12,12`, "none", RED, 2.4) + T(x + 14, y + 27, "croix : limitation", 8, "#2f3566", "start") + T(x + 14, y + 37, "douloureuse", 8, "#2f3566", "start") +
      P(`M${x - 6},${y + 50} l12,12 M${x + 6},${y + 50} l-12,12`, "none", RED, 2.4) + C(x, y + 56, 9, "none", RED, 1.6) + T(x + 14, y + 55, "croix cerclée : passage", 8, "#2f3566", "start") + T(x + 14, y + 65, "douloureux", 8, "#2f3566", "start");
    const V1 = svg(star([84, 112], 50) + lg(206, 44) + T(200, 140, "Exemple : extension limitée", 7.5, GRY, "start") + T(200, 150, "et douloureuse, inclinaison D", 7.5, GRY, "start") + T(200, 160, "limitée, passage douloureux", 7.5, GRY, "start") + T(200, 170, "en rotation G", 7.5, GRY, "start"), "Étoile de Maigne (cotation)");
    const rotV = (() => { const B = backFig({ x: 150, arms: "cross", twist: 6 }); return svg(floor + B.s + palm([B.cL[0] - 2, B.cL[1] - 6], 180) + palm([B.cR[0] + 2, B.cR[1] - 6], 0) + mark(B.cL[0] - 4, B.cL[1] - 4, "crête iliaque", -30, 16) +
      rotArrow([150, 72], 36, 160, 20) + T(206, 40, "rotation", 8.5, RED, "start") + T(206, 51, "(bras croisés", 7.5, RED, "start") + T(206, 61, "sur les épaules)", 7.5, RED, "start") + T(236, 120, "mains du kiné :", 7.5, GRY, "start") + T(236, 130, "bloquent le bassin", 7.5, GRY, "start"), "Vue de dos : rotation"); })();
    const inc = (side, txt, c) => { const B = backFig({ x: 150, incl: 16, arms: "down" }); const fac = [160, 96], mus = [130, 92];
      return svg(floor + B.s + arr([196, 44], [214, 66], RED, -8) + T(250, 30, "extension + inclinaison D", 8, RED) + bolt(side ? fac[0] + 14 : mus[0] - 6, side ? fac[1] + 4 : mus[1], .9) + T(250, 150, txt, 8, c), "Vue de dos"); };
    const A = inc(1, "douleur du côté de l'inclinaison", RED), B = inc(0, "tiraillement du côté opposé", BLU);
    S["msp:or_maigne"] = { views: [[V1, "Schéma en étoile : barre = limitation, croix = limitation douloureuse, croix cerclée = passage douloureux ; compléter si utile par des mesures (distance doigts-sol, sternum-mur, acromion-EIPS)."],
        [rotV, "Lombaire : patient debout, torse et pieds nus, kiné derrière lui ; rotations : bras croisés sur les épaules, mains du kiné sur les crêtes iliaques pour bloquer le bassin."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : douleur en fin d'extension + inclinaison homolatérale = convergence facettaire", "B : tiraillement du côté opposé à l'inclinaison = plutôt musculaire", "A : il faut mesurer l'amplitude au goniomètre, c'est elle qui compte", "Mouvement douloureux ou limité = marqueur à re-tester après chaque technique"], ok: [0, 1, 3] },
      tip: "Toujours en actif d'abord (« hyper important ») ; passif seulement si l'actif est limité. Chez la personne âgée : assis. « L'amplitude en elle-même, on s'en fiche dans le rachis » : c'est le ressenti qui compte. Cervical : patient assis, flexion, extension, inclinaisons, rotations.", msp: ["or_maigne"] };
  }

  const rotP = (p, c, deg) => add(c, rot(sub(p, c), deg));
  // ===== Mesures globales du tronc =====
  { const F = bend({ x: 70, lean: 88, z: 1.05 }), tip = add(F.o.n.wr, [2, 8]);
    const E = bend({ x: 230, lean: -18, z: 1.05 }), st = add(E.neck, [7, 5]);
    const V1 = svg(floor + wall(292) + F.s + dash(tip, [tip[0], 186]) + T(tip[0] + 6, 170, "médius-sol", 8, RED, "start") +
      E.s + mark(st[0], st[1], "fourchette sternale", -6, -22) + dash(st, [292, st[1]]) + T(266, st[1] + 14, "sternum-mur", 8, RED), "Vue de côté : flexion / extension");
    const incl = (deg, cm, side) => { const B = backFig({ x: 160, incl: deg }); const hand = rotP([side > 0 ? 187 : 133, 122], B.pivot, deg);
      return svg(floor + B.s + dash(add(hand, [0, 5]), [hand[0], 186]) + T(hand[0] + side * 8, 172, "doigts-sol", 8, RED, side > 0 ? "start" : "end") + T(hand[0] + side * 8, 160, cm, 9, RED, side > 0 ? "start" : "end"), side > 0 ? "Vue de dos : inclinaison droite" : "Vue de dos : inclinaison gauche"); };
    const RotV = (() => { const B = backFig({ x: 160, arms: "cross", twist: 6 }); const ac = [B.sR[0] - 2, B.sR[1] - 2];
      return svg(floor + B.s + mark(ac[0], ac[1], "bord post. de l'acromion", 18, -18) + mark(B.eipsL[0], B.eipsL[1], "EIPS opposée", -40, 14) + dash(ac, B.eipsL, BLU) + rotArrow([160, 80], 40, 160, 20), "Vue de dos : rotation"); })();
    const A = incl(18, "42 cm", 1), B = incl(-18, "58 cm", -1);
    S["msp:or_mesurestronc"] = { views: [[V1, "Flexion : distance médius-sol ; extension : distance fourchette sternale-mur (début et fin du mouvement). Toujours dans les mêmes conditions."],
        [RotV, "Rotations : distance entre le bord postérieur de l'acromion et l'EIPS opposée."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ? (inclinaisons : doigts-sol de chaque côté)", o: ["Asymétrie (42 cm à droite, 58 cm à gauche) = déficit de l'inclinaison gauche", "La distance doigts-sol mesure la souplesse lombaire seule", "C'est l'indice de Schöber", "Mesures en centimètres, à comparer droite-gauche et à suivre dans le temps"], ok: [0, 3] },
      tip: "La distance doigts-sol est reproductible et sensible au changement chez le lombalgique, mais ce n'est pas un bon indicateur de la souplesse lombaire seule (elle reflète aussi les hanches et les ischio-jambiers) ; supérieure à 25 cm chez un patient sciatique, elle rend plus probable une compression radiculaire à l'IRM. Mesurer seulement si cela sert le suivi.", msp: ["or_mesurestronc"] };
  }

  const { headTop, kine, scene, foot, hammer, pulse, perp, len, tableSide: _ts } = K;
  // ===== outils de la suite =====
  const TB = (x1 = 306) => tableSide(14, x1);
  // vue de dessus d'un patient en procubitus (tête à gauche), dos nu : renvoie le dessin, spine(i) = point de l'épineuse i (0 = C7 … 1 = sacrum)
  const topProne = (extra = "", { nu = true } = {}) => tableTop() + headTop(48, 100) + P("M62,84 H150 Q160,100 150,116 H62 Q54,100 62,84Z", nu ? SK : TEE, nu ? SKD : TEED) + P("M138,86 H160 Q170,100 160,114 H138Z", SHORT) +
    cap([158, 92], [214, 92], 18, 13, SK) + cap([158, 108], [214, 108], 18, 13, SK) + cap([214, 92], [262, 92], 12, 9, SK) + cap([214, 108], [262, 108], 12, 9, SK) + P("M64,100 H146", "none", SKD, 1, 'stroke-dasharray="1 4"') + extra;
  const spX = i => 70 + i * 76;                 // i de 0 (haut) à 1 (sacrum) sur la vue de dessus
  const supHead = (x, y) => "";                  // (réservé)
  const ok = c => c || GRN;
  // ===== Test du rebond =====
  { const levels = (st) => { let s = ""; ["L1", "L2", "L3", "L4", "L5"].forEach((l, i) => { const x = spX(.34 + i * .14), y = 100; const t = st[i] || "ok";
        s += C(x, y, 4, t === "ok" ? "#7fd6c9" : t === "pain" ? RED : "#9aa6c4", "#fff", 1.2) + T(x, 78, l, 7.5, GRY);
        if (t === "ok") s += P(`M${x - 5},${y + 12} q5,-8 10,0`, "none", GRN, 1.6); if (t === "pain") s += bolt(x, y + 22, .8); if (t === "dur") s += P(`M${x - 5},${y + 11} h10`, "none", GRY, 2); }); return s; };
    const Ap = svg(topProne(levels(["ok", "ok", "ok", "ok", "ok"])) + T(205, 60, "chaque étage : rebond souple", 8.5, GRN) + T(205, 72, "(sans douleur)", 8, GRN), "Vue de dessus : pression étage par étage");
    const Bp = svg(topProne(levels(["ok", "ok", "pain", "ok", "ok"])) + T(205, 60, "douleur à un étage (L3)", 8.5, RED), "Vue de dessus : pression étage par étage");
    const Cp = svg(topProne(levels(["ok", "ok", "ok", "dur", "ok"])) + T(205, 60, "pas de rebond à un étage (L4)", 8.5, RED), "Vue de dessus : pression étage par étage");
    const hip = [196, 126], pr = merge(pose.prone({ hip, dir: 1 }), { n: { an: [hip[0] - 78, 130] }, f: { an: [hip[0] - 78, 126] } });
    const sideV = (() => { const k = kine(226, [168, 106], [176, 106]); const p = [166, 112];
      return svg(scene(k, TB(260) + person(pr)) + push([166, 112], 90, RED, 1) + mark(166, 114, "épineuse", -20, -26) + T(60, 60, "procubitus", 9, GRY), "Vue de côté (procubitus)"); })();
    const sph = (() => { const hp = [190, 126]; const nk = [140, 98], hd = [128, 90], sh = [nk[0] + 3, nk[1] + 6];
      const o = { kind: "pat", neck: nk, head: hd, look: [-1, .2], facing: -1, shirt: SK, shirtD: SKD,
        n: { sh, el: [sh[0] - 2, 128], wr: [sh[0] - 22, 129], hp, an: [hp[0] + 78, 130], elS: 1 }, f: { sh: [sh[0] + 3, sh[1] + 2], el: [sh[0] + 1, 128], wr: [sh[0] - 19, 128], hp: [hp[0], hp[1] - 3], an: [hp[0] + 78, 127] } };
      return svg(TB(300) + person(o) + arr([120, 70], [150, 90], RED, -10) + T(212, 78, "sphinx : convergence", 8, RED, "start") + T(212, 89, "facettaire provoquée", 8, RED, "start"), "Vue de côté : sphinx"); })();
    S["msp:or_rebond"] = { views: [[sideV, "Patient en procubitus : pression sur l'épineuse de chaque étage pour sentir le « rebond » et rechercher la douleur ; comparer les étages."], [Ap, "On teste chaque étage, de haut en bas, et on compare."], [sph, "Le sphinx sert aussi à provoquer la convergence facettaire."]],
      res: [["A", Ap], ["B", Bp], ["C", Cp]],
      q: { t: "Que conclus-tu ?", o: ["A : rebond partout, sans douleur : rien à signaler", "B : douleur à un étage = étage à mobiliser ou à investiguer", "C : absence de rebond à un étage = étage à mobiliser ou à investiguer", "B : positif seulement si le patient a une douleur à la jambe tendue en décubitus"], ok: [0, 1, 2] },
      tip: "Dysfonction segmentaire, convergence facettaire. Procédure peu détaillée dans les cours ; les tests segmentaires sont « examinateur-dépendants » : à mettre de côté à l'examen selon le CR 30/09/2026.", msp: ["or_rebond"] };
  }
  // ===== Sorensen =====
  { const tb = (x) => TB(x);
    const pat = (drop) => { const hip = [160, 126], nk = pol(hip, 58, drop), hd = pol(nk, 15, drop), sh = add(nk, [-3, 5]);
      return person({ kind: "pat", neck: nk, head: hd, look: [0, 1], facing: 1, n: { sh, wr: add(sh, [8, 10]), elS: 1, hp: hip, an: [hip[0] - 78, 130] }, f: { sh: add(sh, [0, 3]), wr: add(sh, [10, 10]), elS: 1, hp: [hip[0], hip[1] - 3], an: [hip[0] - 78, 127] } }); };
    const straps = belt([158, 112], [158, 140], 6) + belt([122, 112], [122, 140], 6) + belt([84, 112], [84, 140], 6);
    const v = (drop, lab, c, ex = "") => svg(tb(172) + pat(drop) + straps + dash([160, 126], [262, 126], GRY) + mark(160, 120, "EIAS au bord", -4, -34) + T(120, 160, "sangles : bassin, genoux, chevilles", 7.5, GRY) + chrono(40, 50, "chrono") + T(260, 60, lab, 8.5, c) + ex, "Vue de côté (procubitus)");
    const A = v(-2, "tronc à l'horizontale", GRN), B = v(22, "le tronc tombe : on arrête", RED, arr([240, 96], [240, 122]));
    S["msp:or_sorensen"] = { views: [[A, "Procubitus, EIAS au bord de la table, bassin, genoux et chevilles sanglés ; bras croisés sur la poitrine ; tenir le tronc à l'horizontale dans le vide le plus longtemps possible."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : tronc horizontal tenu, on continue de chronométrer", "B : arrêt si perte de l'horizontalité, bras décroisés, douleur lombaire ou temps de base dépassé", "Temps diminué = endurance des extenseurs faible (facteur de risque de lombalgie et de chronicité)", "Temps diminué = endurance des fléchisseurs du tronc faible"], ok: [0, 1, 2] },
      tip: "Temps de base : femme 128 s, homme 200 s. Tremblements = mauvais contrôle moteur (CR 15/10/2026). Débattu : « obsolète » chez le patient obèse, sédentaire, âgé ou douloureux (noter « non réalisable » et justifier) ; utile chez le jeune sportif. Alternative : prone bridge test.", msp: ["or_sorensen"] };
  }
  // ===== Shirado =====
  { const pat = (lift) => { const hip = [120, 128], kn = [124, 88], an = [162, 90], nk = [62, 128 - lift], hd = [47, 128 - lift * .8], sh = [nk[0] + 3, nk[1] - 1];
      return person({ kind: "pat", neck: nk, head: hd, look: [0, -1], facing: 1, n: { sh, wr: [sh[0] + 14, sh[1] + 6], elS: 1, hp: hip, kn, an, toe: [an[0], an[1] - 12] }, f: { sh: [sh[0], sh[1] + 2], wr: [sh[0] + 16, sh[1] + 6], elS: 1, hp: [hip[0], hip[1] - 2], kn: [kn[0] - 2, kn[1] + 2], an: [an[0] - 2, an[1] + 2], toe: [an[0], an[1] - 10] } }); };
    const v = (lift, lab, c, ex = "") => svg(TB(144) + stool(150, 186, 40, 88) + pat(lift) + chrono(40, 50, "chrono") + mark(66, 120 - lift, "pointe des scapulas", 8, -30) + angle([120, 128], 18, -90, 0, "90°") + T(236, 76, lab, 8.5, c) + T(236, 120, "mollets sur le tabouret", 7.5, GRY) + ex, "Vue de côté (décubitus dorsal)");
    const A = v(12, "tronc décollé, tenu", GRN), B = v(0, "le tronc retombe : arrêt", RED, arr([88, 80], [88, 106]));
    S["msp:or_shirado"] = { views: [[A, "Décubitus dorsal, hanches et genoux à 90°, mollets sur un tabouret, bras croisés sur le buste ; décoller le tronc jusqu'à la pointe des scapulas et tenir."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : tronc maintenu décollé, on chronomètre", "B : le tronc retombe, on arrête le chrono", "Temps diminué = endurance des fléchisseurs du tronc faible", "Temps diminué = endurance des extenseurs du tronc faible"], ok: [0, 1, 2] },
      tip: "Temps de base (Fransoo, cité dans le cours) : femme 136 s, homme 183 s. À faire avant le Sorensen ; limite l'activité du psoas et la compression discale. Même débat que le Sorensen (patient douloureux, sédentaire).", msp: ["or_shirado"] };
  }
  // ===== Prone bridge, supine bridge, pont latéral =====
  { const u = [.987, .158];
    const prone = (drop, side) => { const sh = [100, 152], hp = add(add(sh, mul(u, 58)), [0, drop]), an = add(add(sh, mul(u, 136)), [0, 0]);
      return person({ kind: "pat", neck: [sh[0] + 5, sh[1] - 2], head: [92, 148], look: side ? "top" : [-1, .4], facing: 1, n: { sh: [sh[0] + 8, sh[1] + 2], el: [sh[0] + 8, 178], wr: side ? [sh[0] + 30, 146] : [sh[0] + 30, 181], elS: 1, hp, an, toe: [an[0] + 6, an[1] + 9] }, f: { sh: [sh[0] + 10, sh[1] + 3], el: [sh[0] + 10, 178], wr: [sh[0] + 32, 181], elS: 1, hp: add(hp, [0, -2]), an: add(an, [-2, 0]), toe: [an[0] + 4, an[1] + 9] } }); };
    const sup = (drop) => { const hip = [150, 150 + drop], kn = pol(hip, 40, -20 + drop), an = [kn[0] + 12, 172];
      return person({ kind: "pat", neck: [80, 172], head: [66, 174], look: [0, -1], facing: 1, n: { sh: [82, 176], wr: [132, 180], elS: 1, hp: hip, kn, an, toe: [an[0] + 14, 180] }, f: { sh: [84, 178], wr: [134, 181], elS: 1, hp: add(hip, [-1, -2]), kn: add(kn, [-3, 0]), an: add(an, [-4, 0]), toe: [an[0] + 10, 180] } }); };
    const v = (inner, lab, c, ex = "", t = "Vue de côté") => svg(floor + inner + chrono(40, 50, "chrono") + T(250, 80, lab, 8.5, c) + ex, t);
    const pbA = v(prone(0), "corps aligné", GRN, dash([100, 152], [236, 173], GRY) + T(220, 140, "avant-bras + pointe des pieds", 7.5, GRY), "Prone bridge (gainage ventral)");
    const pbB = v(prone(16), "le bassin s'affaisse : arrêt", RED, dash([100, 152], [236, 173], GRY) + arr([158, 130], [158, 156]), "Prone bridge (gainage ventral)");
    const sbA = v(sup(0), "épaules, bassin, genoux alignés", GRN, dash([80, 172], [188, 136], GRY), "Supine bridge (décubitus dorsal)");
    const sbB = v(sup(14), "le bassin retombe : arrêt", RED, dash([80, 172], [188, 136], GRY) + arr([150, 128], [150, 152]), "Supine bridge (décubitus dorsal)");
    const sideF = (drop) => { const o = prone(drop, true); return o; };
    const lat = (drop, lab, c, ex = "") => svg(floor + sideF(drop) + chrono(40, 50, "chrono") + T(250, 80, lab, 8.5, c) + T(236, 140, "pieds empilés", 7.5, GRY) + T(150, 118, "main sur la hanche", 7.5, GRY) + ex, "Pont latéral (vu de derrière)");
    const lA = lat(0, "droite-gauche : 60 s / 38 s", RED, T(250, 94, "temps asymétrique", 8, RED));
    S["msp:or_bridges"] = { views: [[pbA, "Prone bridge : gainage ventral sur les avant-bras et la pointe des pieds (sur les genoux si trop dur)."], [sbA, "Supine bridge : décubitus dorsal, hanches fléchies, pont en alignant épaules, bassin et genoux."], [lat(0, "comparer les deux côtés", GRY), "Pont latéral des deux côtés. On chronomètre."]],
      res: [["A", pbA], ["B", pbB], ["C", lA]],
      q: { t: "Que conclus-tu ?", o: ["A : position tenue alignée, on continue le chrono", "B : alignement perdu, on arrête et on note le temps", "C : temps asymétrique entre droite et gauche = déficit d'endurance", "Ces tests mesurent l'endurance des muscles du tronc (diag. : endurance), pas la souplesse des ischio-jambiers"], ok: [0, 1, 2, 3] },
      tip: "Temps (s), comparaison droite-gauche pour le latéral. Temps faible ou asymétrique = déficit d'endurance. Préférés au Sorensen-Shirado chez un patient douloureux ou fragile (rapport « anté-listhésis »).", msp: ["or_bridges"] };
  }
  // ===== Activation du transverse =====
  { const dd = (kn, f, ex = "") => svg(scene(kine(172, [126, 108], [134, 108]), TB() + person(merge(pose.supine({ hip: [150, 128] }), { n: { kn: [190, 92], an: [214, 130] }, f: { kn: [194, 94], an: [218, 131] } }))) + ex, "Décubitus dorsal, genoux fléchis");
    const A = dd(0, 0, arr([128, 96], [128, 112], GRN) + T(70, 70, "le ventre se creuse", 8.5, GRN) + T(70, 81, "sous la main (tirette)", 8, GRN) + mark(128, 116, "ombilic", -4, 40));
    const B = dd(0, 0, arr([128, 134], [128, 118], RED) + T(70, 70, "rien sous les doigts,", 8.5, RED) + T(70, 81, "ventre qui bombe / apnée", 8.5, RED) + mark(128, 116, "ombilic", -4, 40));
    const quad = (() => { const o = { kind: "pat", neck: [114, 138], head: [99, 143], look: [-1, .4], facing: 1, n: { sh: [118, 142], el: [118, 164], wr: [114, 184], elS: 1, hp: [170, 146], kn: [170, 184], an: [208, 184], toe: [208, 184] }, f: { sh: [121, 143], wr: [118, 184], el: [121, 164], hp: [173, 147], kn: [173, 184], an: [211, 184], toe: [211, 184] } };
      return svg(floor + person(o) + palm([140, 128], 0) + arr([142, 100], [142, 118], GRN) + T(220, 100, "même consigne", 8.5, GRY, "start") + T(220, 111, "à 4 pattes", 8.5, GRY, "start"), "À 4 pattes"); })();
    const v90 = svg(scene(kine(172, [126, 108], [134, 108]), TB() + person(merge(pose.supine({ hip: [150, 128] }), { n: { kn: [154, 88], an: [192, 90] }, f: { hp: [150, 127], kn: [200, 108], an: pol([150, 127], 78, -18) } })) ) + arr([226, 96], [250, 90]) + T(214, 70, "tendre une jambe", 8.5, GRY, "start") + T(214, 81, "pendant l'expiration", 8.5, GRY, "start") + angle([150, 128], 18, -90, 0, "90°"), "Variante : MI à 90°");
    S["msp:or_transverse"] = { views: [[A, "Décubitus dorsal, genoux fléchis (détend les abdominaux superficiels) : « inspirez par le nez, expirez par la bouche, serrez le périnée comme pour vous retenir d'uriner et rentrez le nombril du bas vers le haut, comme une tirette » ; le kiné palpe (main sur le ventre)."], [quad, "Puis assis, puis à 4 pattes."], [v90, "Variante : MI à 90°, tendre une jambe pendant l'expiration."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : activation acquise (le ventre se creuse sous la main)", "B : non acquise : rien sous les doigts, apnée, les grands droits prennent le dessus", "B : non acquise = déficit de contrôle moteur lombo-pelvien", "Bloquer la respiration et pousser le ventre vers l'extérieur est la bonne consigne"], ok: [0, 1, 2] },
      tip: "On note si l'activation est acquise ou non, et dans quelle position. Non acquise : rien sous les doigts, les grands droits prennent le dessus, apnée, bascule du bassin. Peut se contrôler au Stabilizer. À faire dans toute lombalgie.", msp: ["or_transverse"] };
  }
  // ===== Activation des multifides =====
  { const mk = (raise) => { const hip = [190, 126], sh = [132, 117], o = { kind: "pat", neck: [136, 116], head: [121, 114], look: [-1, 1], facing: -1,
        n: { sh, el: [sh[0] - 22, raise ? 104 : 122], wr: [sh[0] - 46, raise ? 86 : 126], elS: 1, hp: hip, an: [hip[0] + 78, 130] }, f: { sh: [sh[0] + 2, sh[1] + 3], el: [sh[0] - 20, 124], wr: [sh[0] - 44, 129], elS: 1, hp: [hip[0], hip[1] - 3], an: [hip[0] + 78, 127] } };
      return svg(scene(kine(215, [168, 106], [176, 108]), TB(300) + person(o)) + (raise ? arr([70, 100], [70, 76]) + T(92, 70, "lever le bras", 8.5, RED, "start") : T(30, 70, "« penser à lever le bras »", 8.5, GRY, "start")) + mark(170, 114, "multifides", -6, -26), raise ? "Procubitus : le bras se lève" : "Procubitus : « penser à lever le bras »"); };
    const band = (a, b, col) => `<ellipse cx="${(a + b) / 2}" cy="100" rx="${(b - a) / 2}" ry="4" fill="${col}" opacity=".85"/>`;
    const topV = (ok) => svg(topProne("", {}) + P("M64,100 H146", "none", SKD, 1) + `<ellipse cx="128" cy="93" rx="18" ry="3.5" fill="${ok ? "#e5485a" : "#e3ad85"}" stroke="${SKD}" stroke-width=".8"/><ellipse cx="128" cy="107" rx="18" ry="3.5" fill="#e3ad85" stroke="${SKD}" stroke-width=".8"/>` +
      mark(128, 93, ok ? "contraction palpée" : "rien de palpable", 8, -26, ok ? RED : GRY) + palm([128, 96], 0) + T(230, 150, ok ? "côté opposé au bras levé" : "activation non acquise", 8.5, ok ? GRN : RED), "Vue de dessus : palpation");
    const A = topV(true), B = topV(false);
    S["msp:or_multifides"] = { views: [[mk(false), "Procubitus, membres supérieurs vers l'avant ; le kiné palpe les multifides et demande de « penser à lever le bras »."], [mk(true), "Si rien n'est palpable, demander de lever réellement le bras."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : contraction palpable (normalement le côté opposé au bras s'active) = activation acquise", "B : pas de contraction palpable = activation non acquise", "B : déficit de contrôle moteur lombaire profond", "A : douleur reproduite = convergence facettaire"], ok: [0, 1, 2] },
      tip: "On note si l'activation est acquise (en pensant, puis en levant le bras) et le côté. Si transverse et multifides s'activent seuls, tester leur activation simultanée en chaîne fermée (gainage), puis en chaîne ouverte (notes de Lise).", msp: ["or_multifides"] };
  }
  // ===== Endurance des fléchisseurs profonds du cou =====
  { const pat = (lift, tremble) => { const hip = [200, 128], nk = [142, 127], hd = [127 - 0, 127 - lift * 1.0], sh = [nk[0] + 4, nk[1] - 2];
      const o = { kind: "pat", neck: nk, head: hd, look: [0, -1], facing: 1, n: { sh, wr: [sh[0] + 40, 130], elS: 1, hp: hip, kn: [240, 92], an: [262, 130] }, f: { sh: [sh[0] + 2, sh[1] + 2], wr: [sh[0] + 42, 131], elS: 1, hp: [hip[0] - 1, hip[1] - 2], kn: [243, 94], an: [265, 131] } };
      return person(merge(pose.supine({ hip, dir: 1 }), o)); };
    // tête à gauche : on place le patient tête à gauche (dir = -1)
    const mk = (lift, lab, c, ex = "") => { const hip = [200, 128], nk = [142, 127]; const o = merge(pose.supine({ hip, dir: -1 }), { neck: nk, head: [128, 126 - lift], look: [0, -1], n: { kn: [240, 92], an: [262, 130] }, f: { kn: [243, 94], an: [265, 131] } });
      return svg(TB() + person(o) + ex + T(80, 60, lab, 8.5, c, "start") + chrono(262, 50, "chrono"), "Vue de côté (décubitus dorsal)"); };
    const A = mk(0, "petit « oui » : menton rentré", GRY, arr([150, 100], [140, 116], GRY, -8));
    const B = mk(7, "tête décollée de 1 à 2 cm", GRN, dash([112, 133], [112, 124], RED) + T(96, 172, "1 à 2 cm", 8, RED));
    const Cc = mk(22, "tête trop décollée : arrêt", RED, T(60, 172, "les superficiels prennent le relais", 7.5, RED, "start") + arr([60, 86], [60, 108]));
    S["msp:or_flexprof"] = { views: [[A, "Décubitus dorsal : faire un petit « oui » (rentrer le menton)."], [B, "Puis décoller la tête de 1 à 2 cm, pas plus (sinon les superficiels prennent le relais) ; chronométrer."]],
      res: [["A", B], ["B", Cc]],
      q: { t: "Que conclus-tu ?", o: ["A : tête décollée de 1 à 2 cm, on chronomètre", "B : la position change, on arrête le chrono", "Les tremblements sont un signe positif", "Décoller la tête le plus haut possible et compter les répétitions"], ok: [0, 1, 2] },
      tip: "Temps (s) ; observer tremblements, compensation en flexion, douleur reproduite. Normes du document d'étudiant : 39 ± 26 s (sujet sain), 24 ± 13 s (cervicalgique). On arrête le chrono dès que la position change. Plutôt chez le patient chronique (CR 05/11/2026).", msp: ["or_flexprof"] };
  }
  // ===== Endurance des extenseurs du cou =====
  { const mk = (lab, c, ex = "", dropH = 0, kb = false) => { const hip = [200, 126], nk = [110, 120], o = { kind: "pat", neck: nk, head: [92, 120 + dropH], look: [-1, 1], facing: -1, n: { sh: [114, 118], el: [128, 126], wr: [146, 128], elS: 1, hp: hip, an: [hip[0] + 76, 130] }, f: { sh: [116, 120], el: [130, 127], wr: [148, 129], elS: 1, hp: [hip[0], hip[1] - 3], an: [hip[0] + 76, 127] } };
      return svg(TB(120) + person(o) + (kb ? C(86, 148, 7, "#4a4f5c", "#2f3566") + T(100, 150, "2 kg", 7.5, GRY, "start") + P("M86,134 v8", "none", GRY, 1.2) : "") + chrono(262, 50, "chrono") + T(50, 60, lab, 8.5, c, "start") + ex, "Vue de côté (procubitus, tête hors de la table)"); };
    const A = mk("tête neutre, menton légèrement rentré", GRN, dash([92, 120], [30, 120], GRY));
    const B = mk("la tête tombe : arrêt", RED, arr([70, 100], [70, 126]), 22);
    const lat = svg(TB() + person(merge(pose.supine({ hip: [200, 128], dir: -1 }), { look: [0, -1] })) + T(40, 60, "couché latéral : cou dans le prolongement du front", 8, GRN, "start"), "Couché latéral (des deux côtés)");
    const Lh = (() => { const o = { kind: "pat", neck: [110, 124], head: [95, 124], look: [0, 1], facing: -1, shirt: SK, shirtD: SKD }; return ""; })();
    S["msp:or_extcerv"] = { views: [[A, "Procubitus, tête hors de la table, occiput postériorisé (léger menton rentré), tête neutre ; le kiné vérifie que les extenseurs thoraciques ne compensent pas ; on chronomètre."], [mk("charge : kettlebell de 2 kg", GRY, "", 0, true), "On peut charger (kettlebell de 2 kg). Couché latéral des deux côtés : garder le cou dans le prolongement du front."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : tête neutre tenue, on continue de chronométrer", "B : la tête n'est plus tenue : temps faible = déficit d'endurance des extenseurs du cou", "Douleur ou compensation thoracique = test positif", "On mesure ici l'endurance des fléchisseurs profonds"], ok: [0, 1, 2] },
      tip: "Temps (s), comparaison des côtés. Repères contradictoires selon les supports. Seulement si la douleur le permet (pas si elle est à 7-8/10, cas Noah).", msp: ["or_extcerv"] };
  }
  // ===== Repositionnement céphalique (laser) =====
  { const top = (rot, lab, c, miss) => { const ctr = [160, 120], hd = headTop(160, 130);
      const dir = rot - 90, tip = pol([160, 130], 100, dir);
      return svg(P("M10,30 H310", "none", "#8c6a48", 4) + T(160, 44, "cible à 90 cm", 8, GRY) + C(160, 30, 4, "#fff", RED, 1.5) +
        `<g transform="rotate(${rot} 160 130)">${C(160, 130, 12, SK, SKD) + P("M148,130 a12,12 0 0 1 24,0 q-12,-5 -24,0z", HAIR)}${C(147, 131, 2.4, SKS, SKD, .8) + C(173, 131, 2.4, SKS, SKD, .8)}${C(160, 118, 3, RED)}</g>` +
        P(`M160,130 L${f(tip[0])},${f(tip[1])}`, "none", RED, 1.4, 'stroke-dasharray="3 2"') + C(tip[0], 30, 0, "none") + T(160, 175, lab, 8.5, c) + (miss ? dash([160, 34], [tip[0], 34], BLU) + T((160 + tip[0]) / 2, 22, "écart", 8, BLU) : ""), "Vue de dessus : retour au neutre");
    };
    const mk = (miss, lab, c) => { const o = person(merge(pose.sit({ seat: [150, 130], dir: 1, y: 184 }), {})); return svg(floor + chair(124, 186, 50, 56, 0) + o + P("M176,60 L286,60", "none", RED, 1.4, 'stroke-dasharray="3 2"') + C(290, 60, 6, "#fff", RED, 1.6) + C(290, 60, 2, RED) + T(255, 50, "cible : 90 cm", 8, GRY) + C(172, 62, 3, RED) + T(160, 197, lab, 8, c) , "Vue de côté : laser sur le front"); };
    const V1 = mk(0, "yeux ouverts : position neutre mémorisée", GRY);
    const Ac = (() => { const tip = [160, 30]; return svg(P("M10,34 H310", "none", "#8c6a48", 4) + C(160, 34, 4, "#fff", RED, 1.5) + C(160, 130, 12, SK, SKD) + P("M148,130 a12,12 0 0 1 24,0 q-12,-5 -24,0z", HAIR) + P("M160,118 L160,38", "none", RED, 1.4, 'stroke-dasharray="3 2"') + T(160, 170, "retour sur la cible : bonne proprioception", 8.5, GRN), "Vue de dessus : retour au neutre"); })();
    const Bc = svg(P("M10,34 H310", "none", "#8c6a48", 4) + C(160, 34, 4, "#fff", RED, 1.5) + C(160, 130, 12, SK, SKD) + P("M148,130 a12,12 0 0 1 24,0 q-12,-5 -24,0z", HAIR) + `<g transform="rotate(10 160 130)">${C(160, 118, 3, RED)}</g>` + P("M162,118 L196,38", "none", RED, 1.4, 'stroke-dasharray="3 2"') + C(197, 34, 3, RED) + dash([160, 52], [196, 52], BLU) + T(180, 66, "écart à la cible", 8, BLU) + T(160, 170, "écart important : déficit de proprioception", 8.5, RED), "Vue de dessus : retour au neutre");
    S["msp:or_reposit"] = { views: [[V1, "Patient assis, laser sur le front, cible à une distance standardisée (90 cm) ; il mémorise la position neutre yeux ouverts."], [Bc, "Il ferme les yeux, tourne lentement la tête au maximum (ex. à droite), reste 2 s et revient au neutre ; on mesure l'écart à la cible ; 3 essais et moyenne, puis les autres directions."]],
      res: [["A", Ac], ["B", Bc]],
      q: { t: "Que conclus-tu ?", o: ["A : retour proche de la cible = proprioception cervicale correcte", "B : écart important = déficit de proprioception cervicale", "Il faut aller lentement (sinon l'oreille interne intervient)", "L'écart mesure la force des rotateurs du cou"], ok: [0, 1, 2] },
      tip: "Écart moyen à la cible (cm ou degrés). Repère : moins de 6 cm (ou 6° en inclinaison) selon le CR 24/04/2025 ; « défaut si différence de 2° » selon le CR 19/11/2026 (valeurs divergentes). Déficit fréquent chez le chronique, après une minerve. Sert aussi d'exercice de rééducation.", msp: ["or_reposit"] };
  }
  // ===== Force cervicale contre résistance =====
  { const sitP = (ex = "", kx) => { const o = merge(pose.sit({ seat: [150, 136], dir: 1, y: 184 }), { head: [155, 56] }); return person(o); };
    const mk = (lab, hand, dirv, tx, c = RED) => { const b = merge(pose.sit({ seat: [150, 130], dir: 1, y: 184 }), {}); const hd = b.head;
      const kk = kine(205, hand[0], hand[1]);
      return svg(floor + chair(124, 186, 50, 56, 0) + scene(kk, person(b)) + dirv + T(8, 30, lab, 8.5, GRY, "start") + T(8, 41, tx, 8, c, "start"), "Assis : main du kiné sur la tête"); };
    const hd = pose.sit({ seat: [150, 130], dir: 1 }).head;
    const ext = mk("extension : main sur l'occiput", [[hd[0] - 14, hd[1] + 2], [hd[0] - 18, hd[1] - 4]], push([hd[0] - 14, hd[1] + 2], 0, RED, 1), "le patient résiste à la main");
    const fl = mk("flexion : main sur le front", [[hd[0] + 15, hd[1] - 6], [hd[0] + 17, hd[1] + 2]], push([hd[0] + 15, hd[1] - 4], 180, RED, 1), "le patient résiste à la main");
    const tz = mk("trapèze : élévation de l'épaule", [[hd[0] + 2, hd[1] + 22], [hd[0] + 2, hd[1] + 22]], arr([hd[0] - 10, hd[1] + 36], [hd[0] - 10, hd[1] + 22]), "main sur l'épaule : résister à l'élévation");
    const Aa = svg(floor + chair(124, 186, 50, 56, 0) + person(merge(pose.sit({ seat: [150, 130], dir: 1 }), { mood: "ok" })) + T(8, 30, "force égale à droite et à gauche", 8.5, GRN, "start") + T(8, 41, "pas de douleur habituelle", 8.5, GRN, "start"), "Résultat");
    const Bb = svg(floor + chair(124, 186, 50, 56, 0) + person(merge(pose.sit({ seat: [150, 130], dir: 1 }), { mood: "aie" })) + bolt(hd[0] - 18, hd[1] + 28, .9) + T(8, 30, "moins de force d'un côté", 8.5, RED, "start") + T(8, 41, "+ douleur habituelle réveillée", 8.5, RED, "start"), "Résultat");
    S["msp:or_forcecerv"] = { views: [[ext, "Assis (ou en couché latéral pour l'inclinaison) : main du kiné sur l'occiput, le front ou l'oreille ; résister à la rétropulsion, à l'extension, à la flexion, aux inclinaisons et rotations, en comparant les côtés."], [fl, "Demander : « est-ce que ça réveille votre douleur habituelle ? »."], [tz, "Trapèze : empaumer l'épaule et résister à l'élévation."]],
      res: [["A", Aa], ["B", Bb]],
      q: { t: "Que conclus-tu ?", o: ["A : force symétrique, pas de douleur familière : pas de piste musculaire", "B : moins de force d'un côté, douleur familière à la contraction = piste musculaire", "B : origine musculaire possible (trapèze, sous-occipitaux, élévateur de la scapula)", "B : convergence facettaire"], ok: [0, 1, 2] },
      tip: "Chez un patient musclé, la force est difficile à objectiver : tester en endurance et comparer (cas Noah). Bien expliquer et demander s'il accepte la main sur l'oreille.", msp: ["or_forcecerv"] };
  }
  // ===== Test d'Adam =====
  { const mk = (gib) => { const x = 160, o = backFig({ x, incl: 0 }); // patient penché vu de dos : on dessine un tronc incliné
      const hy = 116, hipY = hy, neck = [x, 110], a = 92;
      const legs = cap([x - 10, hy + 4], [x - 11, 150], 18, 13, SK) + cap([x - 11, 150], [x - 11, 178], 13, 10, SK) + `<ellipse cx="${x - 13}" cy="181" rx="9" ry="4" fill="${SK}" stroke="${SKD}"/>` + cap([x + 10, hy + 4], [x + 11, 150], 18, 13, SK) + cap([x + 11, 150], [x + 11, 178], 13, 10, SK) + `<ellipse cx="${x + 13}" cy="181" rx="9" ry="4" fill="${SK}" stroke="${SKD}"/>`;
      const g = gib;
      const trunk = C(x, hy - 40, 11, HAIR, "#2e1f16") + cap([x - 28, hy - 26], [x - 33, hy + 30], 9, 8, SK) + cap([x + 28, hy - 26], [x + 33, hy + 30], 9, 8, SK) + C(x - 33, hy + 34, 4.5, SK, SKD) + C(x + 33, hy + 34, 4.5, SK, SKD) +
        P(`M${x - 18},${hy} Q${x - 34},${hy - 14} ${x - 28},${hy - 30} Q${x - 10},${hy - 46} ${x + 8},${hy - 44 - g} Q${x + 34},${hy - 44 - g * 1.4} ${x + 30},${hy - 26} Q${x + 34},${hy - 12} ${x + 18},${hy}Z`, SK, SKD, 1.4);
      return { s: legs + P(`M${x - 20},${hy - 2} h40 l1,22 h-42z`, SHORT, "#1b1b24") + trunk + P(`M${x},${hy - 2} V${hy - 40}`, "none", SKD, 1, 'stroke-dasharray="1 3"') + (g ? mark(x + 18, hy - 40 - g, "point saillant", 24, -10) : ""), x, hy }; };
    // vue de côté : patient penché (niveau à bulle sur le dos)
    const side = (gib, lab, c) => { const B = bend({ x: 120, lean: 85, wr: [[160, 180], [156, 178]] }); const a = B.back(.55);
      const bump = gib ? P(`M${f(a[0] - 14)},${f(a[1] + 2)} q14,${-gib} 28,2`, SK, SKD, 1.4) : "";
      return svg(floor + B.s + bump + `<rect x="${a[0] - 18}" y="${a[1] - 14 - gib}" width="36" height="6" rx="3" fill="#ffd84d" stroke="#8a6a1a"/><circle cx="${a[0]}" cy="${a[1] - 11 - gib}" r="1.8" fill="#2f9a8f"/>` + T(a[0] + 40, a[1] - 20, "niveau à bulle", 7.5, GRY, "start") + T(250, 60, lab, 8.5, c) + mark(a[0] - 12, a[1], "point saillant", -16, -26), "Vue de côté : flexion antérieure"); };
    const back = (gib, lab, c) => { const o = mk(gib); return svg(floor + o.s + T(262, 140, lab, 8.5, c), "Vue de dos : flexion antérieure"); };
    const A = back(0, "dos symétrique", GRN), B = back(10, "gibbosité", RED);
    const sA = side(0, "pas de gibbosité", GRN), sB = side(9, "gibbosité", RED);
    S["msp:or_adam"] = { views: [[B, "Debout, bassin équilibré (cale sous le pied court si besoin) ; le patient se penche en avant ; le kiné observe le dos."], [sB, "Mesure de la gibbosité au niveau à bulle : différence de hauteur entre le point le plus saillant et le point symétrique."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : pas de gibbosité = attitude scoliotique", "B : gibbosité = rotation vertébrale = scoliose structurale", "B : gibbosité = attitude scoliotique", "La gibbosité thoracique est plus marquée que la lombaire (côtes)"], ok: [0, 1, 3] },
      tip: "Distinguer une scoliose structurale d'une attitude scoliotique. On note la présence et la hauteur de la gibbosité. La gibbosité thoracique est plus marquée que la lombaire (côtes).", msp: ["or_adam"] };
  }
  // ===== Fil à plomb =====
  { const plumb = (x, y0 = 22, y1 = 176) => P(`M${x},${y0} V${y1}`, "none", "#2f3566", 1.4) + C(x, y0 - 2, 2.5, "#2f3566") + P(`M${x},${y1} l-4,8 h8z`, "#2f3566", "#2f3566", 1);
    const dos = (shift, lab, c) => { const B = backFig({ x: 160, hipShift: shift });
      return svg(floor + B.s + plumb(B.c7[0]) + mark(B.c7[0], B.c7[1], "C7", 18, -8) + mark(B.s2[0], B.s2[1] + 12, "S2 / pli interfessier", 22, 12) + (shift ? dash([B.c7[0], 140], [B.s2[0], 140], BLU) + T(B.c7[0] + shift / 2, 154, "écart (cm)", 7.5, BLU) : "") + T(312, 36, lab, 8, c, "end"), "Vue de dos : du fil de C7 à S2"); };
    const prof = (ant, lab, c) => { const b = pose.stand({ x: 150, dir: 1, z: .95 }); const o = merge(b, { head: add(b.head, [ant, 0]) }); const hd = o.head, sh = o.n.sh, hp = o.n.hp, an = o.n.an;
      return svg(floor + person(o) + plumb(an[0] - 1) + mark(hd[0] - 2, hd[1] + 4, "tragus", -22, -4) + mark(sh[0], sh[1], "acromion", -26, 2) + mark(hp[0], hp[1], "gd trochanter", -26, 6) + mark(an[0] - 1, an[1] - 2, "malléole ext.", 24, -4) + T(312, 36, lab, 8, c, "end"), "Vue de profil : repères alignés ?"); };
    const A = dos(0, "fil sur S2 : équilibré", GRN), B = dos(-14, "décalage frontal", RED), pA = prof(0, "repères alignés", GRN), pB = prof(12, "tête / tronc en avant", RED);
    S["msp:or_filplomb"] = { views: [[A, "De dos : le fil part de C7 et doit passer par S2 / le pli interfessier ; sinon on mesure l'écart (scoliose déséquilibrée)."], [pA, "De profil : tragus, acromion, grand trochanter, malléole externe (ou Chopart)."]],
      res: [["A", A], ["B", B], ["C", pB]],
      q: { t: "Que conclus-tu ?", o: ["A : le fil passe par S2 : équilibre frontal conservé", "B : décalage frontal = déséquilibre de la scoliose (écart en cm)", "C : tronc projeté en avant = déséquilibre gravitaire antérieur (spondylolisthésis)", "B : le fil mesure la gibbosité"], ok: [0, 1, 2] },
      tip: "Écart en cm, repères alignés ou non. Important dans la scoliose, le Scheuermann, le spondylolisthésis.", msp: ["or_filplomb"] };
  }
  // ===== Bilan morphostatique =====
  { const dosV = (() => { const B = backFig({ x: 160, tilt: 6, shL: 3 });
      return svg(floor + B.s + P(`M${B.sL[0] - 6},${B.sL[1]} L${B.sR[0] + 6},${B.sR[1]}`, "none", BLU, 1.4, 'stroke-dasharray="3 2"') + mark(B.sL[0], B.sL[1], "ligne des épaules", -10, -22) + mark(B.sL[0] - 6, B.sL[1] + 34, "lucarne", -14, 6) +
        mark(B.eipsR[0] + 6, B.eipsR[1], "EIPS", 24, -4) + mark(B.cR[0] + 2, B.cR[1] - 6, "crête iliaque", 26, -14) + mark(B.sR[0] - 24, B.sR[1] + 26, "scapula", 22, -6) + mark(160, 140, "plis fessiers", 26, 8) + mark(B.cL[0] - 2, B.cL[1] - 20, "pli de taille", -14, -12), "De dos : épaules, scapulas, lucarne, plis"); })();
    const prof = (a, lab, c, curve) => { const b = pose.stand({ x: 150, dir: 1, z: .95 }), o = merge(b, { head: add(b.head, [a, 2]) }); const hp = o.n.hp, nk = o.neck;
      return svg(floor + person(o) + curve + P(`M${hp[0] - 26},22 V180`, "none", "#2f3566", 1.2, 'stroke-dasharray="3 3"') + mark(o.head[0] - 2, o.head[1] + 4, "tragus", -22, -6) + mark(o.n.sh[0], o.n.sh[1], "acromion", -24, 6) + T(312, 36, lab, 8, c, "end"), "De profil : courbures, tête, bassin"); };
    const lord = (k) => { const hp = pose.stand({ x: 150, dir: 1, z: .95 }).n.hp; return P(`M${hp[0] - 12},${hp[1] - 52} Q${hp[0] - 12 - k},${hp[1] - 30} ${hp[0] - 12},${hp[1] - 4}`, "none", RED, 2.2); };
    const A = prof(0, "courbures et tête alignées", GRN, lord(2)), B = prof(10, "antéprojection de la tête + hyperlordose", RED, lord(10));
    const topV = svg(tableTop(100, 30, 120, 140) + C(160, 100, 0, "none") + `<ellipse cx="160" cy="100" rx="42" ry="20" fill="${TEE}" stroke="${TEED}" stroke-width="1.5" transform="rotate(14 160 100)"/>` + headTop(160, 100) + P("M112,116 L208,84", "none", BLU, 1.5, 'stroke-dasharray="3 2"') + P("M112,100 L208,100", "none", GRY, 1.3, 'stroke-dasharray="3 2"') + T(160, 160, "rotation du thorax", 8.5, GRY) + rotArrow([160, 100], 52, -20, 20), "Vue de dessus");
    S["msp:or_morpho"] = { views: [[dosV, "Debout, torse nu, pieds nus. De dos : ligne des épaules, scapulas, zone d'air bras-tronc (« lucarne »), pli de taille, crêtes iliaques et EIPS, plis fessiers, axe des MI."], [A, "De profil : courbures (accentuation, effacement, cassure), antéprojection de la tête (alignement tragus-acromion), enroulement des épaules, anté/rétroversion du bassin, flessums."], [topV, "Du dessus : rotation du thorax."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : alignement tragus-acromion conservé, rien de flagrant à noter", "B : antéprojection de la tête = surcharge des sous-occipitaux", "B : hyperlordose = penser au psoas (Thomas)", "A : on note chaque petite asymétrie, même discrète"], ok: [0, 1, 2] },
      tip: "Description par plan ; ne noter que ce qui est flagrant. Ne pas confondre avec le constat d'attitude (faciès, façon de s'asseoir, de se déshabiller, aides).", msp: ["or_morpho"] };
  }
  // ===== Schéma corporel lombo-pelvien =====
  { const sit = (lean, arch, lab, c, ex = "") => { const b = merge(pose.sit({ seat: [150, 130], dir: 1, lean }), {}); const hp = b.n.hp;
      const curve = P(`M${hp[0] - 12},${hp[1] - 56} Q${hp[0] - 12 - arch},${hp[1] - 30} ${hp[0] - 12},${hp[1] - 4}`, "none", RED, 2.2);
      return svg(floor + stool(120, 186, 60, 56) + person(b) + curve + palm([hp[0] - 14, hp[1] - 6], 90) + T(312, 36, lab, 8, c, "end") + ex + mark(hp[0] - 8, hp[1] + 2, "bassin", -26, 14), "Assis (table, chaise ou ballon)"); };
    const ante = sit(8, -9, "antéversion : dos creux", BLU, rotArrow([128, 140], 16, 200, 270, BLU)), retro = sit(-10, 12, "rétroversion : dos rond", BLU), neu = sit(0, 3, "position neutre", GRY);
    const Ok = sit(8, -9, "mouvement possible, dissocié", GRN, T(312, 47, "et bien perçu : « là, c'est en avant »", 8, GRN, "end")), Ko = sit(-10, 12, "mouvement impossible ou mal perçu", RED, T(312, 47, "(tronc entier qui bouge)", 8, RED, "end"));
    S["msp:or_schema"] = { views: [[ante, "Assis (ballon, chaise ou table) : demander une antéversion..."], [retro, "... puis une rétroversion, ou dos rond / dos creux."], [neu, "Variante : le kiné place lui-même le bassin (anté, rétro, neutre) et le patient dit où il est."]],
      res: [["A", Ok], ["B", Ko]],
      q: { t: "Que conclus-tu ?", o: ["A : mouvement possible, dissocié, position bien perçue : schéma corporel correct", "B : mouvement impossible ou mal perçu = schéma corporel altéré", "B : déficit proprioceptif lombo-pelvien (fréquent chez le lombalgique chronique)", "A : il faut mesurer l'angle du bassin au goniomètre"], ok: [0, 1, 2] },
      tip: "Toujours demander ce que le patient ressent. Fréquent chez le lombalgique chronique et la gymnaste « bloquée » en antéversion.", msp: ["or_schema"] };
  }
  // ===== McKenzie =====
  { const lbl = (t, c = GRY) => T(312, 36, t, 8, c, "end");
    const flexS = (() => { const B = bend({ x: 110, lean: 80, wr: [[160, 178], [156, 176]] }); return svg(floor + B.s + rotArrow([110, 120], 50, -100, -60, RED) + lbl("flexion debout, répétée"), "Flexion debout"); })();
    const extS = (() => { const B = bend({ x: 150, lean: -14 }); return svg(floor + B.s + palm([138, 110], 0) + palm([142, 106], 0) + arr([200, 90], [170, 100]) + lbl("extension debout, répétée"), "Extension debout"); })();
    const sph = (() => { const hp = [190, 126], nk = [140, 98], hd = [128, 90], sh = [nk[0] + 3, nk[1] + 6];
      const o = { kind: "pat", neck: nk, head: hd, look: [-1, .2], facing: -1, shirt: SK, shirtD: SKD, n: { sh, el: [sh[0] - 2, 128], wr: [sh[0] - 22, 129], hp, an: [hp[0] + 78, 130], elS: 1 }, f: { sh: [sh[0] + 3, sh[1] + 2], el: [sh[0] + 1, 128], wr: [sh[0] - 19, 128], hp: [hp[0], hp[1] - 3], an: [hp[0] + 78, 127] } };
      return svg(TB(300) + person(o) + arr([200, 90], [180, 112], RED, -8) + lbl("extension en procubitus (sphinx)") + T(210, 76, "surpression si besoin", 8, GRY, "start"), "Sphinx"); })();
    const front = (shift, t, c) => { const B = backFig({ x: 160 + 0, hipShift: shift, incl: -shift / 2 }); return svg(floor + B.s + palm([160 + shift + 22, 112], 180) + arr([230, 112], [200, 112]) + lbl(t) , "Glissement latéral debout"); };
    const cen = svg(floor + P("M60,60 Q100,60 100,100 Q100,150 180,160", "none", RED, 2.6, 'stroke-dasharray="1 0"') + T(60, 52, "douleur à la jambe", 8, RED, "start") + T(170, 176, "→ remonte vers le dos : CENTRALISATION", 8, GRN, "start") + arr([100, 150], [70, 100], GRN, 14), "Centralisation");
    const symC = (() => { const dot = (x, y, r, a) => C(x, y, r, RED, "#fff", 1).replace("/>", ` opacity="${a}"/>`);
      const body = (cx, pains) => P(`M${cx - 22},60 Q${cx},52 ${cx + 22},60 L${cx + 18},120 H${cx - 18}Z`, TEE, TEED, 1.2) + cap([cx - 8, 118], [cx - 9, 176], 15, 11, SK) + cap([cx + 8, 118], [cx + 9, 176], 15, 11, SK) + C(cx, 42, 11, SK, SKD) + pains;
      const L = body(90, C(90, 105, 7, RED, "#fff", 1.2) + T(90, 192, "douleur dans le dos", 8, GRN)), R = body(230, C(230, 105, 7, RED, "#fff", 1.2) + cap([230 + 8, 125], [239, 170], 8, 6, RED).replace(/fill="#f2c6a0"/, "") + T(230, 192, "douleur dans la jambe", 8, RED));
      return svg(L + R + arr([150, 100], [118, 100], GRN) + T(160, 90, "centralise", 8.5, GRN) + arr([170, 100], [200, 100], RED) + T(190, 90, "périphérise", 8.5, RED, "start"), "Où va la douleur ?"); })();
    const A = svg(P("M130,100 Q130,100 130,100", "none") + symC.replace(/^<svg[^>]*>.*<\/defs>/, "") , "");
    const rA = symC;
    const cenOnly = (cen_) => svg((() => { const cx = 160; const body = P(`M${cx - 24},56 Q${cx},48 ${cx + 24},56 L${cx + 20},116 H${cx - 20}Z`, TEE, TEED, 1.2) + cap([cx - 9, 114], [cx - 10, 176], 16, 11, SK) + cap([cx + 9, 114], [cx + 10, 176], 16, 11, SK) + C(cx, 38, 11, SK, SKD);
      return body + (cen_ ? C(cx, 100, 8, RED, "#fff", 1.2) + T(cx + 30, 80, "douleur centrée sur le dos", 8.5, GRN, "start") : C(cx, 100, 8, RED, "#fff", 1.2) + cap([cx - 9, 118], [cx - 10, 160], 9, 7, RED, "#9c2a37") + T(cx + 30, 80, "douleur dans la jambe", 8.5, RED, "start") + arr([cx - 40, 110], [cx - 40, 150])); })(), "Évolution de la douleur à la répétition");
    const rc = cenOnly(true), rp = cenOnly(false);
    S["msp:or_mckenzie"] = { views: [[extS, "Mouvements répétés : extension debout ; flexion debout (vue suivante)."], [flexS, "Mouvements répétés : flexion debout, extension debout, flexion en décubitus, extension en procubitus (sphinx), avec surpression si besoin."], [sph, "Extension en procubitus (sphinx)."], [front(10, "glissement latéral debout", GRY), "Puis mouvements combinés, glissement latéral debout et rotation ; on observe si la douleur se centralise ou se périphérise."]],
      res: [["A", rc], ["B", rp]],
      q: { t: "Que conclus-tu ?", o: ["A : centralisation (la douleur revient vers le dos) = argument très spécifique d'une douleur discogénique mécanique", "B : périphérisation (la douleur descend dans la jambe) : cette direction n'est pas la bonne", "A : une douleur sacro-iliaque se centralise typiquement", "A : l'absence de centralisation exclut une douleur discale"], ok: [0, 1] },
      tip: "Centralisation = argument très spécifique d'une douleur discogénique mécanique (environ 43 % des lombalgies) ; son absence ne l'exclut pas. Une douleur sacro-iliaque ne se centralise pas. Utilisé aussi dans le traitement de la cervicalgie (« McKenzie, Mulligan » cités dans le CR 17/04/2025).", msp: ["or_mckenzie"] };
  }
  // ===== Mouvements combinés en extension =====
  { const lbl = (t, c = GRY) => T(312, 36, t, 8, c, "end");
    const lomb = (() => { const B = backFig({ x: 150, incl: 14, arms: "down" }); return svg(floor + B.s + rotArrow([150, 70], 44, 200, 250, RED) + arr([210, 54], [226, 76], RED, -8) + lbl("ext. + incl. D + rot. G") + mark(168, 100, "facettes du côté douloureux", 28, 12), "Lombaire : debout, de dos"); })();
    const cerv = (() => { const b = pose.sit({ seat: [150, 130], dir: 1 }); return svg(floor + chair(124, 186, 50, 56, 0) + person(merge(b, { head: add(b.head, [-6, 0]) })) + arr([186, 56], [172, 40], RED, 8) + lbl("assis : même combinaison") , "Cervical : assis"); })();
    const res = (side, t, c, txt) => { const B = backFig({ x: 160, incl: 14 }); return svg(floor + B.s + bolt(side ? 176 : 138, 96, .9) + lbl(t, c) + T(312, 47, txt, 8, c, "end"), "Vue de dos"); };
    const A = res(1, "douleur du même côté", RED, "convergence facettaire"), Bb = res(0, "douleur du côté opposé", BLU, "plutôt musculaire ou ligamentaire");
    S["msp:or_extrot"] = { views: [[lomb, "Debout (lombaire) : extension associée à une inclinaison homolatérale et une rotation controlatérale, du côté douloureux."], [cerv, "Assis (cervical) : même combinaison."]],
      res: [["A", A], ["B", Bb]],
      q: { t: "Que conclus-tu ?", o: ["A : douleur du même côté = convergence facettaire (facettaire, arthrose)", "B : douleur du côté opposé = plutôt musculaire ou ligamentaire", "A : douleur du même côté = instabilité lombaire", "Le test est spécifique : jamais positif chez les patients discaux ou sacro-iliaques"], ok: [0, 1] },
      tip: "Positif aussi chez certains patients discaux ou sacro-iliaques (synthèse « Bilan lombalgie »). Syndrome facettaire, arthrose zygapophysaire.", msp: ["or_extrot"] };
  }
  // ===== Passive lumbar extension test =====
  { const mk = (up, lab, c, ex = "") => { const hip = [140, 126]; const lift = up ? 26 : 0;
      const an = [hip[0] + 78 - (up ? 8 : 0), 130 - lift];
      const o = { kind: "pat", neck: [82, 125], head: [67, 126], look: [0, 1], facing: -1, n: { sh: [78, 122], el: [80, 126], wr: [68, 128], elS: 1, hp: hip, an, toe: [an[0] + 8, an[1] + 6] }, f: { sh: [80, 124], wr: [70, 129], el: [82, 127], hp: [hip[0], hip[1] - 3], an: [an[0], an[1] - 1], toe: [an[0] + 8, an[1] + 5] } };
      const k = person(merge(pose.stand({ x: 262, y: 186, dir: -1, kind: "kine", lean: 14 }), { n: { wr: [an[0] + 4, an[1] - 2], elS: -1 }, f: { wr: [an[0] + 2, an[1] - 5], elS: -1 } }));
      return svg(TB(246) + person(o) + k + (up ? arr([206, 150], [206, 122]) + P("M100,112 Q120,96 142,110", "none", RED, 2) : "") + T(10, 190, "", 8) + T(10, 36, lab, 8.5, c, "start") + ex, "Vue de côté (procubitus)"); };
    const A = mk(true, "les deux MI tendus sont élevés", GRY, T(10, 47, "→ extension lombaire passive", 8, RED, "start"));
    const B = mk(true, "douleur lombaire ou appréhension", RED, bolt(122, 108, .9)), Cn = mk(true, "aucune douleur, aucune appréhension", GRN);
    S["msp:or_passext"] = { views: [[mk(false, "procubitus, MI relâchés", GRY), "Procubitus."], [A, "Le kiné élève les deux membres inférieurs tendus pour amener le rachis lombaire en extension passive."]],
      res: [["A", Cn], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif (ni douleur, ni appréhension)", "B : douleur lombaire ou appréhension = instabilité", "B : instabilité lombaire, spondylolisthésis possible", "B : sciatique par conflit disco-radiculaire"], ok: [0, 1, 2] },
      tip: "À associer au prone instability test. Cotation : douleur ou appréhension.", msp: ["or_passext"] };
  }
  // ===== Flexion du tronc : douleur au retour et compression des crêtes =====
  { const lbl = (t, c = GRY) => T(312, 36, t, 8, c, "end");
    const ph = (lean, ex, t, c) => { const B = bend({ x: 120, lean, wr: lean > 70 ? [[170, 178], [166, 176]] : null }); return svg(floor + B.s + ex + lbl(t, c), "Vue de côté : flexion puis retour"); };
    const ret = ph(30, arr([180, 90], [165, 70], RED, 8) + bolt(112, 86, .9), "douleur au retour", RED);
    const comp = (() => { const B = backFig({ x: 160, arms: "hips" }); return svg(floor + B.s + palm([B.cL[0] - 8, B.cL[1] - 4], 0) + palm([B.cR[0] + 8, B.cR[1] - 4], 180) + push([B.cL[0] - 26, B.cL[1] - 4], 0, RED, 1) + push([B.cR[0] + 26, B.cR[1] - 4], 180, RED, 1) + mark(B.cR[0] + 4, B.cR[1] - 8, "crêtes iliaques", 26, -22) + lbl("on comprime les crêtes"), "Vue de dos : compression des crêtes"); })();
    const A = ph(30, arr([180, 90], [165, 70], RED, 8) + bolt(112, 86, .9), "douleur au retour sans compression", RED);
    const Bb = (() => { const B = bend({ x: 120, lean: 30 }); return svg(floor + B.s + palm([96, 120], 0) + palm([140, 120], 180) + lbl("avec compression : douleur diminuée", GRN), "Retour avec compression des crêtes"); })();
    S["msp:or_flexretour"] = { views: [[ph(80, "", "flexion jambes tendues", GRY), "Debout, flexion jambes tendues (ou Jefferson curl) puis retour."], [comp, "Refaire le mouvement en accompagnant avec les mains sur les crêtes iliaques ou en les comprimant."]],
      res: [["A", A], ["B", Bb]],
      q: { t: "Que conclus-tu ?", o: ["A : douleur au retour = possible instabilité (sacro-iliaque ou lombaire)", "B : douleur diminuée avec la compression des crêtes = modification de symptôme positive", "A : la douleur au retour mesure la souplesse des ischio-jambiers", "B : idée proche du pelvic belt test (ASLR)"], ok: [0, 1, 3] },
      tip: "Douleur au retour, avec et sans compression. Idée proche du pelvic belt test (ASLR).", msp: ["or_flexretour"] };
  }
  // ===== Phalen-Dickson =====
  { const lbl = (t, c = GRY) => T(312, 36, t, 8, c, "end");
    const mk = (z) => { const hp = [160, 118], b = pose.stand({ x: 160, dir: 1, lean: 14 });
      const nk = [hp[0] + 22, hp[1] - 54], o = { kind: "pat", neck: nk, head: [nk[0] + 12, nk[1] - 8], look: [1, 0], facing: 1, shirt: TEE,
        n: { sh: [nk[0], nk[1] + 5], wr: [nk[0] + 8, nk[1] + 52], elS: 1, hp, kn: [hp[0] + 22, hp[1] + 34], an: [hp[0] + 4, 180], knS: -1, toe: [hp[0] + 18, 184] }, f: { sh: [nk[0] - 2, nk[1] + 6], wr: [nk[0] + 6, nk[1] + 52], elS: 1, hp: [hp[0] - 3, hp[1] + 1], kn: [hp[0] + 18, hp[1] + 35], an: [hp[0] + 2, 180], knS: -1, toe: [hp[0] + 16, 184] } };
      return svg(floor + person(o) + P(`M${hp[0] - 12},${hp[1] - 46} Q${hp[0] - 26},${hp[1] - 24} ${hp[0] - 10},${hp[1] - 4} Q${hp[0] - 20},${hp[1] + 4} ${hp[0] - 12},${hp[1] + 14}`, "none", RED, 2.2) + lbl("hanches et genoux fléchis", RED) + T(312, 47, "tronc déjeté vers l'avant", 8, RED, "end") + mark(hp[0] - 22, hp[1] - 24, "lordose", -22, -4) + mark(hp[0] - 14, hp[1] + 6, "cyphose lombo-sacrée", -22, 14), "Vue de profil : attitude"); };
    const A = mk(), N = (() => { const b = pose.stand({ x: 160, dir: 1, z: .95 }); return svg(floor + person(b) + lbl("attitude normale : signe absent", GRN), "Vue de profil"); })();
    S["msp:or_phalen"] = { views: [[A, "Observation debout et à la marche : base de sustentation élargie, hanches et genoux fléchis, lordose lombaire marquée au-dessus d'une cyphose lombo-sacrée avec sacrum vertical, pli abdominal, tronc déjeté vers l'avant."]],
      res: [["A", N], ["B", A]],
      q: { t: "Que conclus-tu ?", o: ["A : signe absent", "B : signe présent = déséquilibre gravitaire antérieur d'un spondylolisthésis (ischio-jambiers rétractés)", "B : spondylolisthésis important possible", "B : attitude d'une sténose lombaire en extension maintenue"], ok: [0, 1, 2] },
      tip: "Présent ou absent. À regarder dans le constat d'attitude et le morphostatique.", msp: ["or_phalen"] };
  }
  // ===== Mesures de suivi SPA =====
  { const lbl = (t, c = GRY, y = 36) => T(150, y, t, 8, c, "end");
    const wallV = (lean, headFw, gap, t, c) => { const x = 270, b = pose.stand({ x, dir: -1, lean }), o = merge(b, { head: add(b.head, [-headFw, 0]) }); const hd = o.head, nk = o.neck;
      return svg(floor + wall(292) + person(o) + mark(hd[0] + 11, hd[1], "occiput", -14, -18) + dash([hd[0] + 11, hd[1] + 3], [292, hd[1] + 3], BLU) + T(hd[0] - 34, hd[1] + 40, gap, 8.5, BLU) + mark(nk[0] + 8, nk[1] + 6, "C7", -14, 14) + dash([nk[0] + 9, nk[1] + 8], [292, nk[1] + 8], BLU) + lbl(t, c), "Dos au mur : occiput-mur, C7-mur"); };
    const A = wallV(0, 0, "0 cm", "occiput et C7 au contact du mur", GRN), B = wallV(10, 12, "occiput-mur augmenté", "occiput-mur augmenté : cyphose", RED);
    const cerv = (() => { const b = pose.stand({ x: 160, dir: 1, z: .95 }), hd = b.head, st = add(b.neck, [8, 6]); return svg(floor + person(merge(b, { head: add(hd, [2, 8]) })) + mark(st[0], st[1], "fourchette sternale", 20, 14) + dash([hd[0] + 10, hd[1] + 10], st, BLU) + T(hd[0] + 34, hd[1] + 8, "menton-sternum", 8, BLU, "start") + T(312, 36, "cervical : menton-sternum, menton-acromion", 8, GRY, "end"), "Mesures cervicales"); })();
    const amp = (insp) => { const B = backFig({ x: 160, arms: "down" }); const r = insp ? 36 : 29; return svg(floor + B.s + `<rect x="${160 - r}" y="82" width="${2 * r}" height="6" rx="3" fill="#6a4fb3" opacity=".9"/>` + (insp ? arr([112, 85], [100, 85]) + arr([208, 85], [220, 85]) : arr([108, 85], [120, 85]) + arr([212, 85], [200, 85])) + T(312, 36, insp ? "périmètre en inspiration" : "périmètre en expiration", 8, GRY, "end"), "Ampliation thoracique (mètre ruban)"); };
    S["msp:or_occmur"] = { views: [[A, "Dos au mur : distance occiput-mur ou C7-mur (dorsal)."], [cerv, "Distance menton-sternum et menton-acromion (cervical) ; Schöber (lombaire)."], [amp(true), "Périmètre thoracique en inspiration et expiration (ampliation)."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : mesure normale (aux stades précoces de la SPA, elles peuvent être normales)", "B : augmentation de l'occiput-mur = progression de l'ankylose (cyphose)", "Baisse du Schöber ou de l'ampliation = progression de l'ankylose", "B : cyphose due à un spondylolisthésis"], ok: [0, 1, 2] },
      tip: "Centimètres, mesures régulières (annuelles). Normaux aux stades précoces.", msp: ["or_occmur"] };
  }
  // ===== Extensibilité des ischio-jambiers =====
  { const mk = (deg, lab, c, pop) => { const hip = [150, 128], an = pop ? null : pol(hip, 78, -deg);
      let n; if (pop) { const kn = [hip[0] + 4, hip[1] - 40], an2 = pol(kn, 38, -deg); n = { hp: hip, kn, an: an2, toe: [an2[0], an2[1] - 12] }; } else n = { hp: hip, an, toe: [an[0] + 5, an[1] - 12] };
      const a = n.an, o = merge(pose.supine({ hip, dir: -1 }), { n }); const k = kine(240, [a[0] + 4, a[1] + 4], [a[0] + 10, a[1] + 2]);
      return svg(scene(k, TB() + person(o)) + (pop ? angle(n.kn, 22, -deg, -90, "") + dash(n.kn, [n.kn[0], n.kn[1] - 38], GRY) + T(60, 60, "angle poplité", 8.5, BLU, "start") : angle(hip, 26, -deg, 0, deg + "°") + dash(hip, [hip[0] + 60, hip[1]], GRY)) + T(10, 36, lab, 8.5, c, "start"), pop ? "Hanche à 90° : extension du genou" : "Élévation passive de la jambe tendue"); };
    const A = mk(80, "grande amplitude", GRN), B = mk(45, "angle diminué", RED);
    S["msp:or_ij"] = { views: [[A, "Décubitus dorsal : élévation passive de la jambe tendue en notant l'angle de flexion de hanche."], [mk(70, "", GRY, true), "Ou hanche à 90° et extension du genou (angle poplité) ; comparer."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : amplitude conservée, comparer avec l'autre côté (ex. 87° à droite, 90° à gauche)", "B : angle diminué = hypo-extensibilité des ischio-jambiers", "B : ne pas tester ni étirer agressivement en cas de sciatalgie (risque d'irriter le nerf)", "B : positif si la douleur est dans l'aine"], ok: [0, 1, 2] },
      tip: "Angle (ex. 87° à droite, 90° à gauche). Ne PAS étirer ni tester agressivement en cas de sciatalgie (risque d'irriter le nerf, CR gériatrie 26/09/2024).", msp: ["or_ij"] };
  }
  // ===== Extensibilité du droit fémoral (Ely) =====
  { const mk = (up, lab, c, ex = "") => { const hip = [190, 126 - up], kn = [230, 128], an = pol(kn, 38, up ? -125 : -118);
      const o = { kind: "pat", neck: [132, 125 - up], head: [117, 126 - up], look: [0, 1], facing: -1, n: { sh: [128, 122], el: [130, 126], wr: [118, 128], elS: 1, hp: hip, kn, an, toe: [an[0] - 8, an[1] - 4] }, f: { sh: [130, 124], wr: [120, 129], el: [132, 127], hp: [hip[0], hip[1] - 3], kn: [kn[0], kn[1] - 3], an: [kn[0] + 30, kn[1] - 3], toe: [kn[0] + 38, kn[1] - 3] } };
      const k = kine(244, [hip[0] - 4, hip[1] - 14], [an[0] + 2, an[1] + 2]);
      return svg(scene(k, TB(300) + person(o)) + mark(hip[0] - 4, hip[1] - 12, "fesse", -30, 2) + dash(an, [hip[0] + 8, hip[1] - 6], BLU) + T(an[0] - 16, an[1] - 14, "talon-fesse", 8, BLU, "end") + T(10, 36, lab, 8.5, c, "start") + ex, "Vue de côté (procubitus)"); };
    const A = mk(0, "distance talon-fesse comparée (ex. 4 cm)", GRN), B = mk(8, "distance augmentée, bassin qui décolle", RED, arr([180, 90], [180, 108]));
    S["msp:or_ely"] = { views: [[A, "Procubitus : flexion passive du genou, on mesure la distance talon-fesse et on compare."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : distance faible et symétrique (ex. 4 cm à droite, 5 cm à gauche)", "B : distance augmentée ou bassin qui décolle = hypo-extensibilité du droit fémoral", "B : le test de Thomas modifié l'objective aussi", "B : hypo-extensibilité des ischio-jambiers"], ok: [0, 1, 2] },
      tip: "Raideur du droit fémoral (bassin en antéversion, hyperlordose). Le test de Thomas modifié l'objective aussi. En procubitus, mieux pour comparer (rapport « anté-listhésis »). Écrit « test d'Illy » dans les documents.", msp: ["or_ely"] };
  }
  // ===== Phalen lombaire =====
  { const lbl = (t, c = GRY, y = 36) => T(312, y, t, 8, c, "end");
    const ext = (t) => { const b = pose.stand({ x: 150, dir: 1, lean: -12, z: .95 }); return svg(floor + person(b) + chrono(40, 48, "60 s") + arr([140, 90], [128, 96], RED) + lbl(t, GRY), "Debout : extension lombaire maintenue"); };
    const A = ext("extension lombaire « complète », 60 s");
    const flexV = (() => { const b = pose.stand({ x: 110, dir: 1, lean: 50, z: .95 }); const wr = [[196, 128], [200, 128]]; const o = merge(b, { n: { wr: wr[0] }, f: { wr: wr[1] } });
      return svg(floor + `<rect x="170" y="130" width="130" height="8" rx="3" fill="#7fd6c9" stroke="#2f9a8f"/><rect x="178" y="138" width="7" height="48" fill="${TBL}"/><rect x="286" y="138" width="7" height="48" fill="${TBL}"/>` + person(o) + lbl("flexion, mains sur la table : les symptômes diminuent", GRN), "Soulagement en flexion"); })();
    const sym = (txt, c, pain) => { const b = pose.stand({ x: 150, dir: 1, lean: -12, z: .95 }); return svg(floor + person(b) + chrono(40, 48, "60 s") + (pain ? bolt(168, 150, .9) + bolt(140, 150, .9) + T(60, 120, "douleur, faiblesse, hypoesthésie", 7.5, RED, "start") : "") + lbl(txt, c), "Évolution pendant les 60 s"); };
    const P1 = sym("symptômes des MI rapides et progressifs", RED, true), N1 = sym("pas de symptôme des MI", GRN, false);
    S["msp:or_phalenlomb"] = { views: [[A, "Debout, extension lombaire « complète » maintenue 60 secondes."], [flexV, "Puis le patient se stabilise en flexion, mains sur la table."]],
      res: [["A", N1], ["B", P1]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif (pas de symptôme des MI)", "B : symptômes des MI (douleur, faiblesse, hypoesthésie) qui apparaissent rapidement et progressivement, puis diminuent en flexion = sténose lombaire", "B : ischémie neurale (claudication neurogène)", "B : douleur d'extension seule = toujours une sténose"], ok: [0, 1, 2] },
      tip: "Reproduire les symptômes d'un canal lombaire étroit (claudication neurogène). L'extension lombaire douloureuse se voit aussi dans les atteintes discales, la lyse isthmique et le syndrome de la charnière D12-L1.", msp: ["or_phalenlomb"] };
  }
  // ===== Flèches sagittales =====
  { const lbl = (t, c = GRY, y = 36) => T(312, y, t, 8, c, "end");
    const mk = (a, b, c, t) => { const o = pose.stand({ x: 150, dir: 1, z: .95 }); const hp = o.n.hp, nk = o.neck; const X = hp[0] - 14;
      return svg(floor + person(o) + P(`M${X},24 V182`, "none", "#2f3566", 1.3) + C(X, 22, 2.5, "#2f3566") +
        dash([X, hp[1] - 24], [X - a, hp[1] - 24]) + T(X - a - 4, hp[1] - 22, "lombaire L3", 7.5, RED, "end") + dash([X, nk[1] + 20], [X - 5, nk[1] + 20]) + mark(X - 3, nk[1] + 22, "dorsale", -26, 4) + lbl(t, c), "De profil devant le fil à plomb (flèches)"); };
    const A = mk(8, 0, GRN, "lombaire normale : 3 à 4 cm"), B = mk(16, 0, RED, "plus de 4 cm = hyperlordose");
    S["msp:or_fleches"] = { views: [[A, "Patient debout, vu de dos et de profil devant le cadre morphologique ou le fil à plomb : mesurer la distance entre le repère et les épineuses au sommet de chaque courbure (ou sur radiographie)."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : flèche lombaire normale (3 à 4 cm en L3)", "B : plus de 4 cm = hyperlordose", "Moins de 1-2 cm = inversion de la courbure", "Flèche lombaire normale : 6 à 8 cm"], ok: [0, 1, 2] },
      tip: "Flèche lombaire normale 3 à 4 cm en L3 (plus de 4 cm = hyperlordose ; moins de 1-2 cm = inversion) ; cyphose dorsale normale 3 à 5 cm ; flèche cervicale 6 à 8 cm (sur radio, de C2 à C7). Pour la lordose cervicale, le segment en délordose ou en hyperlordose compte plus que le chiffre.", msp: ["or_fleches"] };
  }
  // ===== Plaquer les lombes =====
  { const lbl = (t, c = GRY, y = 36) => T(312, y, t, 8, c, "end");
    const mk = (flat, t, c) => { const o = pose.stand({ x: 150, dir: 1, z: .95 }); const hp = o.n.hp, nk = o.neck, X = hp[0] - 12;
      const k = flat ? 2 : 11, lum = P(`M${X},${hp[1] - 4} Q${X - k},${hp[1] - 26} ${X},${hp[1] - 48}`, "none", RED, 2.4), dors = P(`M${X},${hp[1] - 48} Q${X - 8},${nk[1] + 12} ${X},${nk[1] + 4}`, "none", BLU, 2.4);
      return svg(floor + wall(262) + person(o) + lum + dors + (flat ? arr([60, hp[1] - 24], [X - 4, hp[1] - 24]) : "") + lbl(t, c), "De profil"); };
    const V = mk(false, "lombes non plaquées : lordose", GRY), A = mk(true, "lordose qui s'efface = secondaire", GRN), B = mk(false, "lordose qui persiste = primaire", RED);
    S["msp:or_plaquer"] = { views: [[V, "On demande au patient de plaquer ses lombes (effacer la lordose)."], [A, "On observe ce que deviennent la lordose lombaire, la cyphose dorsale et la lordose cervicale."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : lordose qui s'efface = secondaire (elle entraîne la moitié inférieure de la cyphose)", "B : lordose qui persiste = primaire", "Cyphose qui se plaque en bas mais se soulève en haut en augmentant la lordose cervicale = cyphose primaire", "Cyphose qui se plaque sans augmenter la lordose cervicale = primaire"], ok: [0, 1, 2] },
      tip: "Savoir si une hyperlordose lombaire ou une hypercyphose dorsale est primaire ou secondaire. Remarque du chapitre « déformations orthopédiques du rachis » (cours « approche multi »).", msp: ["or_plaquer"] };
  }
  // ===== Palper-rouler de Kibler =====
  { const lbl = (t, c = GRY, y = 196) => T(312, y, t, 8, c, "end");
    const back = (ex, t, c) => { const B = backFig({ x: 160 }); return svg(floor + B.s + spineDots([160, 56], [160, 116], 11) + ex + lbl(t, c), "Vue de dos : zones paravertébrales"); };
    const roll = back(palm([140, 88], 0) + arr([120, 100], [120, 80], RED, 6) + mark(140, 98, "pli de peau roulé", -18, 22), "palper-rouler paravertébral", GRY);
    const seg = back(palm([160, 106], 90) + mark(160, 108, "épineuse Th12-L1", 28, 10), "pression sur les épineuses, palpation articulaire", GRY);
    const A = back(mark(146, 90, "peau normale", -14, 18, GRN), "palper-rouler indolore", GRN), B = back(P("M140,84 q6,-8 12,0 q-6,8 -12,0z", "#e5485a", "#9c2a37", 1) + bolt(160, 92, .9) + mark(146, 86, "cellulalgie : peau épaissie", -14, -22, RED), "douloureux dans le territoire d'un nerf rachidien", RED);
    S["msp:or_kibler"] = { views: [[roll, "Palper-rouler des zones paravertébrales et du territoire cutané des nerfs rachidiens."], [seg, "Puis pression sur les épineuses et palpation des articulaires (ex. charnière Th12-L1)."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : palper-rouler indolore, pas d'épaississement cutané", "B : palper-rouler douloureux dans le territoire d'un nerf rachidien = cellulalgie témoin d'une dysfonction vertébrale segmentaire (Maigne)", "B : douleur unilatérale à la palpation articulaire et inter-épineuse = dysfonction vertébrale segmentaire", "B : l'imagerie montre toujours la lésion"], ok: [0, 1, 2] },
      tip: "Rechercher une cellulalgie témoin d'une dysfonction intervertébrale mineure (DIM) : syndrome cellulo-téno-périosto-myalgique vertébral segmentaire ; syndrome de la charnière thoraco-lombaire. L'imagerie ne montre rien.", msp: ["or_kibler"] };
  }
  // ===== Stabilizer =====
  { const gd = (v, t) => gauge([268, 66], 26, v, false) + T(268, 108, t, 8, GRY);
    const lumb = svg(scene(kine(215, [236, 96], [248, 96]), TB() + pad(108, 129, 34, 8) + person(merge(pose.supine({ hip: [150, 128] }), { n: { kn: [190, 92], an: [214, 130] }, f: { kn: [194, 94], an: [218, 131] } }))) + tube([124, 134], [244, 70]) + gd(40, "40 mmHg") + mark(124, 128, "coussin sous les lombaires", -10, -34), "DD : coussin lombaire à 40 mmHg");
    const dv = (() => { const hip = [196, 126], pr = merge(pose.prone({ hip, dir: 1 }), { n: { an: [hip[0] - 78, 130] }, f: { an: [hip[0] - 78, 126] } });
      return svg(TB(300) + pad(120, 130, 34, 8) + person(pr) + tube([136, 136], [244, 70]) + gd(70, "70 mmHg") + mark(136, 132, "coussin sous le ventre", -10, 40), "DV : coussin sous le ventre à 70 mmHg"); })();
    const cerv = svg(TB() + pad(70, 129, 24, 8) + person(merge(pose.supine({ hip: [190, 128] }), { n: { kn: [230, 92], an: [254, 130] }, f: { kn: [234, 94], an: [258, 131] } })) + tube([82, 134], [248, 70]) + gd(20, "20 mmHg") + mark(82, 128, "coussin sous la nuque", 6, 38), "Cervical : coussin sous la nuque à 20 mmHg");
    const dial = (v, g, t, c, t2) => svg(gauge([160, 106], 62, v, true, g) + T(160, 34, t, 9, c) + T(160, 188, t2, 8, GRY), "Lecture du manomètre");
    const A = dial(43, 40, "40 → 42 à 44 mmHg : « rentrer le ventre »", GRN, "DD : +2 à 4 mmHg = transverse OK"), B = dial(40, 40, "l'aiguille ne bouge pas", RED, "impossible de rentrer le ventre : rééduquer"),
      Cc = dial(62, 70, "70 → 64 à 60 mmHg", GRN, "DV : transverse OK, 10 × 10 s en respirant normalement"), D = dial(22, 20, "20 → 22 mmHg, tenu 10 s", GRN, "cervical : 10 s à chaque niveau, de 20 à 30 mmHg");
    S["tm-t-stabilizer"] = { views: [[lumb, "DD, coussin sous les lombaires gonflé à 40 mmHg : le patient doit « rentrer le ventre » et provoquer une augmentation de la pression de 2 à 4 mmHg (diapo p. 107)."], [dv, "DV : 70 mmHg, transverse OK = 64 à 60 mmHg, 10 × 10 s en respirant normalement (diapo p. 108)."], [cerv, "Cervical : tenir 10 s à chaque niveau à partir de 20 → 30 mmHg (diapo p. 113)."]],
      res: [["A", A], ["B", B], ["C", Cc], ["D", D]],
      q: { t: "Que conclus-tu ?", o: ["A : +2 à 4 mmHg en rentrant le ventre = contrôle moteur correct", "B : aiguille qui ne bouge pas, impossible de rentrer le ventre : rééduquer", "C : en DV, 70 → 64 à 60 mmHg = transverse OK", "A : il faut pousser le plus fort possible, jusqu'à 200 mmHg"], ok: [0, 1, 2] },
      tip: "Bio-feedback ; contrôler l'ASLR / pelvic belt test (variation de pression = défaut de contrôle) ; exercices variés en gardant la pression ; patients chroniques. Cervical : reprogrammer les sous-occipitaux, sans douleur. Réglages : 70 mmHg dans le cours de Papalia, 100 mmHg dans un CR (procubitus).", pages: [["333dc6e14e", 107], ["333dc6e14e", 108], ["333dc6e14e", 113]], msp: ["or_stabilizer"] };
  }
})();

// ===== groupe msp-epaule =====
// ============================================================================
//  Cabinet du kiné : groupe « msp-epaule » (appli MSP : épaule, coude, main).
//  Textes repris des fiches MSP (node ~/w/tools/msptest.js <id>).
// ============================================================================
(function () {
  const K = window.KL;
  const { SK, SKD, SKS, HAIR, TEE, TEED, SHORT, BL, BLD, PANT, f, cap, C, P, T, arr, bolt, mark, dash, tableSide, tableTop, floor, svg,
    add, sub, mul, unit, rot, mid, pol, ik, person, head, chair, stool, wall, cushion, angle, rotArrow, palm, push, legend, merge, pose } = K;
  const S = window.KINE_SCHEMAS;
  const RED = "#e5485a", GREEN = "#2f9a8f", BLUE = "#2f6fb8", GREY = "#5a6b9a", PINK = "#c0306a";

  // ---------------------------------------------------------------------------
  //  Petit moteur 3D pour le membre supérieur.
  //  Repère du corps : x = côté GAUCHE du patient, y = vers le bas, z = vers l'avant.
  //  s = -1 : bras droit (latéral = -x) ; s = +1 : bras gauche.
  // ---------------------------------------------------------------------------
  const v3 = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
    rotX: (v, d) => { const r = d * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c]; },
    rotY: (v, d) => { const r = d * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]; },
    rotK: (v, k, d) => { const r = d * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), kv = k[0] * v[0] + k[1] * v[1] + k[2] * v[2],
      kx = [k[1] * v[2] - k[2] * v[1], k[2] * v[0] - k[0] * v[2], k[0] * v[1] - k[1] * v[0]];
      return [0, 1, 2].map(i => v[i] * c + kx[i] * s + k[i] * kv * (1 - c)); }
  };
  // posture du bras : el = élévation (0 = pendant, 90 = horizontal, 180 = en haut) ; pl = plan (0 = frontal/abduction, 30 = plan de la scapula, 90 = sagittal/flexion, > 90 = adduction horizontale)
  // rot = rotation humérale (RE > 0, RI < 0) ; flex = flexion du coude ; sup = supination (> 0) / pronation (< 0) de l'avant-bras
  const armVec = (s, { el = 0, pl = 0, rot: r = 0, flex = 0, sup = 0 }) => {
    let fo = [0, 1, 0], th = [0, 0, 1];
    th = v3.rotY(th, s * sup);
    fo = v3.rotX(fo, flex); th = v3.rotX(th, flex);
    fo = v3.rotY(fo, s * r); th = v3.rotY(th, s * r);
    const a = s * Math.cos(pl * Math.PI / 180), c = Math.sin(pl * Math.PI / 180), k = [c, 0, -a];
    const hu = v3.rotK([0, 1, 0], k, el); fo = v3.rotK(fo, k, el); th = v3.rotK(th, k, el);
    return { hu, fo, th };
  };
  // vues : body 3D -> écran [x, y] + profondeur d (grand = devant)
  const VIEWS = {
    front: (p, o) => [o[0] + p[0], o[1] + p[1], p[2]],
    back: (p, o) => [o[0] - p[0], o[1] + p[1], -p[2]],
    right: (p, o) => [o[0] + p[2], o[1] + p[1], -p[0]],          // vu du côté droit du patient (il regarde vers la droite)
    left: (p, o) => [o[0] - p[2], o[1] + p[1], p[0]],            // vu du côté gauche (il regarde vers la gauche)
    top: (p, o) => [o[0] + p[0], o[1] + p[2], -p[1]],            // vu du dessus, l'avant du patient en bas de l'image
    supR: (p, o) => [o[0] + p[1], o[1] - p[2], -p[0]],           // couché sur le dos, tête à gauche, vu de son côté droit
    supTop: (p, o) => [o[0] + p[1], o[1] - p[0], p[2]]           // couché sur le dos, tête à gauche, vu du dessus (côté droit en bas)
  };
  // bras du patient (peau + manche courte) avec main et pouce
  const armSvg = (sh, el, wr, th, z, far, shirt = TEE, shirtD = TEED, sleeve = .45) => {
    const sk = far ? SKS : SK, W = w => w * z * .86; let t = "";
    t += cap(sh, el, W(9.5), W(8), sk) + cap(el, wr, W(8), W(6.5), sk);
    if (sleeve) t += cap(sh, mid(sh, el, sleeve), W(12), W(10.5), far ? K.shade(shirt) : shirt, shirtD);
    const fd = sub(wr, el), fl = Math.hypot(fd[0], fd[1]), hd = fl > 4 ? unit(fd) : [0, 1], hc = add(wr, mul(hd, fl > 4 ? 3.5 * z * Math.min(1, fl / 14) : 0));
    const tl = Math.hypot(th[0], th[1]);
    if (tl > .25) { const tv = unit(th); t += cap(add(hc, mul(tv, 2 * z)), add(add(hc, mul(tv, 6.5 * z * Math.min(1, tl))), mul(hd, 2 * z)), 3.6 * z, 3 * z, sk); }
    t += fl > 4 ? `<ellipse cx="${f(hc[0])}" cy="${f(hc[1])}" rx="${f(5.2 * z)}" ry="${f(3.9 * z)}" transform="rotate(${f(Math.atan2(hd[1], hd[0]) * 180 / Math.PI)} ${f(hc[0])} ${f(hc[1])})" fill="${sk}" stroke="${SKD}" stroke-width="1.1"/>`
      : C(hc[0], hc[1], 4.6 * z, sk, SKD, 1.1);
    return t;
  };
  // ---------------------------------------------------------------------------
  //  Patient articulé : fig({ view, o:[x,y] (milieu du bassin), z, sit, R:{...bras droit}, Lf:{...bras gauche}, mood, look, legs })
  //  renvoie { svg, J } : J = points écran utiles (épaules, coudes, poignets, mains, tête…)
  // ---------------------------------------------------------------------------
  const fig = (o) => {
    const z = o.z || 1, V = VIEWS[o.view], pr = p => V(v3.mul(p, z), o.o);
    const Lu = 25, Lf = 23, shY = -53, sw = 16;
    const J = {}, items = [];
    const shR = [-sw, shY, 0], shL = [sw, shY, 0], neck = [0, -58, 0], headP = [0, -72, 0], hipR = [-7, 0, 0], hipL = [7, 0, 0];
    const leg = o.sit ? { kn: 40, an: [2, 40, 42] } : null;
    const P2 = p => { const q = pr(p); return [q[0], q[1]]; };
    J.neck = P2(neck); J.head = P2(headP); J.pel = P2([0, 0, 0]); J.shR = P2(shR); J.shL = P2(shL);
    // bras
    const arm = (s, a) => { if (!a) return; const shp = s < 0 ? shR : shL, v = armVec(s, a), e = v3.add(shp, v3.mul(v.hu, Lu)), w = v3.add(e, v3.mul(v.fo, Lf)), hc = v3.add(w, v3.mul(v.fo, 4));
      const S2 = pr(shp), E = pr(e), W2 = pr(w), TH = pr(v3.add(w, v.th)), O = pr([0, 0, 0]);
      const k = s < 0 ? "R" : "L"; J["sh" + k] = [S2[0], S2[1]]; J["el" + k] = [E[0], E[1]]; J["wr" + k] = [W2[0], W2[1]]; J["ha" + k] = P2(hc); J["v" + k] = v;
      const thv = [TH[0] - W2[0], TH[1] - W2[1]].map(x => x / z);
      const far = (S2[2] + E[2] + W2[2]) / 3 < -4 * z && o.view !== "front" && o.view !== "top" && o.view !== "supTop";
      items.push({ d: Math.max(E[2], W2[2], S2[2]) > 6 * z ? (E[2] + W2[2]) / 2 + 50 : (E[2] + W2[2]) / 2, s: armSvg([S2[0], S2[1]], [E[0], E[1]], [W2[0], W2[1]], thv, z, far && !a.noShade, o.shirt, o.shirtD, a.sleeve === undefined ? .45 : a.sleeve) + (a.extra || "") }); };
    arm(-1, o.R); arm(1, o.Lf);
    // corps
    const sk = SK, shirt = o.shirt || TEE, shirtD = o.shirtD || TEED;
    let body = "";
    if (o.view === "front" || o.view === "back") {
      const a = P2(shR), b = P2(shL), c = P2(hipL), d = P2(hipR), nk = P2(neck), hd = P2(headP);
      let legs = "";
      for (const hp3 of [hipR, hipL]) { const hp = P2(hp3), sgn = Math.sign(hp3[0]);
        const kn = o.sit ? P2([hp3[0] + sgn * 2, 6, 40]) : P2([hp3[0], 40, 0]), an = o.sit ? P2([hp3[0] + sgn * 2, 44, 42]) : P2([hp3[0], 79, 0]);
        legs += o.sit ? cap(hp, kn, 21 * z * .86, 18 * z * .86, SHORT, "#1b1b24") + cap(kn, an, 14 * z * .86, 10 * z * .86, sk) + cap(add(an, [0, -1]), add(an, [sgn * (o.view === "back" ? -1 : 1) * 2, 3 * z]), 11 * z, 10 * z, sk)
          : cap(hp, kn, 21 * z * .86, 15 * z * .86, sk) + cap(kn, an, 14 * z * .86, 10 * z * .86, sk) + cap(hp, mid(hp, kn, .38), 22 * z * .86, 19 * z * .86, SHORT, "#1b1b24") + cap(an, add(an, [sgn * 3, 2]), 9 * z, 8 * z, sk); }
      const w = (o.waist || 1);
      body = legs + cap(nk, mid(nk, hd, .55), 9 * z, 9 * z, sk) +
        P(`M${f(a[0])},${f(a[1] - 4 * z)} Q${f(nk[0])},${f(nk[1] - 3 * z)} ${f(b[0])},${f(b[1] - 4 * z)} L${f(b[0] + Math.sign(b[0] - a[0]) * 2 * z)},${f(b[1] + 8 * z)} L${f(c[0] + Math.sign(c[0] - d[0]) * 7 * z * w)},${f(c[1])} L${f(d[0] + Math.sign(d[0] - c[0]) * 7 * z * w)},${f(d[1])} L${f(a[0] - Math.sign(b[0] - a[0]) * 2 * z)},${f(a[1] + 8 * z)}Z`, shirt, shirtD, 1.4) +
        P(`M${f(c[0] + Math.sign(c[0] - d[0]) * 8 * z)},${f(c[1] - 7 * z)} L${f(d[0] + Math.sign(d[0] - c[0]) * 8 * z)},${f(d[1] - 7 * z)} L${f(d[0] + Math.sign(d[0] - c[0]) * 8 * z)},${f(d[1] + 6 * z)} L${f(c[0] + Math.sign(c[0] - d[0]) * 8 * z)},${f(c[1] + 6 * z)}Z`, SHORT, "#1b1b24") +
        head(hd, [0, -1], o.view === "back" ? "back" : (o.look || undefined), { mood: o.mood, r: 11 * z });
    } else if (o.view === "right" || o.view === "left") {
      const dir = o.view === "right" ? 1 : -1, nk = P2(neck), pel = P2([0, 0, 0]), hd = P2(headP);
      let legs = "";
      for (const hp3 of [hipL, hipR]) { const near = (o.view === "right") === (hp3[0] < 0), hp = P2(hp3);
        const kn = o.sit ? P2([hp3[0], -1, 40]) : P2([hp3[0], 40, 0]), an = o.sit ? P2([hp3[0], 39, 42]) : P2([hp3[0], 79, 0]);
        const skc = near ? sk : SKS; legs += cap(hp, kn, 21 * z * .86, 15 * z * .86, skc) + cap(kn, an, 14 * z * .86, 10 * z * .86, skc) + cap(hp, mid(hp, kn, o.sit ? .5 : .38), 22 * z * .86, 19 * z * .86, near ? SHORT : "#24212e", "#1b1b24") +
          cap(sub(an, [dir * 3 * z, 0]), add(an, [dir * 13 * z, 1]), 10 * z * .86, 8 * z * .86, skc); }
      body = legs + cap(nk, mid(nk, hd, .55), 9 * z, 9 * z, sk) + cap(nk, pel, 27 * z * .86, 25 * z * .86, shirt, shirtD) + cap(mid(nk, pel, .85), add(pel, [0, 2]), 25 * z * .86, 25 * z * .86, SHORT, "#1b1b24") +
        head(hd, [0, -1], o.look || [dir, 0], { mood: o.mood, r: 11 * z });
    } else if (o.view === "top") {
      const a = P2(shR), b = P2(shL), hd = P2(headP);
      body = P(`M${f(a[0] - 4)},${f(a[1])} Q${f(a[0] - 4)},${f(a[1] - 10 * z)} ${f(hd[0])},${f(hd[1] - 11 * z)} Q${f(b[0] + 4)},${f(b[1] - 10 * z)} ${f(b[0] + 4)},${f(b[1])} Q${f(b[0] + 4)},${f(b[1] + 10 * z)} ${f(hd[0])},${f(hd[1] + 10 * z)} Q${f(a[0] - 4)},${f(a[1] + 10 * z)} ${f(a[0] - 4)},${f(a[1])}Z`, shirt, shirtD, 1.4) +
        head(hd, [0, -1], "top", { r: 11 * z });
    } else if (o.view === "supR") { // couché sur le dos vu de côté (tête à gauche)
      const nk = P2(neck), pel = P2([0, 0, 0]), hd = P2(headP);
      let legs = "";
      for (const hp3 of [hipL, hipR]) { const near = hp3[0] < 0, hp = P2(hp3), kn = P2([hp3[0], 40, 0]), an = P2([hp3[0], 79, 0]), skc = near ? sk : SKS;
        legs += cap(hp, kn, 21 * z * .86, 15 * z * .86, skc) + cap(kn, an, 14 * z * .86, 10 * z * .86, skc) + cap(hp, mid(hp, kn, .38), 22 * z * .86, 19 * z * .86, near ? SHORT : "#24212e", "#1b1b24") + cap(an, add(an, [1, -12 * z]), 9 * z, 8 * z, skc); }
      body = legs + cap(nk, mid(nk, hd, .55), 9 * z, 9 * z, sk) + cap(nk, pel, 27 * z * .86, 25 * z * .86, shirt, shirtD) + cap(mid(nk, pel, .85), add(pel, [2, 0]), 25 * z * .86, 25 * z * .86, SHORT, "#1b1b24") +
        head(hd, [-1, 0], [0, -1], { mood: o.mood, r: 11 * z });
    } else if (o.view === "supTop") {
      const a = P2(shR), b = P2(shL), c = P2(hipL), d = P2(hipR), hd = P2(headP);
      let legs = "";
      for (const hp3 of [hipR, hipL]) { const hp = P2(hp3), an = P2([hp3[0], 79, 0]); legs += cap(hp, mid(hp, an, .5), 21 * z * .86, 15 * z * .86, sk) + cap(mid(hp, an, .5), an, 14 * z * .86, 10 * z * .86, sk) + cap(hp, mid(hp, an, .2), 22 * z * .86, 19 * z * .86, SHORT, "#1b1b24") + P(`M${f(an[0])},${f(an[1] - 4)} q10,0 11,4 q-1,4 -11,4z`, sk, SKD); }
      body = legs + P(`M${f(a[0])},${f(a[1])} L${f(b[0])},${f(b[1])} L${f(c[0])},${f(c[1] - 5)} Q${f(c[0] + 8)},${f(mid(c, d)[1])} ${f(d[0])},${f(d[1] + 5)}Z`, shirt, shirtD, 1.4) +
        P(`M${f(c[0] - 6)},${f(c[1] - 8)} H${f(c[0] + 8)} V${f(d[1] + 8)} H${f(c[0] - 6)}Z`, SHORT) + cap(P2(neck), hd, 9 * z, 9 * z, sk) + head(hd, [-1, 0], undefined, { mood: o.mood, r: 11 * z });
    }
    items.push({ d: 0, s: body });
    items.sort((a, b) => a.d - b.d);
    return { svg: items.map(i => i.s).join(""), J, z };
  };
  // kiné : corps (person sans bras) + bras dessinés à part pour gérer la profondeur
  const kArm = (sh, wr, s = 1, z = 1) => { const el = ik(sh, wr, 25 * z, 23 * z, s), W = w => w * z * .86, hd = unit(sub(wr, el)), hc = add(wr, mul(hd, 3.5 * z));
    return cap(sh, el, W(11), W(9), BL, BLD) + cap(el, mid(el, wr, .35), W(9), W(8), BL, BLD) + cap(mid(el, wr, .3), wr, W(7.5), W(6.5), SK) +
      `<ellipse cx="${f(hc[0])}" cy="${f(hc[1])}" rx="${f(5.4 * z)}" ry="${f(4.1 * z)}" transform="rotate(${f(Math.atan2(hd[1], hd[0]) * 180 / Math.PI)} ${f(hc[0])} ${f(hc[1])})" fill="#f6d2b4" stroke="${SKD}" stroke-width="1.1"/>`; };
  // kiné debout de profil (dir = sens du regard) ; renvoie { body, sh: [épaule proche, épaule loin] }
  const kine = ({ x = 250, y = 184, dir = -1, lean = 0, z = 1, front = false } = {}) => {
    const b = pose.stand({ x, y, dir, kind: "kine", lean, z, front });
    const nb = merge(b, { n: { wr: null, kn: mid(b.n.hp, b.n.an, .5) }, f: { wr: null, kn: mid(b.f.hp, b.f.an, .5) } });
    return { body: person(nb), shN: b.n.sh, shF: b.f.sh, b };
  };
  const kineSit = ({ seat = [250, 140], dir = -1, z = 1, lean = 0, y = 184 } = {}) => {
    const b = pose.sit({ seat, dir, kind: "kine", z, lean, y }); const nb = merge(b, { n: { wr: null }, f: { wr: null } });
    return { body: person(nb), shN: b.n.sh, shF: b.f.sh, b };
  };
  const zone = (p, label, dx = 0, dy = -16, c = RED) => C(p[0], p[1], 7, "rgba(229,72,90,.25)", c, 1.2) + (label ? T(p[0] + dx, p[1] + dy, label, 7.5, c, dx < 0 ? "end" : dx > 0 ? "start" : "middle") : "");
  const note = (x, y, txt, c = GREY, z = 8.5, a = "middle") => T(x, y, txt, z, c, a);
  const lines = (x, y, arrL, c = GREY, z = 8, a = "middle") => arrL.map((l, i) => T(x, y + i * (z + 2.5), l, z, Array.isArray(c) ? c[i] : c, a)).join("");
  const grnd = `<rect x="0" y="186" width="320" height="14" fill="#e8eef6"/>`;

  K.mspEp = { v3, armVec, VIEWS, fig, kArm, kine, zone };

  // ===========================================================================
  //  JOBE / EMPTY CAN — diapos cools-32, kobus-4
  // ===========================================================================
  {
    const armJ = { el: 90, pl: 30, rot: -90, sup: -30, flex: 0 };
    // vue de côté : patient debout regardant à droite, kiné en face
    const side = (mood = "", ex = "", armP = armJ) => { const p = fig({ view: "right", o: [110, 106], z: 1, R: armP, Lf: armP, mood });
      const k = kine({ x: 192, dir: -1, lean: 12 });
      const hR = p.J.haR, hL = p.J.haL;
      return svg(grnd + p.svg + k.body + kArm(k.shF, add(hL, [2, -5]), 1) + kArm(k.shN, add(hR, [-1, -5]), 1) + ex, "Vue de côté");
    };
    const front = (mood, ex = "", armP = armJ) => { const p = fig({ view: "front", o: [160, 106], z: 1, R: armP, Lf: armP, mood });
      const kR = add(mid(p.J.elR, p.J.wrR, .75), [0, -8]), kL = add(mid(p.J.elL, p.J.wrL, .75), [0, -8]);
      return { s: svg(grnd + p.svg + palm(kR, 90) + palm(kL, 90) + arr(add(kR, [0, -34]), add(kR, [0, -12])) + arr(add(kL, [0, -34]), add(kL, [0, -12])) + ex, "Vue de face"), J: p.J };
    };
    const top = (() => { const p = fig({ view: "top", o: [160, 96], z: 1.3, R: armJ, Lf: armJ });
      const s = p.J.shR, e = p.J.elR;
      return svg(p.svg + dash(p.J.shR, add(p.J.shR, [-70, 0]), GREY) + dash(p.J.shL, add(p.J.shL, [70, 0]), GREY) + angle(s, 34, 180, 180 - 30, "30°") + angle(p.J.shL, 34, 0, 30, "30°") +
        note(160, 186, "bras dans le plan de la scapula (30° en avant du plan frontal)", BLUE, 8) + note(160, 40, "dos du patient", GREY, 7.5), "Vue de dessus"); })();
    const F0 = front("");
    const views = [[side("", lines(250, 40, ["résistance", "vers le bas", "sur les deux bras"], RED, 8.5)), "Assis ou debout ; bras à 90° dans le plan de la scapula, rotation interne maximale (pouces vers le bas), coudes tendus ; le kiné applique une résistance vers le bas sur les deux bras (isométrique)."],
      [F0.s, "Pouces vers le bas (« empty can ») ; le patient doit résister à la force du kiné."], [top, "Plan de la scapula : élévation à 90°, 30° en avant du plan frontal."]];
    const fr = (mood, ex) => front(mood, ex).s;
    const A = fr("", note(160, 186, "tient la position, pas de douleur", GREEN, 9));
    const B = fr("aie", zone(F0.J.shR, "") + zone(F0.J.shL, "") + bolt(F0.J.shR[0] + 2, F0.J.shR[1] + 14, .8) + note(160, 186, "douleur ANTÉRIEURE de l'épaule", RED, 9));
    const drop = { el: 55, pl: 30, rot: -90, sup: -30 };
    const Cc = (() => { const p = fig({ view: "front", o: [160, 106], z: 1, R: drop, Lf: armJ, mood: "aie" });
      const kR = add(mid(p.J.elR, p.J.wrR, .75), [-5, -7]), kL = add(mid(p.J.elL, p.J.wrL, .75), [0, -8]);
      return svg(grnd + p.svg + palm(kR, 120) + palm(kL, 90) + arr(add(kR, [-14, -28]), add(kR, [-5, -11])) + arr(add(kL, [0, -34]), add(kL, [0, -12])) + note(160, 186, "le bras cède : diminution de force", RED, 9), "Vue de face"); })();
    S["msp:jobe"] = { views, res: [["A", A], ["B", B], ["C", Cc]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : douleur antérieure = conflit sous-acromial (espace SA trop petit)", "C : diminution de force = souffrance du supra-épineux (Kobus)", "B : douleur postérieure = conflit sous-acromial", "Le Jobe détecte bien un conflit interne"], ok: [0, 1, 2] },
      tip: "Cours : (−) en cas de conflit interne (position trop éloignée de l'armé). Kobus : positif si diminution de force ; si douleur, non interprétable. Se 44 %, Sp 90 % (RV+ 4,40) : plutôt pour INCLURE. À interpréter avec le full can.",
      msp: ["jobe"] };
  }


  // ===========================================================================
  //  OUTILS COMMUNS AUX AUTRES TESTS
  // ===========================================================================
  const seatP = (x, y) => `<rect x="${x - 26}" y="${y + 8}" width="62" height="7" rx="3" fill="#c9a27a" stroke="#8c6a48"/><rect x="${x - 20}" y="${y + 15}" width="5" height="${186 - y - 15}" fill="#8c6a48"/><rect x="${x + 26}" y="${y + 15}" width="5" height="${186 - y - 15}" fill="#8c6a48"/>`;
  // patient assis (ou debout) : renvoie { s, J } (s = contenu SVG, sans svg())
  const pat = (view, R, Lf, o = {}) => { const x = o.x || 110, y = o.y || 140, p = fig({ view, o: [x, y], z: o.z || 1, sit: o.sit !== false, R, Lf, mood: o.mood || "", look: o.look });
    return { s: grnd + (o.sit !== false ? seatP(x, y) : "") + p.svg, J: p.J }; };
  // kiné de profil : mains données (liste de points)
  const kBy = (kx, dir, hands, o = {}) => { const k = kine({ x: kx, dir, lean: o.lean === undefined ? 10 : o.lean, z: o.z || 1 }); return { body: k.body, arms: kArm(k.shF, hands[1] || hands[0], 1) + kArm(k.shN, hands[0], 1) }; };
  const Q = (o, ok) => ({ t: "Que conclus-tu ?", o, ok });
  const painAt = (p, label, dx = 12, dy = -14) => zone(p, label, dx, dy) + bolt(p[0] + (dx < 0 ? -10 : 10), p[1] - 8, .8);

  // ===========================================================================
  //  FULL CAN — diapo cools-60
  // ===========================================================================
  {
    const armF = { el: 90, pl: 30, rot: 60, sup: 0, flex: 0 };
    const front = (mood, ap = armF, kd = 0) => { const p = pat("front", ap, armF, { x: 160, y: 120, sit: false, mood });
      const kR = add(mid(p.J.elR, p.J.wrR, .75), [-kd, -8]), kL = add(mid(p.J.elL, p.J.wrL, .75), [0, -8]);
      return { J: p.J, s: p.s + palm(kR, 90 + kd * 4) + palm(kL, 90) + arr(add(kR, [-kd * 2, -34]), add(kR, [-kd, -12])) + arr(add(kL, [0, -34]), add(kL, [0, -12])) }; };
    const F0 = front("");
    const side = (() => { const p = pat("right", armF, armF, { x: 110, y: 106, sit: false }); const k = kBy(196, -1, [add(p.J.haL, [2, -5]), add(p.J.haR, [-1, -5])]);
      return p.s + k.body + k.arms + lines(250, 40, ["résistance", "vers le bas"], RED, 8.5); })();
    const top = (() => { const p = fig({ view: "top", o: [160, 96], z: 1.3, R: armF, Lf: armF });
      return p.svg + dash(p.J.shR, add(p.J.shR, [-70, 0]), GREY) + dash(p.J.shL, add(p.J.shL, [70, 0]), GREY) + angle(p.J.shR, 34, 180, 150, "30°") + angle(p.J.shL, 34, 0, 30, "30°") + note(160, 186, "plan de la scapula, pouces vers le haut", BLUE, 8) + note(160, 40, "dos du patient", GREY, 7.5); })();
    const A = F0.s + note(160, 186, "tient la position, pas de douleur", GREEN, 9);
    const fb = front("aie"), B = fb.s + zone(fb.J.shR, "") + zone(fb.J.shL, "") + bolt(fb.J.shR[0] + 2, fb.J.shR[1] + 14, .8) + note(160, 186, "douleur et/ou faiblesse", RED, 9);
    const fc = front("aie", { el: 55, pl: 30, rot: 60, sup: 0 }, 6), Cc = fc.s + note(160, 186, "grosse faiblesse : le bras cède", RED, 9);
    S["msp:fullcan"] = { views: [[svg(side, "Vue de côté"), "Comme l'empty can, mais pouces vers le haut (rotation externe), bras à 90° dans le plan de la scapula ; résistance vers le bas."], [svg(F0.s, "Vue de face"), "Le patient doit résister à la force du kiné."], [svg(top, "Vue de dessus"), "Plan de la scapula."]],
      res: [["A", svg(A, "Vue de face")], ["B", svg(B, "Vue de face")], ["C", svg(Cc, "Vue de face")]],
      q: Q(["A : négatif", "Empty (+) et full (−) : conflit sous-acromial sans atteinte de la coiffe", "Empty (+) et full (+) : atteinte de la coiffe", "C : grosse faiblesse en plus de la douleur : déchirure (taille ?)", "Pouces vers le bas, rotation interne maximale"], [0, 1, 2, 3]),
      tip: "À interpréter avec l'empty can (les deux activent autant le supra-épineux). Cotation : douleur et/ou faiblesse. (Algorithme d'Ann Cools.)", msp: ["fullcan"] };
  }

  // ===========================================================================
  //  HAWKINS — diapos cools-33, kobus-7
  // ===========================================================================
  {
    const a0 = { el: 90, pl: 90, rot: 0, flex: 90 }, a1 = { el: 90, pl: 90, rot: -125, flex: 90 };
    const side = (ap, mood = "", fx) => { const p = pat("right", ap, ap, { x: 100, y: 140, mood }); const k = kBy(206, -1, [p.J.wrR, add(p.J.shR, [10, -12])]);
      return { J: p.J, s: p.s + k.body + k.arms + (fx ? fx(p.J) : "") }; };
    const S0 = side(a0), S1 = side(a1, "", J => rotArrow(J.elR, 26, -40, 40));
    const top = (() => { const p = fig({ view: "top", o: [160, 100], z: 1.3, R: a1, Lf: a1 }); return p.svg + note(160, 186, "scapula fixée par le kiné, rotation interne maximale", BLUE, 8); })();
    const A = side(a1, "", J => note(215, 60, "pas de douleur", GREEN, 9)).s, B = side(a1, "aie", J => painAt(add(J.shR, [8, -2]), "douleur antérieure")).s;
    S["msp:hawkins"] = { views: [[svg(S0.s, "Vue de côté"), "Assis (ou debout), bras à 90° de flexion, coude fléchi à 90°. Le kiné fixe la scapula."], [svg(S1.s, "Vue de côté"), "Il amène passivement le bras en rotation interne maximale. Ne jamais corriger la position avant le test."]],
      res: [["A", svg(A, "Vue de côté")], ["B", svg(B, "Vue de côté")]],
      q: Q(["A : négatif (pas de douleur)", "B : douleur antérieure = conflit sous-acromial", "B : douleur postérieure = conflit gléno-huméral interne", "Bras à 90° d'abduction, rotation externe maximale, poussée antérieure de la tête humérale"], [0, 1]),
      tip: "Le plus SENSIBLE des tests de conflit (Hegedus) : plutôt pour EXCLURE s'il est négatif. Peu spécifique. Se 79 % (Hegedus 2012), 77 % (Kobus) ; Sp 59 % (Hegedus), 26 % (Kobus).", msp: ["hawkins"] };
  }

  // ===========================================================================
  //  NEER 1 et 2 — diapos cools-34, kobus-7
  // ===========================================================================
  {
    const mk = (el, rot, mood, fx, n2) => { const ap = { el, pl: 30, rot, flex: 0 }; const p = pat("right", ap, { el: 0 }, { x: 125, y: 140, mood }); const J = p.J;
      const k = kBy(62, 1, [n2 ? add(J.shR, [-14, -6]) : add(J.shR, [-4, -12]), add(J.elR, [-2, 6])], { lean: 6 });
      return k.body + p.s + k.arms + (n2 ? T(6, 34, "main sur la scapula", 7.5, PINK, "start") : T(6, 34, "main sur le toit de l'épaule", 7.5, PINK, "start")) + (fx ? fx(J) : ""); };
    const e = J => arr(add(J.elR, [24, -2]), add(J.elR, [24, -34]), RED);
    const st = mk(40, -80, "", e), n1 = mk(150, -80, "aie", J => painAt(add(J.shR, [6, -2]), "douleur antérieure", 14, -14)), n2 = mk(150, 80, "aie", J => painAt(add(J.shR, [-10, 4]), "douleur postérieure", -14, 10));
    const ok = mk(150, -80, "", J => note(235, 60, "pas de douleur", GREEN, 9));
    S["msp:neer"] = { views: [[svg(st, "Neer 1 : départ"), "Neer 1 : main sur le toit de l'épaule (maintien), rotation interne et élévation passive."], [svg(n1, "Neer 1 : fin"), "Neer 1 : élévation passive en rotation interne ; on note la douleur et sa localisation."], [svg(n2, "Neer 2 modifié"), "Neer 2 modifié : main sur la scapula (maintien), rotation EXTERNE et élévation passive."]],
      res: [["A", svg(ok, "Négatif")], ["B", svg(n1, "Neer 1")], ["C", svg(n2, "Neer 2 modifié")]],
      q: Q(["A : négatif", "B (Neer 1) : douleur antérieure = conflit sous-acromial", "C (Neer 2 modifié) : douleur postérieure = conflit gléno-huméral interne", "B : douleur postérieure = conflit gléno-huméral interne", "Bras en adduction horizontale passive devant le thorax"], [0, 1, 2]),
      tip: "Ni très sensible ni très spécifique : test de provocation, pas de diagnostic. Se 72 % (Hegedus 2012), 60 % (Kobus) ; Sp 60 % (Hegedus). Cotation : douleur et sa localisation.", msp: ["neer"] };
  }

  // ===========================================================================
  //  ARC DOULOUREUX — diapo cools-21
  // ===========================================================================
  {
    const fr = (el, mood, fx) => { const p = pat("front", { el, pl: 0 }, { el: 0 }, { x: 160, y: 120, sit: false, mood }); return p.s + (fx ? fx(p.J) : ""); };
    const gon = (J) => { const c = J.shR; return dash(c, add(c, [0, 60]), GREY) + dash(c, add(c, [-70, 0]), GREY) + dash(c, add(c, [-60, -34]), GREY); };
    const arcs = J => { const c = J.shR; return angle(c, 38, 90, 150, "") + T(c[0] - 46, c[1] + 34, "60°", 7.5, BLUE) + angle(c, 52, 150, 210, "") + T(c[0] - 60, c[1] - 30, "120°", 7.5, BLUE); };
    const v1 = fr(90, "", J => gon(J) + arr(add(J.wrR, [-4, 20]), add(J.wrR, [-4, -12]), RED, 6) + note(160, 186, "abduction active complète", GREY, 9));
    const v2 = fr(90, "aie", J => painAt(add(J.shR, [-8, 0]), "", -10, -12) + arcs(J) + note(160, 186, "douleur entre 60° et 120°", RED, 9));
    const A = fr(170, "", J => note(160, 186, "abduction complète sans douleur", GREEN, 9));
    const Bq = fr(90, "aie", J => painAt(add(J.shR, [-8, 0]), "", -10, -12) + arcs(J) + note(160, 186, "arc douloureux 60-120°", RED, 9));
    const Cc = fr(165, "aie", J => painAt(add(J.shR, [-8, 0]), "", -10, -12) + note(160, 186, "douleur seulement en fin d'amplitude", RED, 8.5));
    S["msp:arc"] = { views: [[svg(v1, "Abduction active"), "Abduction active complète ; on note l'amplitude où la douleur apparaît."], [svg(v2, "Arc douloureux"), "Douleur entre 60 et 120° d'abduction active."]],
      res: [["A", svg(A, "Négatif")], ["B", svg(Bq, "Positif")], ["C", svg(Cc, "Autre")]],
      q: Q(["A : négatif (absent)", "B : douleur entre 60 et 120° d'abduction active = conflit sous-acromial (patient souvent > 35 ans)", "C : douleur seulement en fin d'amplitude : conflit sous-acromial", "Rotation interne passive à 90° de flexion"], [0, 1]),
      tip: "Cotation : présent / absent, amplitude. Plutôt spécifique : Se 53 %, Sp 76 % (Hegedus 2012). Fait partie du cluster de Michener.", msp: ["arc"] };
  }

  // ===========================================================================
  //  APPREHENSION — diapos cools-47, 48, 46
  // ===========================================================================
  const supView = (arm, o = {}) => { const ox = 215, oy = 128, p = fig({ view: "supR", o: [ox, oy], R: arm, Lf: { el: 0 }, mood: o.mood || "" }); const J = p.J;
    const kb = kine({ x: 170, dir: -1, lean: 6 }); const tbl = `<rect x="60" y="${oy + 14}" width="240" height="9" rx="3" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/><rect x="70" y="${oy + 23}" width="7" height="40" fill="#5a6b7f"/><rect x="283" y="${oy + 23}" width="7" height="40" fill="#5a6b7f"/>`;
    const hands = o.hands ? o.hands(J) : [J.wrR, J.shR];
    return { J, s: kb.body + tbl + p.svg + kArm(kb.shF, hands[1], 1) + kArm(kb.shN, hands[0], 1) + (o.fx ? o.fx(J) : "") }; };
  {
    const arm = { el: 90, pl: 0, rot: 100, flex: 90 };
    const a = supView(arm, { fx: J => rotArrow(J.elR, 20, 100, 200) + note(255, 60, "rotation externe maximale", RED, 8.5) });
    const pa = supView(arm, { mood: "aie", fx: J => painAt(add(J.shR, [0, -8]), "antérieure : conflit SA", 12, -16) + note(255, 60, "ou postérieure : conflit GH", RED, 8) });
    const ap = supView(arm, { mood: "aie", fx: J => note(255, 60, "appréhension : instabilité", RED, 9) });
    S["msp:apprehension"] = { views: [[svg(a.s, "Vue de côté"), "Bras à 90° de flexion/abduction, rotation externe maximale ; bras en dehors de la table."]],
      res: [["A", svg(pa.s, "Douleur")], ["B", svg(ap.s, "Appréhension")]],
      q: Q(["Douleur antérieure : conflit sous-acromial (externe)", "Douleur postérieure : conflit gléno-huméral (interne)", "Appréhension : instabilité", "Douleur antérieure : conflit gléno-huméral (interne)", "Il faut recentrer la tête humérale vers l'arrière"], [0, 1, 2]),
      tip: "Chez Cools : marqueur de symptômes. Chez le sportif, majorer l'abduction ou la flexion pour reproduire les symptômes ; se rapprocher du geste provocateur. Test de provocation : il peut provoquer ou réduire les symptômes.", msp: ["apprehension"] };
    K.mspEp.supView = supView;
  }

  // ===========================================================================
  //  RELOCATION et RELEASE — diapos cools-49, 50, 46
  // ===========================================================================
  {
    const arm = { el: 90, pl: 0, rot: 100, flex: 90 };
    const base = (mood, fx) => K.mspEp.supView(arm, { mood, fx });
    const hd = J => add(J.shR, [-3, 0]);
    const v1 = base("aie", J => painAt(add(J.shR, [0, -8]), "douleur (position d'appréhension)", 12, -16));
    const v2 = base("", J => push(add(hd(J), [0, 4]), 270, RED, 1) .replace(/./,"") && arr(add(hd(J), [0, -22]), add(hd(J), [0, -2])) + note(250, 60, "recentre la tête : postérieur et latéral", RED, 8) + note(250, 72, "(au-delà de 90° : + supérieur)", RED, 7.5));
    const v3 = base("aie", J => dash(add(hd(J), [0, -22]), add(hd(J), [0, -4])) + note(250, 60, "on relâche la tête humérale", RED, 8.5) + painAt(add(J.shR, [0, -8]), "douleur qui réapparaît", 12, -16));
    const A = base("", J => note(250, 60, "douleur disparue", GREEN, 9) + arr(add(hd(J), [0, -22]), add(hd(J), [0, -2])));
    const B = base("aie", J => note(250, 60, "douleur persiste", RED, 9) + arr(add(hd(J), [0, -22]), add(hd(J), [0, -2])) + painAt(add(J.shR, [0, -8]), "", 12, -16));
    S["msp:relocation"] = { views: [[svg(v1.s, "Position d'apprehension"), "Position de l'apprehension test : bras à 90°, rotation externe maximale."], [svg(v2.s, "Recentrage"), "Le kiné recentre la tête humérale en postérieur et latéral (au-delà de 90° : postérieur, latéral et supérieur)."]],
      res: [["A", svg(A.s, "Douleur disparue")], ["B", svg(B.s, "Douleur persistante")]],
      q: Q(["A : douleur disparue = (+) : conflit secondaire (fonctionnel), translation antérieure excessive", "B : douleur persistante = (−) : conflit primaire (structurel), indépendant de la position de la tête humérale", "A : douleur disparue = conflit primaire", "B : douleur persistante = conflit secondaire (fonctionnel)"], [0, 1]),
      tip: "Marqueur de symptômes (Cools) : conflit primaire (structurel) ou secondaire (fonctionnel). Se 52 % pour les SLAP (meilleure sensibilité, Hegedus 2012). Ne pas relâcher brusquement la tête humérale.", msp: ["relocation"] };
    S["msp:release"] = { views: [[svg(v2.s, "Relocation (douleur disparue)"), "À n'utiliser que si le relocation est positif : la tête humérale est recentrée."], [svg(v3.s, "Release"), "On relâche la tête humérale : la douleur réapparaît-elle ?"]],
      res: [["A", svg(v3.s, "Douleur réapparaît")], ["B", svg(A.s, "Douleur absente")]],
      q: Q(["A : la douleur réapparaît = (+) : conflit fonctionnel", "B : la douleur ne réapparaît pas = pas de confirmation du conflit fonctionnel", "On pousse la tête humérale vers l'arrière", "On résiste à la rotation externe"], [0, 1]),
      tip: "À n'utiliser que si le relocation est positif (suspicion de protection musculaire de l'instabilité). Suite du relocation : confirme un conflit secondaire (fonctionnel).", msp: ["release"] };
  }

  // ===========================================================================
  //  LOAD AND SHIFT — diapo cools-73
  // ===========================================================================
  {
    const ap = { el: 35, pl: 90, rot: 0, flex: 70 };
    const pv = (fx) => { const p = pat("right", ap, ap, { x: 125, y: 140 }); const J = p.J; const kb = kBy(62, 1, [add(J.shR, [-6, -8]), add(J.shR, [-8, -2])], { lean: 8 });
      const cu = `<rect x="${J.elR[0] - 8}" y="${J.elR[1] + 2}" width="40" height="11" rx="5.5" fill="#f7c873" stroke="#c99a3e"/>`;
      return kb.body + p.s + cu + kb.arms + (fx ? fx(J) : ""); };
    const v1 = pv(J => note(250, 60, "coussin sous le coude", GREY, 8.5) + mark(J.shR[0], J.shR[1], "tête humérale", -10, -26)), v2 = pv(J => arr(add(J.shR, [-2, 20]), add(J.shR, [26, 20])) + note(250, 60, "mobilisation vers l'avant", RED, 8.5) + note(250, 72, "puis en dedans (plan de la glène)", RED, 8));
    const top = (() => { const p = fig({ view: "top", o: [160, 100], z: 1.3, R: ap, Lf: ap }); return p.svg + arr(add(p.J.shR, [10, 0]), add(p.J.shR, [-10, 32])) + angle(p.J.shR, 34, 180, 150, "30°") + dash(p.J.shR, add(p.J.shR, [-60, 0]), GREY) + note(160, 186, "plan glénoïdien : 30° par rapport au plan sagittal", BLUE, 8); })();
    const rr = (txt, c, x, mood) => svg(pv(J => note(250, 60, txt, c, 8.5)), "Fin de mouvement");
    S["msp:loadshift"] = { views: [[svg(v1, "Position"), "Patient assis, coussin sous le coude ; le kiné, derrière, empaume le moignon de l'épaule, centre la tête humérale (légère compression médiale et postérieure)."], [svg(v2, "Mobilisation"), "Puis il la mobilise passivement vers l'avant et en dedans, dans le plan de la glène (30° par rapport au plan sagittal)."], [svg(top, "Vue de dessus"), "Plan glénoïdien."]],
      q: Q(["Souple avec retour élastique = normal", "Trop lâche avec sensation de ressaut = instable", "Dure sans retour élastique = fixée en dysfonction ?", "Grade 3 : tête au-delà du bord antérieur de la glène, réductible instantanément", "Grade 1 : tête au bord antérieur de la glène"], [0, 1, 2, 4]),
      tip: "Se juge au ressenti. Grade 1 : tête au bord antérieur de la glène ; 2 : au-delà, réductible instantanément ; 3 : au-delà, non réductible (luxation). On peut sentir des craquements articulaires ou un ressaut. Test de laxité : comparer les deux côtés.", msp: ["loadshift"] };
  }

  // ===========================================================================
  //  SULCUS — diapos cools-75, 76, 77
  // ===========================================================================
  {
    const ap = { el: 5, pl: 0, rot: 0, flex: 0 };
    const mk = (down, fx) => { const p = pat("right", { el: 8, pl: 90, rot: 0, flex: 20 }, { el: 8, pl: 90, rot: 0, flex: 20 }, { x: 125, y: 140 }); const J = p.J; const kb = kBy(62, 1, [add(J.shR, [-6, -6]), add(J.elR, [0, 4])], { lean: 8 });
      return kb.body + p.s + kb.arms + (fx ? fx(J) : ""); };
    const A = mk(0, J => note(250, 60, "fossette normale", GREEN, 9)), B = mk(1, J => arr(add(J.elR, [18, 4]), add(J.elR, [18, 34])) + zone(add(J.shR, [-6, -4]), "fossette marquée", -12, -14, RED) + note(250, 60, "sillon sous-acromial", RED, 9));
    const v1 = mk(0, J => mark(J.shR[0] - 4, J.shR[1] - 3, "pouce sous l'acromion", 6, -26)), v2 = mk(1, J => arr(add(J.elR, [18, 4]), add(J.elR, [18, 34])) + note(250, 60, "traction du coude vers le bas", RED, 8.5));
    S["msp:sulcus"] = { views: [[svg(v1, "Position"), "Assis, bras relâché, coussin sous l'avant-bras ; le kiné, derrière, pouce dans l'espace sous-acromial postérieur."], [svg(v2, "Traction"), "Il tracte le coude vers le bas. Variante en décubitus dorsal."]],
      res: [["A", svg(A, "Normal")], ["B", svg(B, "Positif")]],
      q: Q(["A : fossette comparable au côté sain : normal", "B : fossette plus marquée que du côté sain : laxité inférieure, souvent instabilité multidirectionnelle", "Déclic ou craquement : lésion du bourrelet ?", "B : instabilité antérieure isolée", "Rotation externe maximale à 90° d'abduction"], [0, 1, 2]),
      tip: "Cotation : fossette sous-acromiale en mm, comparée à l'autre côté. Test de laxité inférieure et multidirectionnelle.", msp: ["sulcus"] };
  }

  // ===========================================================================
  //  JERK + FULCRUM POSTÉRIEUR — diapos cools-78, 79
  // ===========================================================================
  {
    const arm = { el: 90, pl: 90, rot: -40, flex: 90 };
    const mk = (fx, a = arm) => K.mspEp.supView(a, { hands: J => [add(J.elR, [0, 2]), add(J.shR, [-8, -6])], fx }).s;
    const v1 = mk(J => arr(add(J.elR, [0, -26]), add(J.elR, [0, -6]), RED) + note(232, 56, "poussée dans l'axe de l'humérus", RED, 8.5)), v2 = mk(J => arr(add(J.elR, [0, -26]), add(J.elR, [0, -6]), RED) + note(232, 56, "poussée de la tête vers l'arrière", RED, 8.5) + mark(J.shR[0] + 14, J.shR[1] + 22, "coussin sous l'omoplate", 20, 30), { el: 90, pl: 90, rot: 0, flex: 90 });
    const v3 = mk(J => rotArrow(J.shR, 30, 120, 60) + note(232, 56, "puis abduction + RE douces : ressaut ?", RED, 8) + painAt(add(J.shR, [-4, -4]), "", 12, -16));
    S["msp:jerk"] = { views: [[svg(v1, "Jerk"), "Jerk : bras en adduction, rotation interne et 70-90° de flexion, la main médiale fixe la scapula, poussée dans l'axe de la diaphyse humérale."], [svg(v3, "Jerk : suite"), "Puis abduction et rotation externe douces."], [svg(v2, "Fulcrum postérieur"), "Fulcrum postérieur : couché, petit coussin sous l'omoplate, coude au zénith, poussée de la tête humérale vers l'arrière."]],
      q: Q(["Douleur et/ou ressaut (« jerk ») = instabilité postérieure", "Instabilité postérieure rare : 2 à 5 % des épaules instables", "Douleur antérieure en rotation externe = instabilité postérieure", "Test de laxité postérieure"], [0, 1, 3]),
      tip: "Cotation : douleur, ressaut (« jerk »). Test de laxité : instabilité postérieure rare (2 à 5 % des épaules instables).", msp: ["jerk"] };
  }

  // ===========================================================================
  //  SAT et SRT — diapos cools-67, 68, 65
  // ===========================================================================
  {
    const mk = (a, mood, hand, fx) => { const p = pat("right", a, a, { x: 125, y: 140, mood }); const J = p.J; const kb = kBy(62, 1, [hand(J), add(J.shR, [-16, 8])], { lean: 8 }); return kb.body + p.s + kb.arms + (fx ? fx(J) : ""); };
    const up = { el: 130, pl: 30, rot: 0, flex: 0 }, hd = J => add(J.shR, [-14, -2]);
    const sans = mk(up, "aie", hd, J => painAt(add(J.shR, [6, -4]), "douleur", 12, -14) + note(236, 56, "sans assistance", RED, 9)), avec = mk(up, "", hd, J => arr(add(J.shR, [-34, 12]), add(J.shR, [-18, -8])) + note(236, 56, "avec assistance : douleur diminuée", GREEN, 8.5));
    S["msp:sat"] = { views: [[svg(avec, "Vue de côté"), "Pendant l'élévation active du bras, le kiné assiste la scapula en rotation vers le haut et en tilt postérieur."]], res: [["A", svg(sans, "Sans assistance")], ["B", svg(avec, "Avec assistance")]],
      q: Q(["B : la douleur diminue avec l'assistance : (+), la scapula est impliquée dans les symptômes", "B : la douleur ne change pas : la scapula n'est pas en cause", "A : la douleur sans assistance est le seul critère de positivité", "Test de modification des symptômes"], [0, 1, 3]),
      tip: "Cotation : douleur avec et sans assistance. (+) si la douleur diminue : la scapula est impliquée dans les symptômes. Test de modification des symptômes.", msp: ["sat"] };
    const ex = { el: 90, pl: 30, rot: -90, flex: 0 };
    const hs = J => add(J.shR, [-12, 4]);
    const s0 = mk(ex, "aie", hs, J => painAt(add(J.shR, [6, -4]), "douleur / faiblesse", 12, -14) + note(236, 56, "test sans stabilisation", RED, 9)), s1 = mk(ex, "", hs, J => arr(add(J.shR, [-34, 6]), add(J.shR, [-18, 6])) + note(236, 56, "scapula stabilisée en rétraction", GREEN, 8.5));
    S["msp:srt"] = { views: [[svg(s1, "Vue de côté"), "Le kiné stabilise la scapula en rétraction pendant un test (force ou douleur) de l'épaule."]], res: [["A", svg(s0, "Sans stabilisation")], ["B", svg(s1, "Avec stabilisation")]],
      q: Q(["B : la douleur diminue (ou la force augmente) avec la stabilisation : (+), implication de la scapula", "B : aucun changement : la scapula n'est pas impliquée", "On cherche une lésion du labrum", "Test de modification des symptômes"], [0, 1, 3]),
      tip: "Cotation : douleur / force avec et sans stabilisation. (+) si la douleur diminue (ou la force augmente) : implication de la scapula.", msp: ["srt"] };
  }

  // ===========================================================================
  //  SPEED — cools-82 ; O'BRIEN — cools-84
  // ===========================================================================
  {
    const mk = (a, mood, fx) => { const p = pat("right", a, a, { x: 100, y: 140, mood }); const J = p.J; const kb = kBy(205, -1, [add(J.haR, [-2, -6]), add(J.haL, [2, -6])], { lean: 8 }); return p.s + kb.body + kb.arms + (fx ? fx(J) : ""); };
    const sp = { el: 90, pl: 90, rot: 0, sup: 90, flex: 0 };
    const dn = J => arr(add(J.haR, [0, -40]), add(J.haR, [0, -14])), pos = mk(sp, "aie", J => dn(J) + painAt(add(J.shR, [8, 0]), "douleur antérieure (biceps)", 12, -14)), neg = mk(sp, "", J => dn(J) + note(236, 56, "pas de douleur", GREEN, 9));
    S["msp:speed"] = { views: [[svg(mk(sp, "", J => dn(J) + note(236, 56, "résistance vers le bas", RED, 8.5)), "Vue de côté"), "Élévation antérieure résistée, coude tendu, avant-bras en supination ; isométrique."]], res: [["A", svg(neg, "Négatif")], ["B", svg(pos, "Positif")]],
      q: Q(["A : négatif : ne pas poursuivre les autres tests biceps/SLAP", "B : douleur antérieure au biceps : (+)", "B : douleur au deltoïde : coiffe", "Résistance à la supination coude au corps"], [0, 1, 2]),
      tip: "Test de provocation. (+) si douleur antérieure au biceps. Si négatif, ne pas poursuivre les autres tests biceps/SLAP. Douleur au deltoïde : coiffe.", msp: ["speed"] };
    const A = { el: 90, pl: 100, rot: -90, sup: -90, flex: 0 }, B = { el: 90, pl: 100, rot: 20, sup: 90, flex: 0 };
    const ob = (a, mood, txt, c, pain) => mk(a, mood, J => dn(J) + note(236, 56, txt, c, 8.5) + (pain ? painAt(add(J.shR, [8, 0]), "", 12, -14) : ""));
    const top = (() => { const p = fig({ view: "top", o: [160, 100], z: 1.3, R: A, Lf: A }); return p.svg + dash(p.J.shR, add(p.J.shR, [0, 60]), GREY) + dash(p.J.shL, add(p.J.shL, [0, 60]), GREY) + note(160, 186, "bras en légère adduction (10-15°)", BLUE, 8.5); })();
    S["msp:obrien"] = { views: [[svg(ob(A, "", "A : pouce vers le bas", RED, false), "Position A"), "Bras à 90° de flexion, 10-15° d'adduction, coude tendu : position A pouce vers le bas, résistance vers le bas."], [svg(ob(B, "", "B : paume vers le haut", RED, false), "Position B"), "Position B : paume vers le haut, même résistance."], [svg(top, "Vue de dessus"), "Adduction de 10-15°."]],
      res: [["A", svg(ob(A, "aie", "A : douleur", RED, true), "Position A")], ["B", svg(ob(B, "", "B : douleur diminuée ou disparue", GREEN, false), "Position B")], ["C", svg(ob(B, "aie", "B : douleur aussi", RED, true), "Position B")]],
      q: Q(["Douleur en A qui diminue ou disparaît en B : (+) lésion SLAP", "Douleur en A et en B : penser à l'acromio-claviculaire", "Douleur en B seulement : (+) lésion SLAP", "Pas de douleur en A : (+)"], [0, 1]),
      tip: "Cours : « seul test diagnostique » du SLAP. Prudence : nombreux tests SLAP aux performances non confirmées (Hegedus).", msp: ["obrien"] };
  }

  // ===========================================================================
  //  BICEPS LOAD II — cools-85, kobus-9
  // ===========================================================================
  {
    const arm = { el: 120, pl: 0, rot: 100, flex: 90, sup: 90 };
    const mk = (mood, fx) => K.mspEp.supView(arm, { mood, fx }).s;
    const v = mk("", J => arr(add(J.wrR, [-6, 22]), add(J.wrR, [-6, 4]), RED) + arr(add(J.wrR, [16, 4]), add(J.wrR, [16, 22]), BLUE) + note(232, 56, "il cherche à ouvrir le coude", RED, 8.5) + note(232, 68, "le patient fléchit contre résistance", BLUE, 8));
    const p = mk("aie", J => painAt(add(J.shR, [0, -8]), "douleur profonde", 12, -16) + note(232, 56, "(+) douleur profonde", RED, 9));
    S["msp:bicepsload"] = { views: [[svg(v, "Vue de côté"), "Couché, bras à 120° d'abduction, coude fléchi à 90°, avant-bras en supination, rotation externe maximale ; le patient fléchit le coude contre résistance (le kiné cherche à l'ouvrir)."]], res: [["A", svg(p, "Positif")]],
      q: Q(["(+) : douleur profonde dans l'épaule", "(+) : appréhension non modifiée par la contraction, douleur aggravée", "(+) : la douleur disparaît à la contraction du biceps", "Bras à 120° d'abduction, coude fléchi à 90°"], [0, 1]),
      tip: "Rechercher une lésion SLAP / souffrance du long biceps. Annoncé avec d'excellentes statistiques, non confirmées ensuite (Hegedus) ; Kobus : utile comme marqueur.", msp: ["bicepsload"] };
  }

  // ===========================================================================
  //  YERGASON — kobus-8 ; PATTE — kobus-5
  // ===========================================================================
  const front1 = (a, mood, hand, fx, x = 100) => { const p = pat("right", a, a, { x, y: 140, mood }); const J = p.J; const kb = kBy(x + 105, -1, hand(J), { lean: 8 }); return p.s + kb.body + kb.arms + (fx ? fx(J) : ""); };
  {
    const a = { el: 0, pl: 90, rot: 0, sup: -90, flex: 90 };
    const mk = (mood, fx) => front1(a, mood, J => [add(J.wrR, [2, -2]), add(J.elR, [4, 4])], fx);
    const v = mk("", J => rotArrow(add(J.haR, [-6, 0]), 16, 210, 320) + note(236, 56, "résiste à la supination", RED, 8.5)), pos = mk("aie", J => painAt(add(J.shR, [8, 0]), "gouttière bicipitale", 12, -16));
    S["msp:yergason"] = { views: [[svg(v, "Vue de côté"), "Coude fléchi à 90°, avant-bras en pronation ; le kiné résiste à la supination."]], res: [["A", svg(mk("", J => note(236, 56, "pas de douleur", GREEN, 9)), "Négatif")], ["B", svg(pos, "Positif")]],
      q: Q(["A : négatif", "B : douleur locale en regard de la gouttière bicipitale : tendinopathie du long biceps", "B : douleur postérieure = conflit interne", "Résistance à la rotation externe, coude au corps"], [0, 1]),
      tip: "Plutôt pour INCLURE (très spécifique, peu sensible) : Se 12 %, Sp 96 % (Kobus) ; meilleure spécificité pour les SLAP : 95 % (Hegedus 2012).", msp: ["yergason"] };
  }
  {
    const a = { el: 90, pl: 30, rot: 0, flex: 90 };
    const mk = (mood, fx) => front1(a, mood, J => [add(J.wrR, [2, 4]), add(J.shR, [6, -10])], fx);
    S["msp:patte"] = { views: [[svg(mk("", J => arr(add(J.wrR, [26, -6]), add(J.wrR, [6, -6])) + note(236, 56, "résistance à la rotation externe", RED, 8.5) + mark(J.shR[0] + 8, J.shR[1] - 8, "scapula stabilisée", 20, -14)), "Vue de côté"), "Assis, bras à 90° dans le plan de la scapula, coude fléchi à 90° ; le kiné stabilise la scapula et résiste à la rotation externe."]],
      res: [["A", svg(mk("", J => note(236, 56, "tient, pas de douleur", GREEN, 9)), "Négatif")], ["B", svg(mk("aie", J => painAt(add(J.shR, [-8, 4]), "douleur postérieure", -12, 14) + note(236, 56, "douleur et/ou faiblesse", RED, 9)), "Positif")]],
      q: Q(["A : négatif", "B : douleur et/ou diminution de force du côté lésé : pathologie de l'infra-épineux et du petit rond", "B : atteinte du subscapulaire", "Test résisté en rotation interne"], [0, 1]),
      tip: "Se 100 %, Sp 93 % (Kobus ; RV+ 14,29) : « licorne » (une seule étude) : utile, en gardant son sens clinique.", msp: ["patte"] };
  }

  // ===========================================================================
  //  BELLY PRESS, LIFT-OFF — kobus-6
  // ===========================================================================
  {
    const fr = (a, mood, fx) => { const p = pat("front", a, { el: 0 }, { x: 160, y: 120, sit: false, mood }); return p.s + (fx ? fx(p.J) : ""); };
    const a = { el: 20, pl: 90, rot: -90, flex: 90 }, b = { el: 0, pl: 90, rot: -90, flex: 90 };
    const ok = fr(a, "", J => arr(add(J.haR, [-26, 0]), add(J.haR, [-8, 0])) + note(160, 180, "poignet droit, coude décollé", GREEN, 8.5)), ko = fr(b, "aie", J => bolt(J.haR[0] - 10, J.haR[1] - 18, .8) + note(160, 180, "poignet fléchi, coude vers le tronc", RED, 8.5));
    S["msp:belly"] = { views: [[svg(ok, "Vue de face"), "Debout, main sur le ventre, poignet en rectitude, coude fléchi à 90° et décollé du tronc ; presser la main sur le ventre."]], res: [["A", svg(ok, "Négatif")], ["B", svg(ko, "Positif")]],
      q: Q(["A : négatif (garde le poignet et le coude)", "B : flexion du poignet, coude qui recule vers le tronc : pathologie du subscapulaire", "B : atteinte de l'infra-épineux", "Alternative au lift-off si la rotation interne manque"], [0, 1, 3]),
      tip: "Se 17 %, Sp 92 % (Kobus) : valeur insuffisante pour inclure ou exclure. Alternative au lift-off si la rotation interne manque. Cotation : douleur, compensations.", msp: ["belly"] };
    const lb = { el: -25, pl: 90, rot: -90, flex: 90 };
    const bk = (mood, fx) => { const p = pat("back", lb, { el: 0 }, { x: 160, y: 120, sit: false, mood }); return p.s + (fx ? fx(p.J) : ""); };
    const sd = (mood, d, fx) => { const p = pat("right", { el: -25 - d, pl: 90, rot: -90, flex: 90 }, { el: 0 }, { x: 110, y: 140, mood }); const k = kBy(205, -1, [add(p.J.haR, [14, 0]), add(p.J.shR, [12, -8])]); return p.s + k.body + k.arms + (fx ? fx(p.J) : ""); };
    S["msp:liftoff"] = { views: [[svg(sd("", 0, J => note(236, 56, "décoller la main du dos", RED, 8.5)), "Vue de côté"), "Assis, main derrière le dos, coude fléchi à 90° ; décoller la main du dos (± contre la résistance du kiné)."], [svg(bk("", J => note(160, 180, "main dans le dos", GREY, 9)), "Vue de dos"), "Main derrière le dos."]],
      res: [["A", svg(sd("", 14, J => note(236, 56, "décolle la main", GREEN, 9)), "Négatif")], ["B", svg(sd("aie", 0, J => note(236, 56, "ne décolle pas la main", RED, 9)), "Positif")]],
      q: Q(["A : décolle la main : négatif", "B : impossibilité de décoller la main sans résistance : rupture partielle ou totale du subscapulaire", "B : atteinte de l'infra-épineux", "Douleur et/ou diminution de force : positif"], [0, 1, 3]),
      tip: "Se 28 %, Sp 89 % (Kobus) : valeur insuffisante pour inclure ou exclure.", msp: ["liftoff"] };
  }

  // ===========================================================================
  //  JOBE LATÉRAL — kobus-5 ; CROSS-ARM — kobus-8
  // ===========================================================================
  {
    const a = { el: 90, pl: 0, rot: -90, flex: 90 };
    const fr = (mood, ap, fx) => { const p = pat("front", ap, ap, { x: 160, y: 120, sit: false, mood }); const kR = add(p.J.elR, [0, -8]), kL = add(p.J.elL, [0, -8]);
      return p.s + palm(kR, 90) + palm(kL, 90) + arr(add(kR, [0, -34]), add(kR, [0, -12])) + arr(add(kL, [0, -34]), add(kL, [0, -12])) + (fx ? fx(p.J) : ""); };
    S["msp:jobelat"] = { views: [[svg(fr("", a), "Vue de face"), "Bras à 90° d'abduction dans le plan frontal, rotation médiale maximale, coudes fléchis ; résistance vers le bas sur les coudes."]],
      res: [["A", svg(fr("", a, J => note(160, 182, "tient, pas de douleur", GREEN, 9)), "Négatif")], ["B", svg(fr("aie", a, J => zone(J.shR, "") + bolt(J.shR[0], J.shR[1] + 14, .8) + note(160, 182, "douleur, faiblesse ou impossibilité", RED, 8.5)), "Positif")]],
      q: Q(["A : négatif", "B : douleur, faiblesse ou impossibilité : tendinopathie / rupture de la coiffe", "B : douleur postérieure = conflit interne", "Pouces vers le haut, plan de la scapula"], [0, 1]),
      tip: "Se 81 %, Sp 89 % (Kobus ; RV+ 7,36) : plutôt pour INCLURE ; « raison d'être optimiste » selon Hegedus (une seule étude).", msp: ["jobelat"] };
    const a0 = { el: 90, pl: 90, rot: 0, flex: 0 }, a1 = { el: 90, pl: 160, rot: 0, flex: 0 };
    const tp = (ap, fx) => { const p = fig({ view: "top", o: [160, 70], z: 1.3, R: ap, Lf: { el: 0 } }); return p.svg + (fx ? fx(p.J) : ""); };
    const sd = (ap, fx) => { const p = pat("right", ap, ap, { x: 110, y: 140 }); const k = kBy(60, 1, [add(p.J.shR, [-8, -4]), add(p.J.elR, [-4, 8])], { lean: 6 }); return k.body + p.s + k.arms + (fx ? fx(p.J) : ""); };
    S["msp:crossarm"] = { views: [[svg(sd(a0, J => note(236, 56, "élévation antérieure passive à 90°", GREY, 8.5)), "Vue de côté"), "Assis ; le kiné fixe la scapula (prise entre clavicule et épine), élévation antérieure passive à 90°."], [svg(tp(a1, J => dash(J.shR, add(J.shR, [70, 0]), GREY) + note(160, 186, "puis adduction horizontale passive", RED, 8.5)), "Vue de dessus"), "Puis adduction horizontale ; on mesure l'angle humérus / ligne des épaules."]],
      q: Q(["Douleur à l'épaule ou déficit de mobilité par rapport au côté opposé : positif", "Test de l'acromio-claviculaire (mobilité)", "Douleur postérieure : conflit interne", "Valeur insuffisante pour inclure ou exclure (Kobus)"], [0, 1, 3]),
      tip: "Sp 82 % (Kobus) : valeur insuffisante pour inclure ou exclure. Cotation : douleur, angle humérus / ligne des épaules.", msp: ["crossarm"] };
  }

  // ===========================================================================
  //  GIRD — cools-89, 90
  // ===========================================================================
  {
    const arm = { el: 90, pl: 0, rot: -70, flex: 90 };
    const v = K.mspEp.supView(arm, { fx: J => dash(J.shR, add(J.shR, [0, 40]), GREY) + note(236, 56, "goniomètre : RI à 90° d'abduction", BLUE, 8.5) + angle(J.elR, 18, 90, 160, "RI") });
    const v2 = K.mspEp.supView({ el: 90, pl: 0, rot: 70, flex: 90 }, { fx: J => note(236, 56, "RE : arc total = RI + RE", BLUE, 8.5) + angle(J.elR, 18, 90, 20, "RE") });
    S["msp:gird"] = { views: [[svg(v.s, "Rotation interne"), "Rotation interne en décubitus dorsal, abduction 90° (goniomètre)."], [svg(v2.s, "Rotation externe"), "Arc total (RI + RE) comparé à l'autre côté ; adduction horizontale en décubitus latéral."]],
      q: Q(["Déficit de RI (et d'arc total) par rapport au côté sain : GIRD", "Comparer à l'autre côté, avec le même kiné avant et après", "Interpréter aussi la sensation de fin de course", "Le déficit est mesuré en rotation externe seulement"], [0, 1, 2]),
      tip: "Goniométrie très fiable si même kiné avant et après (Riddle 1987) ; peu fiable en population pathologique à long terme (Borstad 2007). Interpréter aussi la sensation de fin de course.", msp: ["gird"] };
  }

  // ===========================================================================
  //  CLAIRON — HOOK — SQUEEZE BICEPS
  // ===========================================================================
  {
    const fr = (a, mood, fx) => { const p = pat("front", a, { el: 0 }, { x: 160, y: 120, sit: false, mood }); return p.s + (fx ? fx(p.J) : ""); };
    const n = { el: 40, pl: 90, rot: 0, flex: 130 }, c = { el: 100, pl: 0, rot: 40, flex: 130 };
    const A = fr(n, "", J => note(160, 182, "la main va à la bouche, coude bas", GREEN, 8.5)), B = fr(c, "aie", J => arr(add(J.elR, [-20, 8]), add(J.elR, [-20, -14])) + note(160, 182, "le coude monte plus haut que la main", RED, 8.5));
    S["msp:clairon"] = { views: [[svg(A, "Vue de face"), "Le patient porte la main à la bouche : on observe s'il doit lever le coude (abduction) faute de rotation externe."]], res: [["A", svg(A, "Négatif")], ["B", svg(B, "Positif")]],
      q: Q(["A : absent : pas de déficit de RE", "B : le coude monte plus haut que la main (« sonner du clairon ») : déficit de RE", "B : rupture de l'infra-épineux / petit rond", "B : rupture du subscapulaire"], [0, 1, 2]),
      tip: "Cotation : présent / absent. CR 20/03/2025 : « signe du clairon + = rupture ».", msp: ["clairon"] };
    const a = { el: 0, pl: 90, rot: 0, sup: 90, flex: 90 };
    const sd = (mood, hand, fx) => front1(a, mood, hand, fx);
    const hk = (mood, fx) => sd(mood, J => [add(J.elR, [10, -4]), add(J.wrR, [6, 2])], fx);
    S["msp:hook"] = { views: [[svg(hk("", J => mark(J.elR[0] + 8, J.elR[1] - 4, "pli du coude", 16, -22) + note(236, 56, "index crochète le tendon (bord latéral)", RED, 8)), "Vue de côté"), "Coude fléchi à 90°, supination, contraction du biceps : le kiné essaie de crocheter le tendon distal avec l'index, par le bord latéral, au-dessus du pli du coude."]],
      res: [["A", svg(hk("", J => note(236, 56, "crochetage possible", GREEN, 9)), "Négatif")], ["B", svg(hk("aie", J => note(236, 56, "crochetage impossible", RED, 9)), "Positif")]],
      q: Q(["A : crochetage possible : tendon en place", "B : impossible de crocheter : tendon désinséré", "Douleur : rupture partielle possible", "Crochetage impossible : tendinopathie du long biceps"], [0, 1, 2]),
      tip: "Fiche : très bonne spécificité, bonne sensibilité. Cotation : crochetage possible / impossible, douleur.", msp: ["hook"] };
    const sq = { el: 0, pl: 90, rot: 0, sup: -90, flex: 70 };
    const mk = (sp, fx) => front1(sq, "", J => [mid(J.shR, J.elR, .5), add(J.shR, [4, -6])], fx);
    S["msp:squeezeBic"] = { views: [[svg(mk(0, J => note(236, 56, "serre le corps musculaire du biceps", RED, 8.5)), "Vue de côté"), "Assis, avant-bras sur la cuisse (60-80° de flexion), en pronation ; le kiné serre fermement le corps musculaire du biceps."]],
      res: [["A", svg(mk(1, J => rotArrow(add(J.haR, [0, 0]), 16, 200, 320) + note(236, 56, "supination présente", GREEN, 9)), "Négatif")], ["B", svg(mk(0, J => note(236, 56, "pas de supination au serrage", RED, 9)), "Positif")]],
      q: Q(["A : supination présente lors du serrage : tendon continu", "B : absence de supination lors du serrage : rupture du biceps distal", "B : tendinopathie du long biceps", "Test équivalent du Thompson"], [0, 1, 3]),
      tip: "Se 96 %, Sp 100 % (selon la fiche : chiffres à vérifier dans une source primaire). Très bon pour INCLURE et EXCLURE selon la fiche.", msp: ["squeezeBic"] };
  }

  // ===========================================================================
  //  CORRECTIFS d'après les vidéos Physiotutors (~/w/vframes) : seuls les dessins changent, les textes restent ceux des fiches MSP
  // ===========================================================================
  {
    K.mspEp.armOver = J => armSvg(J.shL, J.elL, J.wrL, [0, 0], 1, true);
    const setV = (id, i, s) => { S[id].views[i][0] = s; }, setR = (id, i, s) => { S[id].res[i][1] = s; };
    // ---- HAWKINS : assis, kiné de face-côté, une main sous le coude, l'autre au poignet ----
    {
      const a0 = { el: 90, pl: 90, rot: -75, flex: 90 }, a1 = { el: 90, pl: 90, rot: -125, flex: 90 };
      const fr = (ap, mood, fx) => { const p = pat("front", ap, { el: 0 }, { x: 180, y: 140, mood }); const J = p.J; const k = kine({ x: 112, dir: 1, lean: 16 });
        const hE = add(J.elR, [-2, 7]), hW = add(J.wrR, [-1, -7]);
        return k.body + p.s + kArm(k.shF, hW, 1) + kArm(k.shN, hE, 1) + (fx ? fx(J) : ""); };
      S["msp:hawkins"].views = [[svg(fr(a0, "", J => T(310, 30, "une main sous le coude, l'autre au poignet", 7.5, PINK, "end")), "Vue de face"), S["msp:hawkins"].views[0][1]], [svg(fr(a1, "", J => rotArrow(J.elR, 26, 20, 100)), "Vue de face"), S["msp:hawkins"].views[1][1]]];
      S["msp:hawkins"].res = [["A", svg(fr(a1, "", J => note(260, 60, "pas de douleur", GREEN, 9)), "Vue de face")], ["B", svg(fr(a1, "aie", J => painAt(add(J.shR, [-2, 2]), "douleur antérieure", -14, -14)), "Vue de face")]];
    }
    // ---- NEER : patient DEBOUT, kiné derrière, une main sur l'épaule / la scapula, l'autre lève le bras ----
    {
      const mk = (el, rot, mood, fx, n2) => { const ap = { el, pl: 30, rot, flex: 0 }; const p = pat("right", ap, { el: 0 }, { x: 125, y: 106, sit: false, mood }); const J = p.J;
        const k = kBy(70, 1, [n2 ? add(J.shR, [-8, 4]) : add(J.shR, [-2, -9]), add(mid(J.elR, J.wrR, .3), [-3, 6])], { lean: 6 });
        return k.body + p.s + k.arms + (n2 ? T(6, 34, "main sur la scapula", 7.5, PINK, "start") : T(6, 34, "main sur le toit de l'épaule", 7.5, PINK, "start")) + (fx ? fx(J) : ""); };
      const e = J => arr(add(J.elR, [24, -2]), add(J.elR, [24, -34]), RED);
      const st = mk(40, -80, "", e), n1 = mk(150, -80, "aie", J => painAt(add(J.shR, [6, -2]), "douleur antérieure", 14, -14)), n2 = mk(150, 80, "aie", J => painAt(add(J.shR, [-10, 4]), "douleur postérieure", -14, 10));
      const ok = mk(150, -80, "", J => note(235, 60, "pas de douleur", GREEN, 9));
      const V = S["msp:neer"].views;
      S["msp:neer"].views = [[svg(st, "Neer 1 : départ"), V[0][1]], [svg(n1, "Neer 1 : fin"), V[1][1]], [svg(n2, "Neer 2 modifié"), V[2][1]]];
      S["msp:neer"].res = [["A", svg(ok, "Négatif")], ["B", svg(n1, "Neer 1")], ["C", svg(n2, "Neer 2 modifié")]];
    }
    // ---- APPREHENSION / RELOCATION : patient en DD, bras testé = bras du côté du kiné (hors de la table), kiné debout derrière la table ----
    {
      const arm = { el: 90, pl: 0, rot: 100, flex: 90 };
      const supB = (mood, fx, hands) => { const ox = 215, oy = 128, p = fig({ view: "supR", o: [ox, oy], R: null, Lf: arm, mood }); const J = p.J;
        const kb = kine({ x: 188, y: 214, front: true });
        const tbl = `<rect x="60" y="${oy + 14}" width="240" height="9" rx="3" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.4"/><rect x="70" y="${oy + 23}" width="7" height="40" fill="#5a6b7f"/><rect x="283" y="${oy + 23}" width="7" height="40" fill="#5a6b7f"/>`;
        const hs = hands ? hands(J) : [add(J.wrL, [0, -4]), add(J.shL, [4, -9])];
        return { J, s: kb.body + tbl + p.svg + K.mspEp.armOver(J) + kArm(kb.shF, hs[1], 1) + kArm(kb.shN, hs[0], 1) + (fx ? fx(J) : "") }; };
      K.mspEp.supB = supB;
      const A = S["msp:apprehension"];
      const a = supB("", J => rotArrow(J.elL, 20, 100, 200) + note(236, 34, "rotation externe maximale", RED, 8.5));
      const pa = supB("aie", J => painAt(add(J.shL, [0, -8]), "antérieure : conflit SA", 14, 22) + note(236, 34, "ou postérieure : conflit GH", RED, 8));
      const ap = supB("aie", J => note(236, 34, "appréhension : instabilité", RED, 9));
      A.views = [[svg(a.s, "Vue de côté"), A.views[0][1]]];
      A.res = [["A", svg(pa.s, "Douleur")], ["B", svg(ap.s, "Appréhension")]];
      const hd = J => add(J.shL, [-2, -8]);
      const push1 = J => arr(add(hd(J), [0, -30]), add(hd(J), [0, -10]));
      const v1 = supB("aie", J => painAt(add(J.shL, [0, -8]), "douleur (position d'appréhension)", 14, 22));
      const v2 = supB("", J => push1(J) + note(236, 34, "recentre la tête : postérieur et latéral", RED, 8) + note(236, 46, "(au-delà de 90° : + supérieur)", RED, 7.5), J => [add(J.wrL, [0, -4]), hd(J)]);
      const v3 = supB("aie", J => dash(add(hd(J), [0, -30]), add(hd(J), [0, -12])) + note(236, 34, "on relâche la tête humérale", RED, 8.5) + painAt(add(J.shL, [0, -8]), "douleur qui réapparaît", 14, 22));
      const rA = supB("", J => note(236, 34, "douleur disparue", GREEN, 9) + push1(J), J => [add(J.wrL, [0, -4]), hd(J)]);
      const rB = supB("aie", J => note(236, 34, "douleur persiste", RED, 9) + push1(J) + painAt(add(J.shL, [0, -8]), "", 12, -16), J => [add(J.wrL, [0, -4]), hd(J)]);
      const R = S["msp:relocation"];
      R.views = [[svg(v1.s, "Position d'apprehension"), R.views[0][1]], [svg(v2.s, "Recentrage"), R.views[1][1]]];
      R.res = [["A", svg(rA.s, "Douleur disparue")], ["B", svg(rB.s, "Douleur persistante")]];
    }
    // ---- JOBE / FULL CAN : debout, face à face, le kiné presse vers le bas sur les avant-bras des deux bras ----
    {
      const sideP = (ap, fx) => { const p = pat("right", ap, ap, { x: 100, y: 106, sit: false }); const J = p.J;
        const k = kBy(176, -1, [add(mid(J.elR, J.wrR, .85), [-2, -7]), add(mid(J.elL, J.wrL, .85), [3, -7])], { lean: 6 });
        return p.s + k.body + k.arms + (fx ? fx(J) : ""); };
      const armJ = { el: 90, pl: 30, rot: -90, sup: -30, flex: 0 }, armF = { el: 90, pl: 30, rot: 60, sup: 0, flex: 0 };
      const dn = J => arr(add(J.haR, [8, -42]), add(J.haR, [8, -16]));
      S["msp:jobe"].views[0][0] = svg(sideP(armJ, J => dn(J) + lines(262, 40, ["résistance", "vers le bas", "sur les deux bras"], RED, 8.5)), "Vue de côté");
      S["msp:fullcan"].views[0][0] = svg(sideP(armF, J => dn(J) + lines(262, 40, ["résistance", "vers le bas"], RED, 8.5)), "Vue de côté");
    }
    // ---- SPEED : debout, kiné à côté (derrière), une main sur la face dorsale de l'avant-bras, l'autre sur l'épaule ----
    {
      const sp = { el: 90, pl: 90, rot: 0, sup: 90, flex: 0 };
      const mk = (mood, fx) => { const p = fig({ view: "right", o: [100, 106], z: 1, R: sp, Lf: { el: 0 }, mood }); const J = p.J;
        const kb = kine({ x: 128, dir: 1, lean: 2 });
        const hF = add(mid(J.elR, J.wrR, .85), [0, -6]);
        return grnd + kb.body + p.svg + kArm(kb.shF, [140, 122], 1) + kArm(kb.shN, hF, 1) + (fx ? fx(J, hF) : ""); };
      const dn = (J, h) => arr(add(h, [0, -34]), add(h, [0, -10]));
      S["msp:speed"].views[0][0] = svg(mk("", (J, h) => dn(J, h) + note(250, 56, "résistance vers le bas", RED, 8.5)), "Vue de côté");
      S["msp:speed"].res = [["A", svg(mk("", (J, h) => dn(J, h) + note(250, 56, "pas de douleur", GREEN, 9)), "Négatif")], ["B", svg(mk("aie", (J, h) => dn(J, h) + painAt(add(J.shR, [8, 0]), "douleur antérieure (biceps)", 12, 24)), "Positif")]];
    }
    // ---- O'BRIEN : debout face à face, bras 90°, légère adduction, coude tendu ; le kiné appuie vers le bas sur l'avant-bras ----
    {
      const A = { el: 90, pl: 100, rot: -90, sup: -90, flex: 0 }, B = { el: 90, pl: 100, rot: 20, sup: 90, flex: 0 };
      const mk = (a, mood, fx) => { const p = fig({ view: "right", o: [100, 106], z: 1, R: a, Lf: { el: 0 }, mood }); const J = p.J;
        const h = add(mid(J.elR, J.wrR, .9), [0, -6]); const k = kBy(172, -1, [add(h, [4, 0]), add(h, [-3, 0])], { lean: 6 });
        return grnd + p.svg + k.body + k.arms + arr(add(h, [0, -36]), add(h, [0, -12])) + (fx ? fx(J) : ""); };
      const O = S["msp:obrien"];
      O.views[0][0] = svg(mk(A, "", J => note(255, 56, "A : pouce vers le bas", RED, 8.5)), "Position A");
      O.views[1][0] = svg(mk(B, "", J => note(255, 56, "B : paume vers le haut", RED, 8.5)), "Position B");
      O.res = [["A", svg(mk(A, "aie", J => note(255, 56, "A : douleur", RED, 8.5) + painAt(add(J.shR, [8, 0]), "", 12, -14)), "Position A")], ["B", svg(mk(B, "", J => note(235, 56, "B : douleur diminuée ou disparue", GREEN, 8.5)), "Position B")],
        ["C", svg(mk(B, "aie", J => note(255, 56, "B : douleur aussi", RED, 8.5) + painAt(add(J.shR, [8, 0]), "", 12, -14)), "Position B")]];
    }
    // ---- BELLY PRESS : debout, kiné à côté qui observe (pieds au sol) ----
    {
      const fr = (a, mood, fx) => { const p = pat("front", a, { el: 0 }, { x: 130, y: 106, sit: false, mood }); const k = kine({ x: 235, front: true });
        return p.s + k.body + kArm(k.shF, [253, 124], 1) + kArm(k.shN, [217, 124], 1) + (fx ? fx(p.J) : ""); };
      const a = { el: 20, pl: 90, rot: -90, flex: 90 }, b = { el: 0, pl: 90, rot: -90, flex: 90 };
      const ok = fr(a, "", J => arr(add(J.haR, [-26, 0]), add(J.haR, [-8, 0])) + note(190, 34, "poignet droit, coude décollé", GREEN, 8.5)), ko = fr(b, "aie", J => bolt(J.haR[0] - 10, J.haR[1] - 18, .8) + note(190, 34, "poignet fléchi, coude vers le tronc", RED, 8.5));
      const B = S["msp:belly"];
      B.views[0][0] = svg(ok.replace(/note\(.*$/, ""), "Vue de face");
      B.views[0][0] = svg(fr(a, "", J => arr(add(J.haR, [-26, 0]), add(J.haR, [-8, 0]))), "Vue de face");
      B.res = [["A", svg(ok, "Négatif")], ["B", svg(ko, "Positif")]];
    }
    // ---- LIFT-OFF (fiche : assis) : main derrière le dos, kiné derrière / à côté, une main sur la région lombaire ----
    {
      const lb = d => ({ el: -25 - d, pl: 90, rot: -90, flex: 90 });
      const sd = (mood, d, fx) => { const p = fig({ view: "right", o: [105, 140], z: 1, sit: true, R: lb(d), Lf: { el: 0 }, mood }); const J = p.J; const kb = kine({ x: 70, dir: 1, lean: 8 });
        return grnd + seatP(105, 140) + kb.body + p.svg + kArm(kb.shF, add(J.haR, [-8, 4]), 1) + kArm(kb.shN, add(J.haR, [-6, -4]), 1) + (fx ? fx(J) : ""); };
      const bk = () => { const p = fig({ view: "back", o: [140, 140], z: 1, sit: true, R: lb(0), Lf: { el: 0 } }); const J = p.J; const kb = kine({ x: 218, dir: -1, lean: 12, y: 200 });
        return grnd + seatP(140, 140) + p.svg + kb.body + kArm(kb.shF, add(J.haR, [14, 2]), 1) + kArm(kb.shN, add(J.haR, [20, -8]), 1) + note(140, 186, "main dans le dos", GREY, 9); };
      const L = S["msp:liftoff"];
      L.views[0][0] = svg(sd("", 0, J => note(250, 40, "décoller la main du dos", RED, 8.5)), "Vue de côté");
      L.views[1][0] = svg(bk(), "Vue de dos");
      L.res = [["A", svg(sd("", 14, J => note(250, 40, "décolle la main", GREEN, 9) + arr(add(J.haR, [-2, 2]), add(J.haR, [-24, -2]))), "Négatif")], ["B", svg(sd("aie", 0, J => note(250, 40, "ne décolle pas la main", RED, 9)), "Positif")]];
    }
  }

  // ===========================================================================
  //  CORRECTIFS v2 : vue de dessus (apprehension / relocation / release), speed et O'Brien de profil, kiné debout face au patient
  // ===========================================================================
  {
    const setV2 = (id, i, s) => { S[id].views[i][0] = s; }, setR2 = (id, i, s) => { S[id].res[i][1] = s; };
    // ---- vue de dessus : patient en DD, tête en haut de la toile ----
    const SHp = [172, 58], ELp = [206, 58], WRp = [208, 27];
    const kTopArm = (sh, h, s) => { const el = ik(sh, h, 34, 32, s); return cap(sh, el, 9, 8, BL, BLD) + cap(el, h, 7.5, 6.5, SK) + `<ellipse cx="${f(h[0])}" cy="${f(h[1])}" rx="5" ry="4" fill="#f6d2b4" stroke="${SKD}" stroke-width="1.1"/>`; };
    const topV = (o = {}) => {
      const tbl = `<rect x="96" y="21" width="92" height="175" rx="8" fill="#7fd6c9" stroke="#2f9a8f" stroke-width="1.5"/>`;
      const legsT = cap([142, 128], [141, 182], 15, 12, SK) + cap([158, 128], [159, 182], 15, 12, SK) + P("M133,180 h16 v9 h-16z M151,180 h16 v9 h-16z", SK, SKD);
      const otherArm = cap([131, 58], [126, 108], 10, 8, SK) + cap([131, 58], [130, 76], 13, 12, TEE, TEED) + C(125, 112, 5, SK, SKD, 1.1);
      const trunk = P("M129,52 Q150,44 171,52 L170,108 L130,108Z", TEE, TEED, 1.6) + P("M130,106 H170 L172,134 H128Z", SHORT, "#1b1b24", 1.4);
      const arm = cap(SHp, ELp, 12, 10, SK) + cap(SHp, mid(SHp, ELp, .4), 15, 13, TEE, TEED) + cap(ELp, WRp, 10, 8, SK) + `<ellipse cx="208" cy="21" rx="5" ry="6" fill="${SK}" stroke="${SKD}" stroke-width="1.1"/>`;
      const hd = head([150, 32], [0, -1], undefined, { mood: o.mood || "" });
      const kb = cap([228, 70], [228, 110], 18, 18, BL, BLD) + C(227, 90, 9, "#2f2b3a", "#1b1b24", 1.2) + P("M221,90 l-3,2 l3,2", SK, SKD, 1);
      const hW = [209, 33], hHead = [182, 63], hEl = [208, 68];
      const h2 = o.h2 === "head" ? hHead : hEl;
      const hands = kTopArm([226, 72], hW, 1) + kTopArm([226, 108], h2, 1);
      const ang = angle(SHp, 21, 0, 90, "90°", BLUE);
      return tbl + legsT + otherArm + trunk + arm + hd + ang + kb + hands + (o.fx || "") + (o.top ? "" : ""); };
    const cross = (p, dashed) => C(p[0], p[1], 7, "#fff", RED, 1.6) + (dashed ? "" : P(`M${p[0] - 3.5},${p[1] - 3.5} l7,7 M${p[0] + 3.5},${p[1] - 3.5} l-7,7`, "none", RED, 1.8)) + (dashed ? C(p[0], p[1], 2, RED) : "");
    const note2 = (x, y, ls, c, z = 8) => lines(x, y, ls, c, z, "end");
    const rotA = rotArrow(ELp, 19, 0, -90, RED);
    const tA = topV({ fx: rotA + note2(314, 44, ["rotation externe", "maximale"], RED, 8.5) });
    const pa = topV({ mood: "aie", fx: bolt(176, 44, .8) + note2(314, 150, ["antérieure :", "conflit SA", "ou postérieure :", "conflit GH"], RED, 8) });
    const ap = topV({ mood: "aie", fx: note2(314, 150, ["appréhension :", "instabilité"], RED, 9) });
    setV2("msp:apprehension", 0, svg(tA, "Vue de dessus"));
    setR2("msp:apprehension", 0, svg(pa, "Douleur")); setR2("msp:apprehension", 1, svg(ap, "Appréhension"));
    const pushFx = cross([181, 63]);
    const v1 = topV({ mood: "aie", fx: bolt(178, 44, .8) + note2(314, 150, ["douleur (position", "d'appréhension)"], RED, 8) });
    const v2 = topV({ h2: "head", fx: pushFx + note2(314, 140, ["recentre la tête :", "postérieur et latéral", "(au-delà de 90° :", "+ supérieur)"], RED, 8) + T(92, 66, "vers le sol", 7.5, RED, "end") });
    const v3 = topV({ h2: "head", mood: "aie", fx: cross([181, 63], true) + bolt(176, 44, .8) + note2(314, 150, ["on relâche la", "tête humérale"], RED, 8.5) + T(92, 66, "douleur qui réapparaît", 7.5, RED, "end") });
    const rA = topV({ h2: "head", fx: pushFx + note2(314, 150, ["douleur disparue"], GREEN, 9) });
    const rB = topV({ h2: "head", mood: "aie", fx: pushFx + bolt(176, 44, .8) + note2(314, 150, ["douleur persiste"], RED, 9) });
    setV2("msp:relocation", 0, svg(v1, "Position d'apprehension")); setV2("msp:relocation", 1, svg(v2, "Recentrage"));
    setR2("msp:relocation", 0, svg(rA, "Douleur disparue")); setR2("msp:relocation", 1, svg(rB, "Douleur persistante"));
    setV2("msp:release", 0, svg(v2, "Relocation (douleur disparue)")); setV2("msp:release", 1, svg(v3, "Release"));
    setR2("msp:release", 0, svg(v3, "Douleur réapparaît")); setR2("msp:release", 1, svg(rA, "Douleur absente"));

    // ---- SPEED et O'BRIEN : patient debout de profil, bras tendu horizontal ; kiné debout devant lui, face à lui ----
    const PX = 80, KX = 170;
    const sideSc = (o) => {
      const fixK = b => merge(b, { n: { kn: mid(b.n.hp, b.n.an, .5) }, f: { kn: mid(b.f.hp, b.f.an, .5) } });
      const pb = fixK(pose.stand({ x: PX, dir: 1 })); const sh = pb.n.sh, hy = sh[1] + 2;
      const arm = { sh: [sh[0] + 1, hy], el: [sh[0] + 26, hy], wr: [sh[0] + 49, hy], elS: 1 };
      const pp = person(merge(pb, { n: arm, mood: o.mood || "" }));
      const kb = fixK(pose.stand({ x: KX, dir: -1, kind: "kine" }));
      const hy2 = hy - 4, hn = [PX + 42, hy2], hf = [PX + 49, hy2];
      const kp = person(merge(kb, { n: { wr: hn, elS: -1 }, f: { wr: o.far || hf, elS: -1 } }));
      return grnd + pp + kp + (o.fx || ""); };
    const ptSh = [PX + 1, 53];
    const dnArr = arr([PX + 44, 20], [PX + 44, 40]);
    const sp = (mood, fx) => sideSc({ mood, fx: dnArr + T(PX + 52, 74, "supination", 7.5, GREY) + (fx || "") });
    const spN = sp("", lines(262, 56, ["pas de douleur"], GREEN, 9));
    S["msp:speed"].views[0][0] = svg(sp("", lines(262, 40, ["résistance", "vers le bas"], RED, 8.5)), "Vue de côté");
    S["msp:speed"].res = [["A", svg(spN, "Négatif")], ["B", svg(sp("aie", bolt(PX + 14, 44, .8) + C(PX + 10, 54, 7, "rgba(229,72,90,.25)", RED, 1.2) + lines(262, 40, ["douleur antérieure", "(biceps)"], RED, 8.5)), "Positif")]];
    // O'Brien
    const ob = (pos, mood, fx) => sideSc({ mood, fx: dnArr + (pos === "A" ? cap([PX + 46, 54], [PX + 47, 63], 4, 4, SK) : "") + (fx || "") });
    const O = S["msp:obrien"];
    O.views[0][0] = svg(ob("A", "", lines(262, 40, ["A : pouce", "vers le bas"], RED, 8.5)), "Position A");
    O.views[1][0] = svg(ob("B", "", lines(262, 40, ["B : paume", "vers le haut"], RED, 8.5)), "Position B");
    const bo = (pos, mood, txt, c) => ob(pos, mood, (mood ? bolt(PX + 14, 44, .8) + C(PX + 10, 54, 7, "rgba(229,72,90,.25)", RED, 1.2) : "") + lines(262, 40, txt, c, 8.5));
    O.res = [["A", svg(bo("A", "aie", ["A : douleur"], RED), "Position A")], ["B", svg(bo("B", "", ["B : douleur", "diminuée ou", "disparue"], GREEN), "Position B")], ["C", svg(bo("B", "aie", ["B : douleur", "aussi"], RED), "Position B")]];
  }
})();

// ===== groupe msp-genou =====
// ============================================================================
//  Groupe « msp-genou » : appli MSP, genou, cheville, pied, tests du sportif.
//  Clés "msp:<id>". Textes repris des fiches MSP (node ~/w/tools/msptest.js <id>).
// ============================================================================
(function () {
  const K = window.KL;
  const { SK, SKD, SKS, HAIR, TEE, TEED, SHORT, BL, BLD, PANT, f, cap, C, P, T, arr, bolt, mark, dash, tableSide, tableTop, floor, svg, kine, scene,
    add, sub, mul, unit, perp, rot, mid, pol, ik, person, pose, merge, wall, step, cushion, angle, rotArrow, palm, push, legend, headTop } = K;
  const S = window.KINE_SCHEMAS;
  const OK = "#2f9a8f", KO = "#e5485a", BLUE = "#2f6fb8", GREY = "#5a6b9a", PINK = "#c0306a";
  const BONE = "#fbf3df", BONED = "#a8946c";

  // ---------- outils de gros plan ----------
  const anteriorOf = deg => { const u = pol([0, 0], 1, deg), p = [-u[1], u[0]]; return p[1] < 0 ? p : mul(p, -1); };
  // avant-bras + main du kiné (gros plan) : main posée en p, avant-bras venant de la direction « from » (degrés), longueur l
  const kArm = (p, from, { l = 70, s = 1, grip = true } = {}) => {
    const e = pol(p, l * s, from), w = pol(p, 12 * s, from), cuff = pol(p, l * .55 * s, from);
    const hd = (from + 180) % 360, n = pol(p, 0, 0);
    let o = cap(e, cuff, 26 * s, 24 * s, BL, BLD) + cap(cuff, w, 17 * s, 15 * s, SK, SKD) + P(`M${f(cuff[0])},${f(cuff[1])} m0,0`, "none");
    // paume
    o += `<g transform="translate(${f(n[0])} ${f(n[1])}) rotate(${f(hd)})"><rect x="${-12 * s}" y="${-9 * s}" width="${20 * s}" height="${18 * s}" rx="${8 * s}" fill="${SK}" stroke="${SKD}" stroke-width="1.2"/>` +
      (grip ? [-6, -2, 2, 6].map(y => `<path d="M${6 * s},${y * s} l${8 * s},${y * .25 * s}" stroke="${SKD}" stroke-width="${3.6 * s}" stroke-linecap="round"/><path d="M${6 * s},${y * s} l${8 * s},${y * .25 * s}" stroke="${SK}" stroke-width="${2.2 * s}" stroke-linecap="round"/>`).join("") : "") + `</g>`;
    return o;
  };
  // pied (gros plan, vu de côté) : cheville ank, direction des orteils v, direction de la plante pl, échelle z
  const footShape = (ank, v, pl, z = 1, fill = SK) => { const q = (x, y) => add(add(ank, mul(v, x * z)), mul(pl, y * z));
    const pts = [q(-6, -12), q(-14, 2), q(-10, 13), q(6, 14), q(34, 12), q(44, 10), q(45, 4), q(36, -1), q(14, -9)];
    return P(`M${f(pts[0][0])},${f(pts[0][1])} Q${f(pts[1][0])},${f(pts[1][1])} ${f(pts[2][0])},${f(pts[2][1])} L${f(pts[3][0])},${f(pts[3][1])} L${f(pts[4][0])},${f(pts[4][1])} Q${f(pts[5][0])},${f(pts[5][1])} ${f(pts[6][0])},${f(pts[6][1])} Q${f(pts[7][0])},${f(pts[7][1])} ${f(pts[7][0])},${f(pts[7][1])} L${f(pts[8][0])},${f(pts[8][1])}Z`, fill, SKD); };
  // genou vu de face (schéma osseux, plan frontal) : c = centre de l'interligne, side "D" / "G" (latéral à droite de l'image pour un genou droit vu de face)
  // valg : angle (°) de la jambe (valgus > 0) ; hi : "med" / "lat" ménisque surligné
  const kneeFront = ({ c = [160, 104], z = 1, latRight = true, valg = 0, hi = "", skin = true, rotT = 0 } = {}) => {
    const s = latRight ? 1 : -1, q = (x, y) => [c[0] + x * z * s, c[1] + y * z];
    let o = "";
    if (skin) o += `<g transform="rotate(${-valg * s} ${f(c[0])} ${f(c[1])})">` + cap(c, [c[0], c[1] + 95 * z], 62 * z, 42 * z, SK) + `</g>` + cap([c[0], c[1] - 100 * z], c, 76 * z, 66 * z, SK) + cap([c[0], c[1] - 100 * z], [c[0], c[1] - 70 * z], 80 * z, 78 * z, SHORT, "#1b1b24");
    // fémur
    o += P(`M${q(-11, -100)} L${q(-12, -38)} Q${q(-16, -22)} ${q(-26, -14)} Q${q(-30, -2)} ${q(-24, 2)} Q${q(-14, 4)} ${q(-6, -2)} Q${q(0, -6)} ${q(6, -2)} Q${q(14, 4)} ${q(24, 2)} Q${q(30, -2)} ${q(26, -14)} Q${q(16, -22)} ${q(12, -38)} L${q(11, -100)}Z`.replace(/(\d),(\d)/g, "$1,$2"), BONE, BONED);
    // tibia + fibula (tournés en valgus autour de l'interligne)
    o += `<g transform="rotate(${-valg * s} ${f(c[0])} ${f(c[1])})">` + P(`M${q(20, 12)} Q${q(26, 16)} ${q(26, 22)} L${q(22, 28)} L${q(20, 95)} L${q(15, 95)} L${q(15, 30)} Q${q(14, 16)} ${q(20, 12)}Z`, BONE, BONED, 1) +
      P(`M${q(-26, 6)} L${q(26, 6)} Q${q(28, 14)} ${q(18, 20)} Q${q(10, 26)} ${q(9, 40)} L${q(8, 95)} L${q(-10, 95)} L${q(-11, 40)} Q${q(-12, 26)} ${q(-20, 20)} Q${q(-28, 14)} ${q(-26, 6)}Z`, BONE, BONED) +
      P(`M${q(-26, 5)} Q${q(-24, 1)} ${q(-6, 2)} L${q(-6, 5)}Z`, hi === "med" ? KO : "#e9a3b9", hi === "med" ? "#9c2a37" : "#c0306a", 1) + P(`M${q(26, 5)} Q${q(24, 1)} ${q(6, 2)} L${q(6, 5)}Z`, hi === "lat" ? KO : "#e9a3b9", hi === "lat" ? "#9c2a37" : "#c0306a", 1) + `</g>`;
    return { o, q };
  };
  // repère local d'un segment : origine o, direction deg, a = côté antérieur
  const loc = (o, deg, aV) => (u, a) => add(add(o, pol([0, 0], u, deg)), mul(aV, a));
  const pathPts = (pts, close = true) => "M" + pts.map(p => f(p[0]) + "," + f(p[1])).join(" L") + (close ? "Z" : "");
  // jambe en gros plan, vue de côté (patient en DD, tête à gauche) :
  // K = centre du genou ; thDeg = direction genou → hanche ; shDeg = direction genou → cheville ; tr = translation antérieure du tibia (px)
  const kneeSide = ({ K = [165, 92], thDeg = 168, shDeg = 13, thL = 120, shL = 118, tr = 0, bones = true, foot = true, lig = false, wT = 52, wS = 38 } = {}) => {
    const hip = pol(K, thL, thDeg), aT = anteriorOf(shDeg), aF = anteriorOf(thDeg), K2 = add(K, mul(aT, tr)), ank = pol(K2, shL, shDeg);
    const lt = loc(K2, shDeg, aT), lf = loc(K, thDeg, aF);
    let o = "";
    if (foot) o += footShape(ank, foot === true ? anteriorOf(shDeg) : pol([0, 0], 1, foot), unit(sub(ank, K2)), wS / 38);
    o += cap(K2, ank, wS, wS * .68, SK) + cap(hip, K, wT, wS + 4, SK) + cap(hip, pol(K, thL * .62, thDeg), wT + 6, wT + 2, SHORT, "#1b1b24");
    if (bones) {
      const fem = [lf(thL, 8), lf(36, 9), lf(14, 15), lf(4, 15), lf(-6, 11), lf(-12, 2), lf(-10, -9), lf(-2, -15), lf(10, -15), lf(36, -9), lf(thL, -8)];
      const tib = [lt(9, -16), lt(8, 15), lt(14, 16), lt(30, 13), lt(shL * .9, 6), lt(shL * .9, -6), lt(34, -9), lt(18, -15)];
      const fib = [lt(16, -14), lt(20, -10), lt(shL * .88, -4), lt(shL * .88, -8)];
      o += `<g opacity=".92">` + P(pathPts(fib), BONE, BONED, 1) + P(pathPts(tib), BONE, BONED) + P(pathPts(fem), BONE, BONED);
      if (tr) { const l0 = loc(K, shDeg, aT); o += P(pathPts([l0(8, 15), l0(14, 16), l0(30, 13), l0(shL * .9, 6)], false), "none", GREY, 1.3, 'stroke-dasharray="3 2"'); }
      const pat = lf(3, 22);
      o += `<ellipse cx="${f(pat[0])}" cy="${f(pat[1])}" rx="10" ry="5.5" transform="rotate(${f(thDeg + 180 + 75)} ${f(pat[0])} ${f(pat[1])})" fill="${BONE}" stroke="${BONED}" stroke-width="1.2"/>`;
      if (lig) { const a = lf(-4, -4), b = lt(10, 8); o += P(`M${f(a[0])},${f(a[1])} L${f(b[0])},${f(b[1])}`, "none", lig === "rompu" ? KO : "#d0557a", 3, lig === "rompu" ? 'stroke-dasharray="3 3"' : ""); }
      o += `</g>`;
    }
    return { o, hip, ank, K2, aT, aF, lt, lf, tib: t => pol(K2, t, shDeg), fem: t => pol(K, t, thDeg) };
  };
  const sideLabel = (x, y, s, c = GREY, z = 8, a = "start") => T(x, y, s, z, c, a);

  // ===== Test de Lachman =====
  { const close = (tr, lab, col, extra = "") => { const g = kneeSide({ K: [165, 104], tr, lig: tr > 6 ? "rompu" : true });
      const hF = g.lf(40, 26), hT = g.lt(26, 20);
      return svg(tableSide(0, 320, 150) + g.o + kArm(hF, 250, { l: 56 }) + kArm(hT, 320, { l: 64 }) + arr(g.lt(70, 30), g.lt(70, 54)) + T(g.lt(64, 52)[0] + 4, g.lt(64, 52)[1], "tibia vers l'avant", 7.5, KO, "start") +
        angle([165, 104], 22, 168 - 180, 13, "") + T(176, 72, "20-30°", 7.5, BLUE, "start") + extra + T(20, 190, lab, 8.5, col, "start") + T(110, 146, "LCA", 7, "#b03060"), "Gros plan sur le genou"); };
    const side = () => { const k = kine(214, [148, 110], [178, 112]); const p = merge(pose.supine({ hip: [130, 128] }), { n: { hp: [130, 128], kn: [168, 116], an: [205, 132] } });
      return svg(scene(k, tableSide() + person(p) + T(14, 40, "main sur le fémur (stabilise)", 8, GREY, "start") + T(14, 52, "main sur le tibia : traction vers l'avant", 8, KO, "start")), "Vue de côté"); };
    S["msp:lachman"] = { views: [[side(), "Décubitus dorsal, genou fléchi à environ 20-30° ; une main stabilise le fémur, l'autre tire le tibia vers l'avant."], [close(0, "", OK), "On apprécie la translation et l'arrêt (dur ou mou), en comparant avec l'autre genou."]],
      res: [["A", close(3, "translation faible, arrêt DUR", OK)], ["B", close(12, "translation augmentée, arrêt MOU", KO)]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : rupture du LCA (translation antérieure augmentée avec arrêt mou par rapport au côté sain)", "B : lésion méniscale", "B : syndrome fémoro-patellaire"], ok: [0, 1] },
      tip: "Lachman : Se 86 % [IC95 76-92], Sp 91 % [79-96]. Le plus SENSIBLE : un Lachman négatif permet d'EXCLURE une rupture quand la probabilité de départ est faible.", msp: ["lachman"] };
  }

  // ---------- outils communs (lot 2) ----------
  // question : bonnes réponses (good) + confusions tirées du cours (bad), décalées de sh pour varier l'ordre
  const Q = (t, good, bad, sh = 0) => { const a = good.map(x => [x, 1]).concat(bad.map(x => [x, 0])), n = a.length, r = a.map((_, i) => a[(i + sh) % n]);
    return { t, o: r.map(x => x[0]), ok: r.map((x, i) => x[1] ? i : -1).filter(i => i >= 0) }; };
  const KIN = o => person(Object.assign({ kind: "kine" }, o));
  const lab = (x, y, s, c = GREY, a = "middle", z = 8) => T(x, y, s, z, c, a);
  const hd = p => palm(p, 0);
  // gros plan genou (patient DD, tête à gauche) : fémur + tibia en vue de côté
  const cu = (o = {}) => kneeSide(Object.assign({ K: [150, 110], thDeg: 170, shDeg: 12, thL: 105, shL: 105 }, o));

  // ===== Tiroir antérieur =====
  { const base = merge(pose.supine({ hip: [112, 128] }), { n: { hp: [112, 128], kn: [142, 96], an: [168, 128] }, f: { hp: [112, 132], an: [190, 134] } });
    const kn = person(Object.assign(pose.sit({ seat: [210, 129], dir: -1, kind: "kine", y: 130 }), {}));
    const kb = merge(pose.sit({ seat: [188, 127], dir: -1, kind: "kine", y: 140, lean: 18 }), { n: { kn: [160, 129], an: [164, 174], wr: [150, 104] }, f: { kn: [158, 131], an: [168, 176], wr: [147, 108] } });
    const side = svg(tableSide() + person(base) + person(kb) + arr([150, 86], [172, 86]) + T(236, 70, "traction du tibia", 7.5, KO, "end") + T(236, 80, "vers l'avant", 7.5, KO, "end") + T(96, 92, "genou à 90°", 7.5, BLUE, "end") + T(236, 160, "le kiné s'assoit sur le pied,", 7.5, GREY, "middle") + T(236, 171, "deux mains autour du", 7.5, GREY, "middle") + T(236, 182, "tibia proximal", 7.5, GREY, "middle"), "Vue de côté");
    const g = (tr, txt, col) => { const q = cu({ K: [150, 70], thDeg: 135, shDeg: 45, thL: 80, shL: 84, tr, lig: tr > 6 ? "rompu" : true }); const h = q.lt(34, -22);
      return svg(tableSide(0, 320, 156) + q.o + kArm(h, 20, { l: 60 }) + arr(q.lt(66, 20), q.lt(66, 42)) + lab(236, 112, "tibia vers l'avant", KO, "start", 7.5) + lab(20, 190, txt, col, "start", 8.5) + lab(90, 62, "LCA", "#b03060", "middle", 7), "Gros plan sur le genou"); };
    S["msp:tiroir"] = { views: [[side, "Décubitus dorsal, genou fléchi à 90°, pied fixé (le kiné s'assoit dessus) ; traction du tibia vers l'avant."]],
      res: [["A", g(0, "translation faible, arrêt dur", OK)], ["B", g(18, "translation augmentée par rapport au côté sain", KO)]],
      q: Q("Que conclus-tu ?", ["A : négatif", "B : positif, rupture du LCA (translation antérieure augmentée par rapport au côté sain)"], ["B : lésion méniscale", "Test à 20-30° de flexion, une main sur le fémur, traction du tibia (c'est le Lachman)"], 1),
      tip: "Tiroir antérieur : Se 62 % [42-78], Sp 88 % [83-95]. Moins performant que le Lachman (le Lachman est le plus sensible, le ressaut le plus spécifique).", msp: ["tiroir"] }; }

  // ===== Ressaut (pivot shift) =====
  { const base = merge(pose.supine({ hip: [112, 128] }), { n: { hp: [112, 128], kn: [150, 112], an: [188, 98] }, f: { hp: [112, 132], an: [190, 134] } });
    const side = svg(scene(kine(246, [192, 94], [154, 104]), tableSide() + person(base)) + arr([152, 66], [152, 90]) + lab(14, 28, "valgus (main au genou)", KO, "start", 7.5) + rotArrow([188, 98], 16, 200, 330, KO) + lab(14, 40, "rotation interne (main au talon)", KO, "start", 7.5) + arr([196, 124], [172, 134], BLUE, 6) + lab(14, 52, "puis flexion du genou", BLUE, "start", 7.5), "Vue de côté");
    const kf = kneeFront({ c: [110, 100], z: .5, valg: 7 });
    const front = svg(kf.o + arr([170, 80], [138, 92]) + lab(176, 76, "valgus (main sur le genou)", KO, "start", 7.5) + rotArrow([110, 166], 16, -160, 20) + lab(136, 180, "rotation interne du tibia", KO, "start", 7.5) + lab(176, 110, "extension vers la flexion", GREY, "start", 7.5), "Vue de face (genou droit)");
    const cl = (tr, txt, col, ex = "") => { const g = cu({ K: [160, 104], thDeg: 170, shDeg: 20, thL: 100, shL: 100, tr, lig: tr ? "rompu" : true });
      return svg(tableSide(0, 320, 150) + g.o + ex + lab(20, 190, txt, col, "start", 8.5), "Gros plan, flexion 20-40°"); };
    S["msp:pivot"] = { views: [[side, "Décubitus dorsal ; valgus et rotation interne du tibia en partant de l'extension vers la flexion."], [front, "On recherche le ressaut de réduction du plateau tibial latéral (vers 20-40°)."]],
      res: [["A", cl(0, "pas de ressaut : le plateau reste en place", OK)], ["B", cl(11, "ressaut : le plateau latéral subluxé se réduit", KO, bolt(180, 96, 1.2) + arr([196, 86], [196, 100]))]],
      q: Q("Que conclus-tu ?", ["A : négatif (absence de ressaut)", "B : positif : ressaut (subluxation antérieure du plateau tibial latéral qui se réduit), rupture du LCA"], ["B : lésion méniscale", "Traction antérieure du tibia, genou à 20-30° (Lachman)"], 2),
      tip: "Ressaut : Se 32 %, Sp 98 %. Le plus SPÉCIFIQUE : positif, il permet d'INCLURE (probabilité de rupture > 90 % si le contexte est évocateur). Souvent difficile chez le patient vigilant (défense).", msp: ["pivot"] }; }

  // ===== McMurray =====
  { const base = merge(pose.supine({ hip: [112, 128] }), { n: { hp: [112, 128], kn: [124, 86], an: [142, 114] }, f: { hp: [112, 132], an: [190, 134] } });
    const side = svg(scene(kine(196, [144, 108], [128, 82]), tableSide() + person(base)) + rotArrow([142, 114], 16, -20, 100, KO) + lab(206, 130, "rotations du tibia", KO, "start", 7.5) + arr([168, 96], [196, 104], BLUE, 4) + lab(250, 70, "extension progressive", BLUE, "middle", 7.5) + mark(124, 84, "interligne", -30, -22), "Vue de côté");
    const fr = (hi, ex, txt, col) => { const kf = kneeFront({ c: [110, 100], z: .5, hi }); return svg(kf.o + ex + lab(20, 190, txt, col, "start", 8.5) + mark(kf.q(-26, 4)[0], kf.q(-26, 4)[1], "ménisque médial", -6, -16) + mark(kf.q(26, 4)[0], kf.q(26, 4)[1], "ménisque latéral", 6, -16), "Vue de face, genou droit"); };
    const ok = fr("", lab(170, 130, "pas de douleur", OK, "start", 8), "négatif", OK);
    const ko = fr("med", bolt(92, 100, 1.2) + lab(170, 130, "douleur / claquement", KO, "start", 8), "douleur ou claquement sur l'interligne", KO);
    S["msp:mcmurray"] = { views: [[side, "Décubitus dorsal, genou en flexion maximale ; rotations du tibia (externe pour le ménisque médial, interne pour le latéral) en étendant progressivement le genou, un doigt sur l'interligne."], [ok, "Repères : interligne, ménisques médial et latéral."]],
      res: [["A", ok], ["B", ko]],
      q: Q("Que conclus-tu ?", ["A : négatif", "B : positif : douleur et/ou claquement sur l'interligne, lésion méniscale"], ["Décubitus ventral, compression axiale et rotations (c'est le test d'Apley)", "Glissement de la rotule vers le bas avec contraction du quadriceps (c'est le signe de Zohlen)"], 1),
      tip: "À combiner avec l'anamnèse (blocage, accrochage) et la palpation de l'interligne (cas du cours).", msp: ["mcmurray"] }; }

  // ===== Apley =====
  { const base = merge(pose.prone({ hip: [100, 124] }), { n: { hp: [100, 124], kn: [140, 128], an: [140, 92] }, f: { hp: [100, 120], kn: [140, 122], an: [140, 88] } });
    const v = (arrow, txt, ex = "") => svg(scene(kine(196, [142, 84], [138, 92]), tableSide() + person(base)) + arrow + rotArrow([140, 70], 14, 200, 340) + ex + lab(250, 120, txt, GREY, "start", 8), "Vue de côté");
    const comp = (b = "") => v(arr([140, 52], [140, 70]) + lab(150, 46, "compression axiale", KO, "start", 7.5), "ménisque", b);
    const dist = (b = "") => v(arr([140, 76], [140, 54]) + lab(150, 48, "distraction", KO, "start", 7.5), "ligaments", b);
    S["msp:appley"] = { views: [[comp(), "Décubitus ventral, genou à 90° ; compression axiale + rotations (ménisque)."], [dist(), "Puis distraction + rotations (ligaments)."]],
      res: [["A", comp(bolt(120, 120, 1.1))], ["B", dist(bolt(120, 120, 1.1))]],
      q: Q("Que conclus-tu ?", ["A : douleur en compression (soulagée en distraction) : lésion méniscale", "B : douleur en distraction : atteinte ligamentaire"], ["A : douleur en distraction : lésion méniscale", "Décubitus dorsal, flexion maximale puis extension en rotation (c'est McMurray)"], 0),
      tip: "Différencie une lésion méniscale d'une atteinte ligamentaire : douleur en compression vs en distraction.", msp: ["appley"] }; }

  // ---------- jambe en extension, patient en DD (vue de côté) ----------
  const ext = pose.supine({ hip: [100, 128] });
  const extLeg = merge(ext, { n: { an: [180, 130] }, f: { an: [178, 134] } });
  const KNP = [140, 122]; // rotule (approx.)

  // ===== Signe de Zohlen (rabot) =====
  { const side = svg(scene(kine(150, [148, 108], [132, 104]), tableSide() + person(extLeg)) + arr([142, 92], [142, 112]) + lab(150, 84, "rotule bloquée vers le bas", KO, "start", 7.5) + lab(196, 100, "puis contraction du quadriceps", BLUE, "start", 7) + mark(140, 122, "rotule", 20, 18), "Vue de côté");
    const cl = (pain) => { const g = cu({ K: [170, 110], thDeg: 178, shDeg: 2, thL: 100, shL: 100 }); return svg(tableSide(0, 320, 150) + g.o + palm([150, 90], 0) + arr([150, 72], [150, 88]) + (pain ? bolt(150, 108, 1.2) + lab(20, 190, "douleur rétro-patellaire", KO, "start", 8.5) : lab(20, 190, "pas de douleur", OK, "start", 8.5)), "Gros plan sur la rotule"); };
    S["msp:zohlen"] = { views: [[side, "Genou en extension, le kiné bloque la rotule vers le bas puis demande une contraction du quadriceps."]],
      res: [["A", cl(false)], ["B", cl(true)]],
      q: Q("Que conclus-tu ?", ["A : négatif", "B : positif : douleur antérieure / rétro-patellaire, syndrome fémoro-patellaire"], ["Flexion maximale avec rotations (McMurray)", "Traction antérieure du tibia (tiroir / Lachman)"], 1),
      tip: "Test de provocation, à interpréter avec l'anamnèse (escaliers, accroupissement) et le step-down.", msp: ["zohlen"] }; }

  // ===== Smillie (appréhension rotulienne) =====
  { const leg = (push) => svg(tableTop() + cap([40, 100], [150, 100], 26, 20, SK) + cap([150, 100], [250, 100], 20, 14, SK) + P("M250,93 q14,2 16,7 q-2,5 -16,7z", SK, SKD) + C(158, 100, 9, "#fbf3df", BONED) + lab(158, 122, "rotule", GREY, "middle", 7.5) +
      (push ? palm([158, 74], 90) + arr([158, 66], [158, 52]) + lab(170, 54, "poussée vers l'extérieur", KO, "start", 7.5) : "") + lab(60, 150, "dehors", GREY, "middle", 7.5) + lab(60, 60, "dedans", GREY, "middle", 7.5), "Vue de dessus (genou droit)");
    const aie = svg(tableTop() + cap([40, 100], [150, 100], 26, 20, SK) + cap([150, 100], [250, 100], 20, 14, SK) + C(160, 100, 9, "#fbf3df", BONED) + palm([160, 74], 90) + arr([160, 66], [160, 56]) + bolt(172, 92, 1.1) + lab(160, 150, "appréhension, le patient se défend", KO, "middle", 8.5) + headTop(40, 138), "Résultat positif");
    S["msp:smillie"] = { views: [[leg(true), "Genou en légère flexion, le kiné pousse la rotule vers l'extérieur."]],
      res: [["A", leg(false).replace("Vue de dessus (genou droit)", "Négatif : pas d'appréhension")], ["B", aie]],
      q: Q("Que conclus-tu ?", ["A : négatif", "B : positif : appréhension et douleur = instabilité externe de la rotule"], ["B : syndrome fémoro-patellaire par douleur rétro-patellaire au rabot (Zohlen)", "B : lésion méniscale"], 1),
      tip: "Test clinique (rapport « luxation de la patella »). Positif : appréhension (le patient se défend) et douleur.", msp: ["smillie"] }; }

  // ===== Test du glaçon (choc rotulien) =====
  { const side = svg(scene(kine(150, [136, 92], [150, 108]), tableSide() + person(extLeg)) + arr([112, 100], [134, 112], BLUE) + lab(100, 90, "chasser le liquide", BLUE, "end", 7.5) + lab(150, 78, "puis appui sur la rotule", KO, "start", 7.5) + mark(138, 122, "rotule", 20, 18), "Vue de côté");
    const cl = (fl) => { const g = cu({ K: [170, 118], thDeg: 178, shDeg: 2, thL: 100, shL: 100 }); return svg(tableSide(0, 320, 158) + (fl ? `<ellipse cx="152" cy="98" rx="30" ry="9" fill="#8fc4f5" opacity=".7"/>` : "") + g.o + palm([148, 82], 0) + arr([148, 64], [148, 80]) + (fl ? arr([128, 108], [128, 118]) + lab(20, 190, "la rotule « flotte » et tape la trochlée", KO, "start", 8.5) + lab(60, 84, "épanchement", BLUE, "middle", 7.5) : lab(20, 190, "la rotule ne bouge pas", OK, "start", 8.5)), "Gros plan sur la rotule"); };
    S["msp:glacon"] = { views: [[side, "On chasse le liquide du cul-de-sac sous-quadricipital vers la rotule, puis on appuie sur la rotule."]],
      res: [["A", cl(false)], ["B", cl(true)]],
      q: Q("Que conclus-tu ?", ["A : négatif", "B : positif : la rotule « flotte » et vient taper la trochlée = épanchement intra-articulaire"], ["Valgus en flexion à 30°", "Traction antérieure du tibia (Lachman)"], 1),
      tip: "Épanchement (hémarthrose après LCA, arthrose…). Distinguer œdème intra- et extra-articulaire (cas LCA du 07/11 : extra-articulaire veineux, attention aux varices). Signe de la vague : à rapprocher du glaçon, observer avant de tester.", msp: ["glacon", "sp_vague"] }; }

  // ---------- cheville vue de face (schéma osseux) : c = centre horizontal, y0 = haut ----------
  // tr : translation latérale du talus (px) ; tilt : inversion du talus + calcanéum (°) ; hl : syndesmose surlignée ; gap : écart tibia-fibula distal
  const ankleFr = ({ x = 160, y = 14, s = 1, tr = 0, tilt = 0, hl = false, gap = 4, skin = true, tall = 90 } = {}) => {
    const h = tall; let o = `<g transform="translate(${x - 160 * s} ${y}) scale(${s})" >`;
    if (skin) o += cap([160, 0], [160, h + 100], 52, 46, SK) + P(`M120,${h + 130} q-4,-20 10,-26 h60 q14,6 10,26z`, SK, SKD);
    o += P(`M141,0 H177 L178,${h + 10} Q179,${h + 22} 172,${h + 24} H152 Q146,${h + 30} 142,${h + 36} Q138,${h + 26} 141,${h + 8}Z`, BONE, BONED) +
      P(`M${181 + gap},0 H${194 + gap} L${194 + gap},${h + 20} Q${193 + gap},${h + 36} ${187 + gap},${h + 40} Q${181 + gap},${h + 30} ${181 + gap},${h + 14}Z`, BONE, BONED);
    if (hl) o += `<rect x="175" y="${h - 30}" width="${12 + gap}" height="42" rx="5" fill="${KO}" opacity=".35"/>`;
    o += `<g transform="rotate(${tilt} 165 ${h + 58}) translate(${tr} 0)">` + P(`M147,${h + 28} H184 Q190,${h + 44} 182,${h + 54} H150 Q142,${h + 44} 147,${h + 28}Z`, "#f3e7c3", BONED) + P(`M146,${h + 58} H186 Q192,${h + 76} 180,${h + 86} H152 Q142,${h + 76} 146,${h + 58}Z`, "#efe0b4", BONED) + `</g></g>`;
    return o; };

  // ===== Step-down (et one leg squat, single leg squat sur step) =====
  { const ped = (bad) => { const a = bad ? { n: { sh: [147, 52], wr: [143, 92], hp: [155, 100], kn: [168, 128], an: [155, 153] }, f: { sh: [177, 48], wr: [181, 90], hp: [167, 106], kn: [172, 134], an: [170, 172] }, neck: [152, 46], head: [148, 31] } :
        { n: { sh: [145, 47], wr: [141, 88], hp: [154, 96], kn: [155, 126], an: [155, 153] }, f: { sh: [175, 47], wr: [179, 88], hp: [166, 96], kn: [167, 128], an: [168, 172] }, neck: [160, 42], head: [160, 27] };
      const p = Object.assign({ kind: "pat", front: true }, a);
      return svg(step(112, 186, 94, 33) + person(p) + (bad ? dash([155, 100], [155, 153], KO) + dash([155, 100], [168, 128], KO) + lab(214, 120, "valgus dynamique", KO, "start", 8) + lab(214, 62, "tronc incliné", KO, "start", 8) + lab(214, 92, "bassin qui chute", KO, "start", 8) + arr([160, 100], [160, 112], KO)
        : dash([155, 100], [155, 153], OK) + lab(214, 120, "genou dans l'axe", OK, "start", 8) + lab(214, 92, "bassin horizontal", OK, "start", 8) + lab(214, 62, "tronc droit", OK, "start", 8)), bad ? "Vue de face : mauvais contrôle" : "Vue de face : bon contrôle"); };
    const sd = svg(step(100, 186, 90, 33) + person({ kind: "pat", neck: [148, 44], head: [152, 29], look: [1, 0], facing: 1, n: { sh: [148, 49], wr: [140, 78], elS: 1, hp: [150, 98], kn: [160, 126], an: [150, 153] }, f: { sh: [146, 50], wr: [138, 80], elS: 1, hp: [148, 98], kn: [152, 130], an: [174, 164] } }) +
      arr([196, 130], [196, 158]) + lab(204, 138, "l'autre talon descend", GREY, "start", 7.5) + mark(160, 126, "genou", 22, -12) + mark(150, 98, "bassin", -26, -10), "Vue de côté : sur la marche");
    S["msp:stepdown"] = { views: [[sd, "Debout sur une marche sur le MI testé, descendre lentement l'autre talon vers le sol puis remonter ; on observe le genou, la hanche, le bassin, le tronc."], [ped(false), "Vue de face : repères à observer."]],
      res: [["A", ped(false)], ["B", ped(true)]],
      q: Q("Que conclus-tu ?", ["A : pas de valgus dynamique, bassin et tronc stables", "B : valgus dynamique du genou, chute du bassin, inclinaison du tronc = déficit de contrôle (hanche, quadriceps) : SFP, LCA"], ["Sauter 3 fois le plus loin possible sur une jambe (c'est un hop test)", "Rester 30 s en unipodal yeux fermés (c'est un test d'équilibre)"], 1),
      tip: "Test fonctionnel (cas 2). One leg squat : tenir 45 s, douleur ; step-down : petites flexions sur une marche (tape sur la rotule et en regard du 2e métatarsien), valgus, bassin, tronc, bras. Single leg squat sur step : mains sur les hanches, descendre jusqu'à toucher le sol du talon de l'autre jambe ; on compte les erreurs.", msp: ["stepdown", "ols", "sp_slsq"] }; }

  // ===== Test de Frick (rotation externe) =====
  { const pt = pose.sit({ seat: [140, 132], dir: 1, y: 186, kind: "pat" });
    const sitP = merge(pt, { n: { hp: [140, 132], kn: [182, 130], an: [186, 168], wr: [150, 128] }, f: { hp: [138, 131], kn: [180, 128], an: [184, 166], wr: [150, 126] } });
    const kb = merge(pose.sit({ seat: [262, 150], dir: -1, kind: "kine", y: 186 }), { n: { kn: [222, 150], an: [224, 184], wr: [196, 166], sh: [262, 94] }, f: { wr: [200, 150] } });
    const side = svg(tableSide(0, 190, 138) + person(sitP) + stoolK() + person(kb) + arr([190, 176], [182, 156], KO) + rotArrow([188, 170], 14, 20, 160) + lab(150, 70, "flexion dorsale + rotation externe forcées", KO, "start", 7.5) + lab(14, 100, "genou à 90°", BLUE, "start", 7.5), "Vue de côté");
    const fr = (pain) => svg(ankleFr({ x: 150, y: 14, s: .9, hl: pain, tall: 90 }) + mark(184, 110, "syndesmose", 30, -16) + rotArrow([100, 166], 16, 30, 190) + lab(40, 180, "rotation externe", KO, "start", 7.5) + (pain ? bolt(200, 112, 1.2) + lab(214, 150, "douleur", KO, "start", 8.5) : lab(214, 150, "pas de douleur", OK, "start", 8.5)), "Cheville vue de face");
    S["msp:frick"] = { views: [[side, "Genou fléchi à 90°, flexion dorsale et rotation externe forcées de la cheville (variante en charge)."]],
      res: [["A", fr(false)], ["B", fr(true)]],
      q: Q("Que conclus-tu ?", ["A : négatif", "B : positif : douleur au niveau de la syndesmose, entorse de la syndesmose (« entorse haute »)"], ["Compression haute du tibia et de la fibula (squeeze test)", "Tiroir antérieur de cheville"], 1),
      tip: "Frick : Se 30 à 71 %, Sp 85 % : plutôt spécifique.", msp: ["frick"] }; }
  function stoolK() { return `<rect x="238" y="150" width="44" height="8" rx="4" fill="#5a6b7f"/><rect x="257" y="158" width="6" height="26" fill="#3e4a59"/>`; }

  // ===== Squeeze test =====
  { const v = (pain) => svg(ankleFr({ x: 160, y: 18, s: .85, hl: pain, tall: 100, gap: pain ? 8 : 4 }) + palm([122, 62], 0) + palm([198, 62], 180) + arr([84, 62], [108, 62]) + arr([236, 62], [212, 62]) + lab(160, 40, "tiers moyen de la jambe", GREY, "middle", 7.5) + mark(196, 122, "syndesmose", 36, 0) + arr([172, 132], [166, 132], BLUE) + arr([186, 132], [192, 132], BLUE) + lab(160, 188, pain ? "douleur distale" : "pas de douleur", pain ? KO : OK, "middle", 8.5) + (pain ? bolt(200, 100, 1.1) : ""), "Jambe vue de face");
    const dd = svg(scene(kine(214, [160, 124], [172, 122]), tableSide() + person(merge(pose.supine({ hip: [112, 128] }), { n: { hp: [112, 128], an: [190, 134] }, f: { hp: [112, 132], an: [192, 137] } })) + lab(166, 160, "compression à mi-jambe", KO, "middle", 7.5)), "Vue de côté");
    S["msp:squeeze"] = { views: [[dd, "Compression du tibia et de la fibula au tiers moyen de la jambe : cela écarte les deux os en distal."], [v(false), "Vue de face : les deux mains compriment la jambe, à mi-hauteur."]],
      res: [["A", v(false)], ["B", v(true)]],
      q: Q("Que conclus-tu ?", ["A : négatif (mais il n'exclut pas : peu sensible)", "B : positif : douleur à la syndesmose, lésion ligamentaire de la syndesmose"], ["Flexion dorsale et rotation externe forcées (Frick)", "Talon frappé vers le haut (choc talien)"], 2),
      tip: "Squeeze : Se 30 %, Sp 88 à 93,5 %. Spécifique, peu sensible : positif = INCLURE ; négatif n'exclut pas.", msp: ["squeeze"] }; }

  // ===== Cotton / crossed-leg =====
  { const cr = svg(`<rect x="90" y="138" width="80" height="8" rx="3" fill="#c9a27a" stroke="#8c6a48"/><rect x="96" y="146" width="5" height="40" fill="#8c6a48"/><rect x="160" y="146" width="5" height="40" fill="#8c6a48"/>` +
      person({ kind: "pat", neck: [112, 74], head: [114, 59], look: [1, 0], facing: 1, n: { sh: [112, 80], wr: [140, 104], elS: 1, hp: [118, 132], kn: [160, 110], an: [196, 128] }, f: { sh: [110, 81], wr: [138, 108], elS: 1, hp: [116, 132], kn: [162, 134], an: [166, 176] } }) +
      arr([176, 100], [182, 118]) + lab(190, 96, "appui sur la jambe croisée", KO, "start", 7.5) + mark(188, 122, "tiers moyen / distal", 20, 30), "Crossed-leg test : vue de côté");
    const t = (tr, hl, txt, col) => svg(ankleFr({ x: 150, y: 14, s: .9, tr, hl }) + (tr ? arr([120, 150], [170, 150]) + arr([180, 150], [130, 150]) : "") + lab(20, 190, txt, col, "start", 8.5), "Cotton : cheville de face");
    S["msp:cotton"] = { views: [[cr, "Crossed-leg : assis, le patient croise la jambe blessée sur l'autre, appui à la jonction tiers moyen / tiers distal."], [t(0, false, "", OK), "Cotton : translation médio-latérale du talus comparée au côté sain."]],
      res: [["A", t(0, false, "translation comparable au côté sain", OK)], ["B", t(9, true, "translation plus grande, douleur à la syndesmose", KO)]],
      q: Q("Que conclus-tu ?", ["A : négatif", "B : positif : translation plus grande que du côté sain, douleur à la syndesmose : instabilité de la syndesmose"], ["Inversion forcée", "Flexion dorsale en charge, genou vers le mur (test de fente)"], 1),
      tip: "Complète Frick et squeeze. Translation de la fibula : course antéro-postérieure excessive.", msp: ["cotton"] }; }

  // ---------- parcours au sol (vue de dessus) ----------
  const gym = (inner, label) => svg(`<rect x="8" y="26" width="304" height="166" rx="8" fill="#eaf0e2" stroke="#b9c7a8" stroke-width="1.4"/>` + inner, label);
  const cone = (x, y, c = "#ff9a3c") => `<polygon points="${x},${y - 7} ${x + 6},${y + 5} ${x - 6},${y + 5}" fill="${c}" stroke="#c4631a" stroke-width="1"/>`;
  const fp = (x, y, deg = 0, c = SK) => `<g transform="translate(${x} ${y}) rotate(${deg})"><ellipse rx="9" ry="4.2" fill="${c}" stroke="${SKD}" stroke-width="1"/></g>`;
  const tape = (a, b, c = "#3b6fb8") => P(`M${a[0]},${a[1]} L${b[0]},${b[1]}`, "none", c, 2.4);
  const pathD = (pts, c = KO) => P("M" + pts.map(p => p.join(",")).join(" L"), "none", c, 1.8, `stroke-dasharray="4 3" marker-end="url(#kah)"`);

  // ===== SEBT / Y-balance =====
  { const star = (k, side, txt, col) => { const o = [160, 118], a = pol(o, 74 * k, -90), m = pol(o, 66 * k, 150), l = pol(o, 66 * k, 30);
      return gym(tape(o, a) + tape(o, m) + tape(o, l) + fp(o[0], o[1], -90) + fp(a[0], a[1], -90, SKS) + fp(m[0], m[1], -30, SKS) + fp(l[0], l[1], -150, SKS) +
        lab(a[0] + 8, a[1] - 4, "antérieure", GREY, "start", 7.5) + lab(m[0] - 4, m[1] + 12, "postéro-médiale", GREY, "end", 7.5) + lab(l[0] + 4, l[1] + 12, "postéro-latérale", GREY, "start", 7.5) + lab(o[0] + 12, o[1] + 4, "appui unipodal (MI droit)", GREY, "start", 7) + lab(160, 188, txt, col, "middle", 8.5), side); };
    const sd = svg(floor + person({ kind: "pat", neck: [166, 56], head: [175, 44], look: [1, 0], facing: 1, n: { sh: [164, 62], wr: [152, 100], elS: -1, hp: [140, 108], kn: [146, 148], an: [140, 183] }, f: { sh: [162, 62], wr: [150, 98], elS: -1, hp: [138, 108], kn: [172, 140], an: [200, 170] } }) +
      arr([204, 150], [232, 150]) + lab(240, 154, "atteindre le plus loin", KO, "start", 7.5) + mark(150, 104, "mains sur les hanches", -12, -24), "Vue de côté : direction antérieure");
    S["msp:sebt"] = { views: [[star(1, "Vue de dessus : les 3 directions", "", OK), "Pieds nus, en unipodal au centre, mains sur les hanches : atteindre le plus loin possible avec l'autre pied dans chaque direction sans poser le pied, puis revenir."], [sd, "Version simplifiée : 3 directions (antérieure, postéro-médiale, postéro-latérale). 4 essais d'entraînement, puis 3 essais mesurés (moyenne)."]],
      res: [["A", star(1, "Côté sain", "distances de référence", OK)], ["B", star(.6, "Côté atteint", "distances plus faibles que du côté sain", KO)]],
      q: Q("Que conclus-tu ?", ["A : distances comparables au côté sain, bon contrôle postural dynamique", "B : distances plus faibles que du côté sain = déficit de contrôle postural dynamique (instabilité chronique, LCA, SFP…)", "La distance est NORMALISÉE à la longueur du MI (en % de la longueur)"], ["Sauter 10 fois entre deux lignes à 30 cm (side hop)", "Marcher en tandem sur 3 m"], 0),
      tip: "Un score composite bas est associé à un risque de blessure plus élevé (basketteuses : 6 fois plus de blessures). Fiable, valide, sensible au traitement (Gribble 2012). La flexion dorsale de cheville influence l'atteinte antérieure.", msp: ["sebt"] }; }

  // ===== Side hop =====
  { const top = gym(tape([130, 34], [130, 184]) + tape([190, 34], [190, 184]) + dash([130, 60], [190, 60], GREY) + lab(160, 54, "30 cm", GREY, "middle", 8) + fp(112, 110, -90) + fp(208, 140, -90) + pathD([[116, 100], [190, 90], [210, 130]]) + lab(160, 176, "10 sauts unipodaux latéraux, chronométrés", GREY, "middle", 8), "Vue de dessus");
    const fr = svg(floor + tape([120, 184], [120, 184]) + `<rect x="118" y="184" width="3" height="3" fill="#3b6fb8"/>` + `<rect x="196" y="184" width="3" height="3" fill="#3b6fb8"/>` + person({ kind: "pat", front: true, neck: [160, 56], head: [160, 41], n: { sh: [146, 61], wr: [140, 100], hp: [154, 110], kn: [154, 146], an: [154, 170] }, f: { sh: [174, 61], wr: [180, 100], hp: [166, 110], kn: [168, 140], an: [170, 154] } }) + arr([172, 176], [204, 176]) + lab(160, 196, "saut d'une marque à l'autre", GREY, "middle", 7.5), "Vue de face : en l'air");
    S["msp:sidehop"] = { views: [[top, "10 sauts unipodaux latéraux entre deux marques séparées de 30 cm, chronométrés ; comparer au côté sain."], [fr, "Test de retour au sport (avec SEBT, Ankle-GO)."]],
      q: Q("Que conclus-tu ?", ["Différence > 30 % entre les côtés : pas de retour à la course", "On vise 10 % de différence pour un retour sur le terrain", "Il évalue l'aptitude au retour au sport de la cheville"], ["Atteindre le plus loin possible dans 3 directions (SEBT)", "Courir 6 minutes"], 1),
      tip: "Ta fiche OTR : différence > 30 % = pas de retour à la course ; vise 10 % pour un retour sur le terrain.", msp: ["sidehop"] }; }

  // ===== Hop test et triple hop =====
  { const lane = (n, lbl) => { let o = tape([40, 34], [40, 184], "#c0306a") + lab(40, 30, "ligne de départ", GREY, "middle", 7.5) + fp(34, 110, 0); let xs = n === 1 ? [150] : [100, 160, 220], p = [[40, 110]];
      xs.forEach((x, i) => { o += fp(x, 110 + (i % 2) * 4, 0, SKS); p.push([x, 110]); }); const last = xs[xs.length - 1];
      return gym(o + pathD(p) + dash([40, 150], [last, 150], BLUE) + `<g>${T((40 + last) / 2, 146, "distance mesurée", 8, BLUE)}</g>` + lab(160, 184, lbl, GREY, "middle", 8), n === 1 ? "Hop test : 1 saut" : "Triple hop : 3 sauts"); };
    S["msp:hop"] = { views: [[lane(1, "pointe du pied sur la ligne, réception tenue 3 s"), "En unipodal, pointe du pied sur la ligne : 1 saut (hop) en avant ; maintenir l'équilibre 3 s à la réception."], [lane(3, "3 sauts enchaînés, réception tenue 3 s"), "Triple hop : 3 sauts en avant ; 3 essais, comparer gauche et droite."]],
      q: Q("Que conclus-tu ?", ["Différence < 30 % : retour à la course validé", "On compare la distance entre le côté gauche et le côté droit (3 essais)"], ["10 sauts latéraux entre deux marques à 30 cm (side hop)", "Parcours en 8 sur une jambe"], 1),
      tip: "Test de retour au sport : différence < 30 % : retour à la course validé (CR 20/02/2025).", msp: ["hop"] }; }

  // ===== Crossover hop =====
  { const v = gym(tape([160, 34], [160, 184], "#3b6fb8") + lab(160, 30, "bande", GREY, "middle", 7.5) + tape([30, 34], [30, 184], "#c0306a") + fp(24, 112, 0) + fp(95, 90, 0, SKS) + fp(165, 134, 0, SKS) + fp(235, 90, 0, SKS) + pathD([[30, 112], [95, 90], [165, 134], [235, 90]]) + lab(160, 184, "3 sauts en croisant la bande, distance mesurée", GREY, "middle", 8), "Vue de dessus");
    S["msp:sp_crossover"] = { views: [[v, "Sur une jambe, sauter 3 fois en avant de part et d'autre d'une bande (en la croisant) ; mesurer la distance atteinte ; comparer gauche et droite."]],
      q: Q("Que conclus-tu ?", ["Asymétrie au-delà de 30 % : pas de course ; viser 10 % pour le terrain (CR 20/02/2025)", "LSI ≥ 90 % visé dans les fiches 2026"], ["10 sauts latéraux chronométrés entre deux lignes à 30 cm", "1 saut en avant, réception tenue 3 s", "Parcours en 8 autour de deux cônes"], 0),
      tip: "Fait partie des sauts unipodaux de retour au sport (single, triple, crossover hop) cités pour le syndrome des loges.", msp: ["sp_crossover"] }; }

  // ===== Test en 8 à cloche-pied =====
  { const v = gym(cone(100, 110) + cone(220, 110) + `<path d="M100,110 C100,60 220,60 220,110 C220,160 100,160 100,110" fill="none" stroke="${KO}" stroke-width="1.8" stroke-dasharray="4 3"/>` + `<path d="M100,110 C100,60 220,160 220,110" fill="none" stroke="${KO}" stroke-width="0"/>` + `<path d="M104,88 C150,60 190,140 216,132 M216,88 C190,60 150,140 104,132" fill="none" stroke="${KO}" stroke-width="1.8" stroke-dasharray="4 3"/>` + dash([100, 170], [220, 170], BLUE) + lab(160, 166, "5 m", BLUE, "middle", 8) + lab(160, 186, "2 tours, sur une jambe, le plus vite possible", GREY, "middle", 8), "Vue de dessus");
    S["msp:eight"] = { views: [[v, "Pieds nus, parcours en 8 autour de 2 cônes à 5 m, sur une jambe, 2 tours, le plus vite possible ; 2 essais, on garde le meilleur temps."]],
      q: Q("Que conclus-tu ?", ["Temps nettement plus long du côté atteint = déficit fonctionnel de cheville", "On compare le temps des deux côtés (meilleur de 2 essais)"], ["1 saut en avant, réception 3 s (hop test)", "Atteinte maximale dans 3 directions (SEBT)"], 0),
      tip: "Agilité unipodale : test de retour au sport.", msp: ["eight"] }; }

  // ===== Illinois agility test =====
  { const v = gym(tape([30, 34], [30, 184], "#c0306a") + lab(30, 30, "départ", GREY, "middle", 7.5) + cone(110, 70) + cone(110, 110) + cone(110, 150) + cone(210, 70) + cone(210, 110) + cone(210, 150) + `<rect x="18" y="96" width="30" height="12" rx="6" fill="${TEE}"/>` + lab(33, 124, "départ allongé", GREY, "middle", 7) + `<path d="M50,100 L270,100 L270,50 L110,50 M110,50 L110,90 L110,130 L210,130 L210,70 L110,70 L110,150 L270,150 L270,100" fill="none" stroke="${KO}" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#kah)"/>` + lab(160, 184, "slalom entre les plots", GREY, "middle", 8), "Vue de dessus (schéma)");
    S["msp:illinois"] = { views: [[v, "Départ allongé, parcours chronométré avec slalom entre des plots (normes hommes / femmes) ; à comparer au patient lui-même (intéressant en début de saison)."]],
      q: Q("Que conclus-tu ?", ["Temps moins bon que la valeur de référence du patient : aptitude au terrain non atteinte", "Test d'agilité et de vitesse pour prévoir le retour sur le terrain"], ["Sauts unipodaux latéraux (side hop)", "Test de force en rotation externe"], 1),
      tip: "Test de retour au sport (CR sport 2026 et 2025). Schéma indicatif : la fiche ne donne pas les distances du parcours.", msp: ["illinois"] }; }

  // ---------- pied / cheville en gros plan (vue de côté, orteils à droite) ----------
  const footCU = (ank = [90, 108], z = 1.8, leg = true) => (leg ? cap([ank[0] - 10, 0], ank, 38, 30, SK) : "") + footShape(ank, [1, 0], [0, 1], z);

  // ===== Règles d'Ottawa =====
  { const a = [120, 110], z = 1.9, lat = svg(footCU(a, z) + `<rect x="${a[0] - 26}" y="${a[1] - 52}" width="9" height="62" rx="4" fill="${KO}" opacity=".35"/>` + C(a[0] - 2, a[1] - 2, 7, "none", PINK, 1.6) + mark(a[0] - 22, a[1] - 40, "bord postérieur / pointe de la malléole (6 cm)", 14, -16, PINK) + C(a[0] + 84, a[1] + 12, 5, KO) + mark(a[0] + 84, a[1] + 12, "base du 5e métatarsien", -10, 34, PINK), "Vue latérale du pied");
    const med = svg(footCU(a, z) + `<rect x="${a[0] - 26}" y="${a[1] - 52}" width="9" height="62" rx="4" fill="${KO}" opacity=".35"/>` + C(a[0] + 32, a[1] + 4, 6, KO, "#fff", 1.2) + mark(a[0] + 32, a[1] + 4, "naviculaire", 10, -34, PINK) + mark(a[0] - 22, a[1] - 40, "malléole médiale (6 derniers cm)", 14, -16, PINK), "Vue médiale du pied");
    const pas = gym([60, 105, 150, 195].map((x, i) => fp(x + 24, 80 + (i % 2) * 40, 0, i % 2 ? SKS : SK) + lab(x + 24, 98 + (i % 2) * 40 + (i % 2 ? 14 : -26), String(i + 1), BLUE, "middle", 10)).join("") + lab(160, 180, "immédiatement ET aux urgences : 4 pas ?", GREY, "middle", 8), "Incapacité de faire 4 pas");
    S["msp:ottawa"] = { views: [[lat, "Douleur de la zone malléolaire + sensibilité osseuse au bord postérieur ou à la pointe d'une malléole (6 derniers cm), ou à la base du 5e métatarsien."], [med, "Ou au naviculaire."], [pas, "Ou incapacité de faire 4 pas (immédiatement et aux urgences)."]],
      q: Q("Que conclus-tu ?", ["Un critère présent : radiographie (recherche d'une fracture de cheville / médio-pied)", "Aucun critère : radio inutile (outil d'EXCLUSION, très sensible)"], ["Compression haute tibia-fibula (squeeze test)", "Mesure de la flexion dorsale en charge"], 0),
      tip: "Outil d'EXCLUSION (très sensible) : aucun critère = radio inutile. Ta fiche OTR : à faire si le trauma est récent.", msp: ["ottawa"] }; }

  // ===== Windlass test =====
  { const a = [80, 106], z = 1.9; const v = (pain) => { const toeUp = pain ? -34 : -30; return svg(cap([a[0] - 10, 0], a, 38, 30, SK) + footShape(a, [1, 0], [0, 1], z) +
        `<g transform="rotate(${toeUp} ${a[0] + 74} ${a[1] + 22})">` + P(`M${a[0] + 74},${a[1] + 14} h28 q8,2 6,8 q-2,5 -8,5 h-26z`, SK, SKD) + `</g>` +
        P(`M${a[0] - 14},${a[1] + 28} Q${a[0] + 36},${a[1] + 36} ${a[0] + 76},${a[1] + 30} L${a[0] + 96},${a[1] + 4}`, "none", KO, 2.2, 'stroke-dasharray="4 3"') + lab(a[0] + 30, a[1] + 54, "aponévrose plantaire en tension", KO, "middle", 7.5) +
        arr([a[0] + 108, a[1] + 36], [a[0] + 124, a[1] - 4]) + lab(a[0] + 130, a[1] + 40, "extension passive de l'hallux", KO, "middle", 7.5) +
        (pain ? bolt(a[0] - 8, a[1] + 26, 1.2) + lab(40, 190, "douleur au talon / à l'insertion de l'aponévrose", KO, "start", 8) : lab(40, 190, "pas de douleur", OK, "start", 8)), "Vue de côté (pied droit)"); };
    S["msp:windlass"] = { views: [[v(false), "Extension passive de l'hallux (en charge ou en décharge), qui met l'aponévrose plantaire en tension."]], res: [["A", v(false)], ["B", v(true)]],
      q: Q("Que conclus-tu ?", ["A : négatif", "B : positif : reproduction de la douleur au talon / à l'insertion de l'aponévrose = fasciite plantaire"], ["Compression latérale du calcanéum", "Percussion du nerf tibial derrière la malléole médiale"], 1),
      tip: "Recommandé parmi les mesures cliniques (CPG 2008, repris en 2014).", msp: ["windlass"] }; }

  // ===== Talar tilt test =====
  { const v = (tilt, txt, col) => svg(ankleFr({ x: 150, y: 14, s: .9, tilt, tall: 90 }) + palm([100, 52], 0) + lab(70, 48, "stabilise le tibia", GREY, "end", 7) + (tilt ? P("M171,118 L196,118 L196,130Z", "#8fc4f5", BLUE, 1) + lab(214, 134, "bâillement latéral", KO, "start", 7.5) : "") + rotArrow([150, 176], 20, 200, 340) + lab(150, 160, "inversion (varus)", KO, "middle", 7.5) + lab(20, 192, txt, col, "start", 8.5), "Cheville vue de face");
    S["msp:talartilt"] = { views: [[v(0, "", OK), "Le kiné stabilise le tibia et imprime une inversion (varus) du talus/calcanéum, cheville en position neutre ; comparer avec l'autre côté."]],
      res: [["A", v(0, "bâillement comparable au côté sain", OK)], ["B", v(12, "bâillement latéral augmenté et/ou douleur", KO)]],
      q: Q("Que conclus-tu ?", ["A : négatif", "B : positif : bâillement latéral augmenté et/ou douleur = lésion du LCF (± talo-fibulaire antérieur)"], ["Flexion dorsale + rotation externe (Frick)", "Impact ferme du talus dans la mortaise (choc talien)"], 1),
      tip: "Test clinique (CR du 26/09/2024). Atteinte du ligament calcanéo-fibulaire (LCF).", msp: ["talartilt"] }; }

  // ===== Choc talien =====
  { const v = (pain) => svg(cap([10, 96], [150, 96], 40, 30, SK) + footShape([150, 96], [0, -1], [1, 0], 1.7) + palm([196, 100], 180) + arr([240, 100], [214, 100]) + lab(236, 124, "impact ferme du talus dans la mortaise", KO, "middle", 7.5) + lab(70, 60, "jambe", GREY, "middle", 7.5) +
      (pain ? bolt(148, 80, 1.2) + lab(20, 190, "douleur ou appréhension", KO, "start", 8.5) : lab(20, 190, "ni douleur ni appréhension", OK, "start", 8.5)), "Vue de côté (jambe tenue)");
    S["msp:choc"] = { views: [[v(false), "Impact ferme du talus dans la mortaise (vers le haut)."]], res: [["A", v(false)], ["B", v(true)]],
      q: Q("Que conclus-tu ?", ["A : négatif", "B : positif : douleur ou appréhension = atteinte talo-crurale / syndesmose"], ["Inversion forcée (talar tilt)", "Compression au tiers moyen de la jambe (squeeze)"], 1),
      tip: "Test de provocation (cas du 26/09 : « plus impressionnant que douloureux »).", msp: ["choc"] }; }

  // ===== Fente en charge (genou au mur) =====
  { const v = svg(`<rect x="272" y="0" width="48" height="186" fill="#e9e4f5"/>` + floor + person({ kind: "pat", neck: [244, 62], head: [252, 49], look: [1, 0], facing: 1, n: { sh: [244, 68], wr: [266, 100], elS: -1, hp: [232, 120], kn: [266, 148], an: [236, 180], toe: [252, 181] }, f: { sh: [242, 68], wr: [264, 98], elS: -1, hp: [230, 120], kn: [190, 150], an: [160, 180] } }) +
      dash([252, 176], [272, 176], BLUE) + lab(232, 196, "distance orteil-mur (cm)", BLUE, "middle", 7.5) + lab(130, 120, "on recule le pied jusqu'à la limite", GREY, "middle", 7.5) + mark(236, 180, "talon au sol", -20, 4) + mark(266, 148, "genou au mur", -26, -14), "Vue de côté");
    S["msp:lunge"] = { views: [[v, "Debout en fente face au mur, le patient amène le genou au mur sans décoller le talon ; on recule le pied jusqu'à la limite ; distance orteil-mur (cm) comparée à l'autre côté."]],
      q: Q("Que conclus-tu ?", ["Déficit par rapport au côté sain : déficit de flexion dorsale (entorse, tendinopathie, fasciite)", "On mesure la distance orteil-mur en cm et on compare les deux côtés"], ["Mesure goniométrique de la flexion plantaire en décubitus", "Sauts latéraux chronométrés", "Squat unipodal sur une marche"], 0),
      tip: "Mesure de la flexion dorsale en charge (cas J4 : 3 cm ; tendinopathie achilléenne : déficit à droite). La flexion dorsale influence l'atteinte antérieure du SEBT.", msp: ["lunge"] }; }

  // ===== Test de Killy (la chaise) =====
  { const v = svg(`<rect x="0" y="0" width="60" height="186" fill="#e9e4f5"/>` + floor + person({ kind: "pat", neck: [72, 78], head: [74, 64], look: [1, 0], facing: 1, n: { sh: [72, 84], wr: [110, 128], elS: -1, hp: [76, 136], kn: [122, 136], an: [124, 182] }, f: { sh: [70, 85], wr: [108, 126], elS: -1, hp: [74, 136], kn: [120, 134], an: [122, 181] } }) + angle([76, 136], 20, -90, 0, "90°") + angle([122, 136], 16, 90, 180, "90°") + lab(200, 80, "chronomètre : tenir le plus longtemps possible", GREY, "middle", 8) + `<circle cx="200" cy="112" r="16" fill="#fff" stroke="${GREY}" stroke-width="2"/><path d="M200,112 V102 M200,112 l8,4" stroke="${KO}" stroke-width="2"/>`, "Vue de côté");
    S["msp:killy"] = { views: [[v, "Dos au mur, genoux et hanches à 90°, tenir le plus longtemps possible (chronomètre)."]],
      q: Q("Que conclus-tu ?", ["Temps faible / douleur = déficit d'endurance du quadriceps", "On note le temps tenu"], ["Sauter le plus loin possible", "Pont fessier unipodal", "Extension de genou contre résistance maximale"], 0),
      tip: "Mesure (entorse du LLI : l'endurance est plus intéressante que le testing).", msp: ["killy"] }; }

  // ---------- personnage unipodal (vue de côté) ----------
  // x : position, y0 : sol ; up : hauteur du talon décollé ; air : décollage ; mood
  const oneLeg = ({ x = 150, y0 = 184, up = 0, air = 0, mood = "", lean = 0 } = {}) => { const hy = y0 - 76 - up - air, nk = [x + lean, hy - 52], sh = [nk[0], nk[1] + 5];
    return person({ kind: "pat", neck: nk, head: [nk[0] + 4 + lean * .3, nk[1] - 14], look: [1, 0], facing: 1, mood, n: { sh, wr: [x + 10, hy - 12], elS: -1, hp: [x, hy], kn: [x + 3, hy + 38], an: [x + 2, y0 - 12 * (up ? 1 : 0) - air - 2], toe: up ? [x + 18, y0 - air] : undefined },
      f: { sh: add(sh, [-2, 1]), wr: [x + 8, hy - 12], elS: -1, hp: [x - 2, hy], kn: [x - 10, hy + 34], an: [x - 36, hy + 54] } }); };

  // ===== Palpation du bord postéro-médial du tibia (règle des 5 cm) =====
  { const leg = (zone, txt, col, ex = "") => svg(cap([30, 108], [250, 100], 44, 30, SK) + P("M30,124 L250,112", "none", BONED, 2) + `<rect x="${zone[0]}" y="104" width="${zone[1] - zone[0]}" height="16" rx="7" fill="${col}" opacity=".45"/>` + ex + mark(60, 124, "bord postéro-médial du tibia", 10, 34, PINK) + lab(160, 186, txt, col, "middle", 8.5), "Jambe vue de dedans");
    const v1 = leg([120, 160], "", GREY, `<g>${tape([120, 70], [160, 70], BLUE)}</g>` + lab(140, 64, "5 cm", BLUE, "middle", 8) + palm([180, 80], 90) + arr([196, 70], [226, 70]) + lab(230, 60, "tiers moyen et distal", GREY, "middle", 7.5));
    S["msp:sp_palpmtss"] = { views: [[v1, "Palper le bord postéro-médial du tibia sur toute sa longueur, surtout aux tiers moyen et distal, et mesurer la longueur de la zone qui reproduit la douleur connue ; comparer à l'autre jambe."]],
      res: [["A", leg([100, 200], "douleur diffuse, 5 cm ou plus : MTSS", KO, tape([100, 70], [200, 70], KO) + lab(150, 64, "≥ 5 cm", KO, "middle", 8))], ["B", leg([150, 164], "point très localisé (< 5 cm) : fracture de fatigue ?", KO, bolt(157, 100, 1.2) + lab(157, 64, "< 5 cm", KO, "middle", 8))]],
      q: Q("Que conclus-tu ?", ["A : douleur diffuse sur 5 cm ou plus = MTSS", "B : point très localisé (moins de 5 cm) = fracture de fatigue ? → médecin", "Une fracture peut aussi donner une zone jusqu'à 10 cm : dans le doute, médecin (Milgrom 2021)"], ["Percuter le talon vers le haut, genou tendu, et noter la douleur au tiers proximal", "Comprimer le tibia et la fibula au tiers moyen de la jambe", "Palper uniquement la crête tibiale antérieure sur 2 cm"], 1),
      tip: "Test le plus important de l'examen. Notes de Lise : ne pas commencer par la palpation (on recrée tout de suite la douleur).", msp: ["sp_palpmtss"] }; }

  // ===== Sauts unipodaux sur place (hop test d'impact) =====
  { const v = (air, mood, txt, col, ex = "") => svg(floor + oneLeg({ x: 150, air, mood }) + ex + lab(20, 190, txt, col, "start", 8.5), "Vue de côté");
    const eva = `<rect x="226" y="40" width="70" height="10" rx="5" fill="#e8eef6" stroke="${GREY}"/>` + lab(261, 36, "EVA", GREY, "middle", 7.5);
    S["msp:sp_hopimpact"] = { views: [[v(0, "", "", GREY, eva + lab(250, 70, "nombre de sauts avant la douleur", GREY, "middle", 7)), "Sauter sur place sur une jambe (côté sain puis atteint) ; noter l'EVA et le nombre de sauts avant la douleur ; observer aussi l'axe du genou."]],
      res: [["A", v(14, "", "", OK, arr([190, 150], [190, 120], BLUE) + lab(20, 190, "", OK) + lab(40, 190, "saut possible (ex. EVA 3/10) : MTSS probable", OK, "start", 8))], ["B", v(0, "aie", "", KO, bolt(160, 148, 1.2) + lab(40, 190, "saut impossible : fracture de fatigue ?", KO, "start", 8))]],
      q: Q("Que conclus-tu ?", ["A : saut possible = MTSS probable", "B : saut impossible = fracture de fatigue ? → arrêt des impacts et médecin", "Ce n'est PAS un test diagnostique : il mesure la tolérance à l'impact"], ["Trois sauts en avant le plus loin possible, réception tenue 3 s", "Dix sauts latéraux chronométrés entre deux lignes à 30 cm"], 2),
      tip: "Sauts unipodaux indolores = porte d'entrée vers la course. Chez un gros sportif, on peut aller directement aux sauts unipodaux (Lise).", msp: ["sp_hopimpact"] }; }

  // ===== Heel raise test unipodal =====
  { const v = (up, txt, ex = "") => svg(floor + oneLeg({ x: 150, up }) + ex + (txt ? lab(20, 190, txt, GREY, "start", 8.5) : ""), up ? "Montée sur la pointe" : "Départ");
    const cnt = (n, col) => `<rect x="206" y="60" width="70" height="40" rx="8" fill="#fff" stroke="${col}" stroke-width="2"/>` + T(241, 88, String(n), 22, col) + lab(241, 112, "répétitions", GREY, "middle", 7.5);
    S["msp:sp_heelraise"] = { views: [[v(0, "", lab(230, 80, "métronome", GREY, "middle", 8)), "Debout sur une jambe, montées sur la pointe du pied répétées au métronome (reproductible), jusqu'à la fatigue ou la douleur."], [v(16, "hauteur de talon symétrique", arr([190, 160], [190, 134], BLUE)), "Hauteur de talon symétrique ; comparer avec l'autre jambe."]],
      res: [["A", v(16, "côté sain", cnt(26, OK))], ["B", v(16, "côté atteint", cnt(14, KO))]],
      q: Q("Que conclus-tu ?", ["B : moins de répétitions que du côté sain = déficit d'endurance du mollet (ex. 14 contre 26)", "Nettement moins que l'autre côté (« ça brûle chez tout le monde au bout de 30-40 répétitions ») = faiblesse"], ["Allongé sur le ventre, compter les flexions plantaires contre la main du kiné en 10 s", "Debout sur deux pieds, rester 30 s sur les talons", "Mesurer la flexion dorsale genou au mur"], 0),
      tip: "Critère de progression (heel raise indolore avant les impacts) et de retour au sport. Comparer gauche / droite.", msp: ["sp_heelraise"] }; }

  // ===== Navicular drop =====
  { const nv = (d, txt, col) => { const a = [90, 112 + d], z = 1.9; return svg(`<rect x="0" y="${130 + 0}" width="0" height="0"/>` + cap([a[0] - 10, 0], a, 38, 30, SK) + footShape(a, [1, 0], [0, 1], z) + `<line x1="10" y1="${112 + 14 * z * .0 + 16 + 14 * 1.9 - 14 * 1.9 + 14 * 1.9 - 16 + 16}" x2="230" y2="${112 + 16 + 14 * 1.9 + 0}" stroke="#b9c7a8" stroke-width="2"/>` + C(a[0] + 30, a[1] + 4, 6, KO, "#fff", 1.2) + mark(a[0] + 30, a[1] + 4, "tubercule naviculaire", 30, -26, PINK) + dash([a[0] + 30, a[1] + 10], [a[0] + 30, 112 + 16 + 14 * 1.9], KO) + lab(20, 190, txt, col, "start", 8.5), "Vue de dedans"); };
    S["msp:sp_navdrop"] = { views: [[nv(0, "sans charge : hauteur du tubercule naviculaire", GREY), "On compare la hauteur du tubercule naviculaire sans charge et en charge."], [nv(10, "en charge : le tubercule descend", GREY), "Le cours le cite sans détailler la mesure."]],
      res: [["A", nv(5, "chute naviculaire faible", OK)], ["B", nv(16, "chute naviculaire augmentée : facteur de risque prouvé de MTSS", KO)]],
      q: Q("Que conclus-tu ?", ["B : chute naviculaire augmentée = facteur de risque prouvé de MTSS", "On compare la hauteur du tubercule naviculaire sans charge et en charge"], ["Extension passive de l'hallux en charge (windlass)", "Montées sur pointe au métronome"], 0),
      tip: "Bilan « si besoin » et de réévaluation (avec le WBLT).", msp: ["sp_navdrop"] }; }

  // ===== Test de Charlopain =====
  { const v = (pain) => svg(tableSide(0, 250, 138) + person({ kind: "pat", neck: [74, 82], head: [74, 68], look: [1, 0], facing: 1, n: { sh: [74, 88], wr: [100, 120], elS: -1, hp: [78, 132], kn: [118, 130], an: [158, 130], toe: [172, 124] }, f: { sh: [72, 88], wr: [98, 122], elS: -1, hp: [76, 133], kn: [116, 131], an: [156, 131], toe: [170, 126] } }) +
      `<rect x="122" y="116" width="34" height="8" rx="4" fill="${KO}" opacity=".4"/>` + mark(138, 118, "loge antérieure", -30, -20, PINK) + rotArrow([160, 128], 26, -60, -10) + rotArrow([160, 128], 26, 70, 20, BLUE) + lab(200, 56, "150 flexions dorsales / plantaires", GREY, "middle", 7.5) +
      (pain ? bolt(138, 110, 1.1) + lab(30, 190, "symptômes habituels reproduits (douleur, tension, paresthésies)", KO, "start", 8) : lab(30, 190, "symptômes non reproduits", OK, "start", 8)), "Vue de côté");
    S["msp:sp_charlopain"] = { views: [[v(false), "Le patient enchaîne 150 flexions dorsales / flexions plantaires de cheville ; on note si la douleur, la tension ou les paresthésies habituelles sont reproduites."]], res: [["A", v(false)], ["B", v(true)]],
      q: Q("Que conclus-tu ?", ["B : reproduction des symptômes habituels de la loge antérieure", "Le principe est de REPRODUIRE le symptôme, l'examen au repos étant normal"], ["Compression du tibia et de la fibula au tiers moyen", "Palpation du bord postéro-médial du tibia sur 5 cm", "Flexion dorsale passive genou tendu pendant 30 s"], 0),
      tip: "Test fonctionnel cité dans le diaporama (syndrome des loges, loge antérieure).", msp: ["sp_charlopain"] }; }

  // ===== Muscles intrinsèques du pied =====
  { // pied droit vu de dessus, orteils vers le haut ; o : { lift: indices d'orteils levés, spread, towel, vault }
    const footTop = (cx, cy, o = {}) => { const xs = [-15, -6, 2, 9, 16], rs = [6, 4, 3.8, 3.4, 3], sp = o.spread ? 1.5 : 1; let s = `<g transform="translate(${cx} ${cy})">`;
      if (o.towel) s += `<rect x="-34" y="-46" width="68" height="22" rx="4" fill="#f7c873" stroke="#c99a3e"/>` + arr([0, -50], [0, -28], BLUE);
      s += P("M-14,-18 Q-22,10 -10,34 Q0,42 10,34 Q20,10 16,-18Z", SK, SKD);
      xs.forEach((x, i) => { const lift = (o.lift || []).includes(i), xx = x * sp, yy = -22 - (i === 0 ? 4 : i === 4 ? -3 : 0) - (o.claw ? 0 : 0); s += C(xx, yy, rs[i], lift ? "#f6a96b" : SK, lift ? KO : SKD, lift ? 1.6 : 1) + (lift ? arr([xx, yy - 8], [xx, yy - 18]) : ""); });
      if (o.spread) s += arr([-18, -24], [-30, -24]) + arr([20, -24], [32, -24]);
      if (o.vault) s += P("M-10,10 Q0,0 12,10", "none", OK, 2) + arr([0, 22], [0, 14], OK);
      return s + "</g>"; };
    const panel = (k, t, o) => `<g transform="translate(${k * 106 + 4} 22)">` + `<rect x="0" y="0" width="104" height="150" rx="8" fill="#fff" stroke="#dde5ef"/>` + footTop(52, 86, o) + T(52, 142, t, 7.5, GREY) + `</g>`;
    const p1 = svg(panel(0, "1. gratter l'essuie", { towel: 1 }) + panel(1, "2. avec 5-6 kg sur l'essuie", { towel: 1 }) + panel(2, "3. lever l'hallux", { lift: [0] }), "Tests 1 à 3 (au sol, assis)");
    const p2 = svg(panel(0, "3. les autres orteils", { lift: [1, 2, 3, 4] }) + panel(1, "4. écarter les orteils", { spread: 1 }) + panel(2, "5. lever tous les orteils", { lift: [0, 1, 2, 3, 4] }), "Tests 3 à 5");
    const vault = svg(floor + `<g transform="translate(20 40) scale(1.2)">` + cap([40, 20], [40, 90], 26, 24, SK) + footShape([40, 90], [1, 0], [0, 1], 1.5) + P("M20,98 Q55,70 98,98", "none", OK, 2.4) + `</g>` + arr([120, 140], [120, 110], OK) + lab(220, 100, "6. « resserrer » la voûte", OK, "middle", 8) + lab(220, 114, "sans faire de griffes (elle se creuse)", GREY, "middle", 7.5) + lab(220, 140, "puis les mêmes sur la pointe des pieds", KO, "middle", 7.5), "Test 6 : voûte (vue de côté)");
    S["msp:sp_intrinseques"] = { views: [[p1, "1) Gratter un essuie avec les orteils ; 2) idem avec 5-6 kg sur l'essuie ; 3) lever l'hallux, les autres orteils au sol, puis l'inverse."], [p2, "4) écarter les orteils ; 5) têtes des métatarsiens au sol, lever tous les orteils."], [vault, "6) « resserrer » la voûte sans faire de griffes (elle se creuse). Puis les mêmes sur la pointe des pieds (plus dur, dynamique)."]],
      q: Q("Que conclus-tu ?", ["Échec ou mauvaise qualité, surtout en dynamique (sur la pointe des pieds) = intrinsèques présents mais mal utilisés", "Une voûte affaissée ne veut pas dire que les intrinsèques sont mauvais : il faut les tester"], ["Extension passive de l'hallux qui tend l'aponévrose (windlass)", "Compression latérale du calcanéum", "Mesure de la flexion dorsale genou au mur"], 0),
      tip: "Cas du 21/11/2024 : « ils sont là mais ne servent à rien » ; aucune absorption au side hop. Pistes d'exercices : les mêmes, en répétition, et surtout sur la pointe des pieds.", msp: ["sp_intrinseques"] }; }

  // ===== H test =====
  { const v = (deg, ex = "", txt = "", col = GREY) => { const hp = [112, 128], an = pol(hp, 76, deg); return svg(tableSide() + person(merge(pose.supine({ hip: hp }), { n: { hp, an, kn: mid(hp, an, .5) }, f: { hp: [112, 132], an: [190, 134] } })) + ex + lab(20, 190, txt, col, "start", 8.5), "Vue de côté"); };
    const arcs = rotArrow([112, 128], 62, -78, -22) + rotArrow([112, 128], 62, -22, -78, BLUE);
    S["msp:sp_htest"] = { views: [[v(-48, arcs + lab(210, 60, "jambe tendue : 10 allers-retours à fond", GREY, "middle", 7.5) + lab(210, 72, "à gauche puis à droite", GREY, "middle", 7.5)), "Patient sur le dos : flexions de hanche actives rapides, jambe tendue, 10 allers-retours à fond, à gauche puis à droite (CR du 05/11/2026)."]],
      res: [["A", v(-75, dash([112, 128], [130, 56], OK), "amplitude complète, sans douleur", OK)], ["B", v(-40, bolt(150, 118, 1.2) + dash([112, 128], [130, 56], GREY), "amplitude moindre, douleur ou appréhension", KO)]],
      q: Q("Que conclus-tu ?", ["B : amplitude moindre, douleur ou appréhension du côté lésé", "On compare les deux côtés ; test de suivi et de retour au sport (sans normes)"], ["Sur le ventre, flexion maximale du genou", "Assis, le patient se penche en avant pour toucher ses pieds", "Debout, sauts latéraux entre deux lignes"], 0),
      tip: "Évalue l'extensibilité dynamique (des ischio-jambiers) avant le retour au sprint. Cité dans le CR du 05/11/2026 sans normes.", msp: ["sp_htest"] }; }

  // ===== Pont fessier répété =====
  { const bridge = (uni, ex = "") => svg(tableSide(0, 320, 150) + person({ kind: "pat", neck: [66, 140], head: [50, 142], look: [0, -1], facing: 1, n: { sh: [72, 142], wr: [104, 146], elS: 1, hp: [140, 118], kn: [186, 104], an: [194, 142] }, f: uni ? { sh: [70, 143], wr: [102, 147], elS: 1, hp: [138, 118], kn: [190, 90], an: [222, 76] } : { sh: [70, 143], wr: [102, 147], elS: 1, hp: [138, 119], kn: [184, 106], an: [192, 143] } }) + ex, uni ? "Pont unipodal" : "Pont bipodal");
    const a = arr([140, 100], [140, 80]) + lab(140, 70, "métronome / chronomètre", GREY, "middle", 7.5);
    S["msp:sp_pont"] = { views: [[bridge(false, a), "Sur le dos, pont fessier bipodal puis..."], [bridge(true, a), "... unipodal, répété au métronome ou chronométré jusqu'à la fatigue ou jusqu'à une douleur donnée (Lise : arrêt à 4/10) ; comparer les deux côtés."]],
      q: Q("Que conclus-tu ?", ["Moins de répétitions ou douleur précoce du côté lésé (CR 13/03/2025 : 35 à gauche, 37 à droite)", "On compare gauche et droite : nombre de répétitions ou temps, douleur"], ["Sur le ventre, flexion du genou contre la main du kiné, cotée sur 5", "Debout, toucher le sol jambes tendues", "Couché sur le côté, abduction de hanche répétée"], 0),
      tip: "Petit test non validé mais utile au début et pour le suivi ; variante plus exigeante : pont avec pad glissant, nordic, RDL pour « réveiller » la douleur.", msp: ["sp_pont"] }; }

  // ===== Single leg stand (appui unipodal du sportif) =====
  { const pat = (bad) => { const lean = bad ? 10 : 0; return person({ kind: "pat", front: true, neck: [90 + lean, 52], head: [90 + lean, 37], n: { sh: [76 + lean, 57], wr: bad ? [52, 70] : [78, 96], hp: [84, 106], kn: [85, 144], an: [85, 181] }, f: { sh: [104 + lean, 57], wr: bad ? [130, 66] : [102, 96], hp: [96, 106], kn: [104, 136], an: [112, 150] } }); };
    const kin = person(Object.assign(pose.stand({ front: true, x: 240, y: 184, kind: "kine" }), { mood: "" }));
    const sc = (bad, txt, col, ex = "") => svg(floor + pat(bad) + kin + ex + lab(90, 28, "", GREY) + lab(240, 36, "kiné face au patient", GREY, "middle", 7.5) + lab(20, 194, txt, col, "start", 8.5), bad ? "Compensations" : "Mains sur les hanches, regard horizontal");
    S["msp:sp_sls"] = { views: [[sc(false, "30 s de chaque côté ; yeux ouverts puis yeux fermés", GREY), "Debout sur une jambe, mains sur les hanches, regard horizontal ; 30 s de chaque côté ; yeux ouverts puis yeux fermés ; recueillir le ressenti et l'appréhension. Kiné face au patient, mouvement montré avant."]],
      res: [["A", sc(false, "tient, stable, sans appréhension", OK)], ["B", sc(true, "oscillations, compensations, appréhension", KO, arr([60, 60], [50, 80], KO, -8) + arr([150, 60], [162, 80], KO, 8) + bolt(100, 146, 1))]],
      q: Q("Que conclus-tu ?", ["B : difficulté, compensations ou appréhension d'un côté = positif", "On compare les côtés : tenue, qualité (oscillations, compensations), appréhension", "La durée importe peu : les protocoles sont très variés (CR 12/11/2026)"], ["Pieds joints, yeux fermés, bras le long du corps, 60 s", "Sauter 3 fois en avant sur une jambe", "Marcher en tandem sur une ligne de 3 m"], 0),
      tip: "Version « sport » du test unipodal (la version gériatrique sert au risque de chute).", msp: ["sp_sls"] }; }

  // ===== Saut du step avec réception unipodale =====
  { const sc = (bad, txt, col, ex = "") => svg(floor + step(10, 186, 70, 34) + oneLeg({ x: 190, y0: 184, mood: bad ? "aie" : "", lean: bad ? 12 : 0 }).replace("", "") + P("M86,120 Q120,90 170,150", "none", GREY, 1.6, 'stroke-dasharray="4 3" marker-end="url(#kah)"') + lab(48, 142, "step", GREY, "middle", 8) + ex + lab(20, 194, txt, col, "start", 8.5), "Vue de côté");
    S["msp:sp_droplanding"] = { views: [[sc(false, "", GREY), "Le patient saute du step et atterrit sur un pied, de chaque côté ; on observe la stabilité et l'appréhension (cas Manon, CR 15/10/2026)."]],
      res: [["A", sc(false, "réception stable", OK)], ["B", sc(true, "réception instable, appréhension", KO, bolt(206, 150, 1.1) + arr([210, 80], [222, 100], KO))]],
      q: Q("Que conclus-tu ?", ["B : réception instable, valgus, hyperextension, appréhension = positif", "On observe la stabilité et l'appréhension, de chaque côté"], ["Rester 30 s sur une jambe yeux fermés", "Atteindre le plus loin possible dans 3 directions", "Courir 6 minutes"], 0),
      tip: "Test fonctionnel du cas Manon (très difficile des deux côtés).", msp: ["sp_droplanding"] }; }

  // ===== Ballottement du muscle =====
  { const v = (txt, col, ex = "") => svg(tableTop() + cap([40, 100], [250, 100], 44, 30, SK) + `<ellipse cx="140" cy="100" rx="50" ry="17" fill="#e9a3b9" opacity=".5"/>` + palm([140, 70], 90) + palm([140, 130], -90) + arr([118, 62], [162, 62], BLUE, 0) + arr([162, 138], [118, 138], BLUE, 0) + lab(210, 62, "muscle relâché", GREY, "start", 7.5) + ex + lab(160, 178, txt, col, "middle", 8.5), "Vue de dessus (cuisse)");
    S["msp:sp_ballot"] = { views: [[v("on ballotte doucement le corps musculaire de chaque côté", GREY), "Muscle relâché, le kiné ballotte doucement le corps musculaire de chaque côté et compare."]],
      res: [["A", v("douloureux : phase aiguë", KO, bolt(140, 96, 1.2))], ["B", v("indolore : phase de guérison", OK)]],
      q: Q("Que conclus-tu ?", ["A : douloureux en phase aiguë", "B : indolore = le patient entre en phase de guérison (Lise)"], ["Étirer le muscle au maximum en fin d'amplitude", "Contraction maximale contre résistance", "Percussion osseuse au diapason"], 0),
      tip: "On compare les deux côtés. Le ballottement léger sert aussi de traitement (apport vasculaire, CR 07/11/2024).", msp: ["sp_ballot"] }; }

  // ===== Dynamométrie manuelle =====
  { const base = merge(pose.prone({ hip: [90, 126] }), { n: { hp: [90, 126], kn: [130, 128], an: [130, 92] }, f: { hp: [90, 122], kn: [130, 124], an: [130, 88] } });
    const dyn = (txt, ex = "") => svg(scene(kine(190, [140, 82], [136, 92]), tableSide() + person(base)) + `<rect x="128" y="76" width="22" height="12" rx="3" fill="#5a6b7f" stroke="#2f2b3a"/>` + lab(150, 70, "dynamomètre", GREY, "middle", 7.5) +
      [[-50, "45°"], [0, "90°"], [38, "120°"]].map(([d, t]) => dash([130, 126], pol([130, 126], 40, 270 + d), GREY) + lab(pol([130, 126], 50, 270 + d)[0], pol([130, 126], 50, 270 + d)[1], t, GREY, "middle", 7)).join("") + lab(206, 150, "poussée maximale", KO, "start", 7) + ex + lab(20, 194, txt, GREY, "start", 8), "Ischio-jambiers : vue de côté");
    const gauge = (v, col, t) => `<rect x="226" y="40" width="80" height="44" rx="8" fill="#fff" stroke="${col}" stroke-width="2"/>` + T(266, 70, v, 18, col) + lab(266, 98, t, GREY, "middle", 7);
    S["msp:sp_dyna"] = { views: [[dyn("position standardisée et reproductible, côté sain d'abord"), "Position standardisée et reproductible ; le patient pousse au maximum contre le dynamomètre tenu par le kiné, dans une ou plusieurs amplitudes (ex. ischio-jambiers à 45°, 90° et 120° de flexion du genou)."]],
      res: [["A", dyn("côté sain", gauge("18 kg", OK, "exemple de la fiche"))], ["B", dyn("côté atteint", gauge("9 kg", KO, "= 50 % du côté sain") + bolt(110, 112, 1))]],
      q: Q("Que conclus-tu ?", ["B : déficit par rapport au côté sain (ex. 9 kg contre 18 kg = 50 %)", "Douleur à la contraction dans une amplitude donnée = à noter (EVA)"], ["Coter la force de 0 à 5 à la main sans instrument", "Mesurer le périmètre de la cuisse", "Faire sauter le patient le plus loin possible"], 0),
      tip: "Plus précis que le testing manuel ; l'isocinétisme est encore plus objectivable et plus recommandé (CR 05/11/2026). En phase aiguë d'une déchirure, on teste d'abord si la contraction est douloureuse, pas la force maximale (Lise).", msp: ["sp_dyna"] }; }
})();

// ===== groupe msp-neuro =====
// Cabinet du kiné : groupe « msp-neuro » (appli MSP, neurologie). Textes repris des fiches MSP (node ~/w/tools/msptest.js <id>).
(function () {
  const K = window.KL;
  const { SK, SKD, SKS, TEE, TEED, BL, BLD, PANT, f, cap, C, P, T, arr, bolt, mark, dash, tableSide, tableTop, floor, svg, kine, add, sub, mul, unit, rot, mid, pol, person, pose, merge, chair, stool, wall, belt, angle, rotArrow, palm, push, hammer, legend } = K;
  const S = window.KINE_SCHEMAS;
  const RED = "#e5485a", GRN = "#2f9a8f", BLU = "#2f6fb8", GRY = "#5a6b9a", PNK = "#c0306a";

  // ---------- outils propres au groupe ----------
  // yeux fermés : recouvre les yeux d'un personnage (o = objet passé à person) par des paupières closes
  const eyesClosed = o => { const c = o.head, up = unit(sub(o.head, o.neck)), z = o.scale || 1; let pts;
    if (Array.isArray(o.look)) { const lv = unit(o.look); pts = [add(add(c, mul(lv, 6.5 * z)), mul(up, 2.5 * z))]; }
    else { const rt = [-up[1], up[0]]; pts = [add(add(c, mul(rt, 4.5)), mul(up, 1)), add(add(c, mul(rt, -4.5)), mul(up, 1))]; }
    return pts.map(e => C(e[0], e[1], 2.3, SK) + P(`M${f(e[0] - 2.4)},${f(e[1])} q2.4,2 4.8,0`, "none", "#2f2b3a", 1.3)).join(""); };
  const who = (o, closed) => person(o) + (closed ? eyesClosed(o) : "");
  // bulle de parole
  const bubble = (x, y, txt, col = "#2f2b3a", w) => { const W = w || txt.length * 4.6 + 12; return `<rect x="${f(x - W / 2)}" y="${y - 10}" width="${f(W)}" height="15" rx="7" fill="#fff" stroke="#9aa6c4"/>` + T(x, y + 1, txt, 8, col); };
  // main schématique vue de dessus (dos de la main), doigts vers la droite (dir = 1) ; fl = raccourcissement de chaque doigt (0..1) : [pouce, index, majeur, annulaire, auriculaire]
  // thumbUp = true : pouce vers le haut de l'image
  const handTop = (cx, cy, s = 1, { dir = 1, fl = [0, 0, 0, 0, 0], thumbUp = false, fill = SK, stroke = SKD, nails = true } = {}) => {
    const g = (x, y) => [cx + dir * x * s, cy + (thumbUp ? -y : y) * s]; let o = "";
    const fing = [[18, 11, 25, 0, 7.5], [20, 3, 28, 0, 7.5], [18, -5, 26, 0, 7.5], [14, -13, 20, 0, 6.8]]; // index, majeur, annulaire, auriculaire
    fing.forEach(([x, y, l, , w], i) => { const a = g(x, y), b = g(x + l * (1 - fl[i + 1] * .65), y); o += cap(a, b, w * s, w * .9 * s, fill, stroke) + (nails && fl[i + 1] < .5 ? C(b[0] - dir * 2 * s, b[1], 2.2 * s, "#f8dccb", SKD, .7) : ""); });
    o += P(`M${f(g(-20, -14)[0])},${f(g(-20, -14)[1])} L${f(g(20, -16)[0])},${f(g(20, -16)[1])} Q${f(g(26, 0)[0])},${f(g(26, 0)[1])} ${f(g(18, 16)[0])},${f(g(18, 16)[1])} L${f(g(-20, 14)[0])},${f(g(-20, 14)[1])}Z`, fill, stroke);
    const t0 = g(-6, 14), t1 = g(10 - fl[0] * 10, 26 - fl[0] * 8); o += cap(t0, t1, 9 * s, 7.5 * s, fill, stroke);
    return o; };
  // pied vu de côté (bord médial visible), talon en (x, y) ; orteils vers la droite ; hal = angle de l'hallux (° ; >0 = extension vers le haut, <0 = flexion)
  const footSide = (x, y, s = 1, { hal = 0, leg = true, fill = SK, others = 0 } = {}) => { const g = (a, b) => [x + a * s, y + b * s]; let o = "";
    if (leg) o += cap(g(4, -70), g(6, -16), 22 * s, 17 * s, fill);
    o += P(`M${f(g(-6, -4)[0])},${f(g(-6, -4)[1])} Q${f(g(-6, -22)[0])},${f(g(-6, -22)[1])} ${f(g(8, -24)[0])},${f(g(8, -24)[1])} Q${f(g(40, -18)[0])},${f(g(40, -18)[1])} ${f(g(66, -10)[0])},${f(g(66, -10)[1])} L${f(g(68, 2)[0])},${f(g(68, 2)[1])} Q${f(g(30, 6)[0])},${f(g(30, 6)[1])} ${f(g(4, 4)[0])},${f(g(4, 4)[1])} Q${f(g(-6, 4)[0])},${f(g(-6, 4)[1])} ${f(g(-6, -4)[0])},${f(g(-6, -4)[1])}Z`, fill, SKD);
    const mtp = g(66, -4); if (others) o += cap(g(62, -2), pol(g(62, -2), 12 * s, others), 7 * s, 6 * s, SKS);
    const tip = pol(mtp, 17 * s, -hal); o += cap(mtp, tip, 10 * s, 8.5 * s, fill) + C(...pol(mtp, 14 * s, -hal - 18), 2.3 * s, "#f8dccb", SKD, .7);
    return o; };
  // plante du pied (vue plantaire), talon en bas
  const sole = (cx, cy, s = 1) => { const g = (a, b) => [cx + a * s, cy + b * s];
    let o = P(`M${g(0, 62)}Q${g(-20, 60)} ${g(-20, 38)} Q${g(-16, 10)} ${g(-22, -18)} Q${g(-26, -42)} ${g(-6, -48)} Q${g(14, -52)} ${g(22, -36)} Q${g(26, -10)} ${g(20, 20)} Q${g(20, 60)} ${g(0, 62)}Z`.replace(/(\d)\s(-?\d)/g, "$1 $2"), SK, SKD);
    [[-14, -58, 7], [-3, -60, 6], [6, -58, 5.5], [13, -54, 5], [19, -48, 4.4]].forEach(([a, b, r]) => o += C(...g(a, b), r * s, SK, SKD));
    return o; };
  // petit objet : diapason
  const fork = (p, deg = 0, s = 1) => `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${deg}) scale(${s})"><rect x="-1.5" y="0" width="3" height="16" rx="1.5" fill="#8a8f99"/><path d="M-5,-22 v20 q0,4 5,4 q5,0 5,-4 v-20" fill="none" stroke="#a9aeb8" stroke-width="2.6"/></g>`;
  const chrono = (x, y, txt) => C(x, y, 9, "#fff", "#2f2b3a", 1.6) + P(`M${x},${y} v-6 M${x},${y} l4,2`, "none", "#2f2b3a", 1.4) + `<rect x="${x - 2}" y="${y - 13}" width="4" height="3" fill="#2f2b3a"/>` + (txt ? T(x + 13, y + 3, txt, 8, "#2f2b3a", "start") : "");
  const scene = (k, inner, extra = "") => k.b + inner + k.a + extra;

  // ======================= TONUS =======================
  // patient en DD vu de côté (tête à gauche), MS proche mobilisé au coude par le kiné (debout derrière la table)
  const supArm = (el, wr, { mood = "", kx = 196, khands, extra = "" } = {}) => {
    const o = merge(pose.supine({ hip: [150, 128] }), { n: { el, wr }, mood });
    const k = kine(kx, ...(khands || [add(wr, [2, -3]), add(el, [4, -5])]));
    return k.b + tableSide() + person(o) + k.a + extra; };
  { const el = [120, 128];
    const flex = pol(el, 23, -110), ext = pol(el, 23, -10);
    const v1 = svg(supArm(el, flex, { extra: rotArrow(el, 34, -112, -20) + T(20, 44, "extension passive du coude", 8, RED, "start") + T(20, 55, "en ≈ 1 seconde", 8, RED, "start") + angle(el, 16, -110, -10, "") }), "Vue de côté : étirement des fléchisseurs du coude");
    S["msp:mas"] = { views: [[v1, "Patient détendu ; le kiné mobilise passivement le segment dans toute l'amplitude, en environ 1 seconde, dans le sens qui étire le muscle testé (ici fléchisseurs du coude), et cote la résistance ressentie."]],
      q: { t: "Le kiné sent un accrochage suivi d'une résistance minime sur moins de la moitié de l'amplitude restante. Quelle cotation MAS ?", o: ["0", "1", "1+", "2", "3"], ok: [2] },
      tip: "0 : pas d'augmentation du tonus · 1 : accrochage ou résistance minime en fin d'amplitude · 1+ : accrochage suivi d'une résistance minime sur moins de la moitié de l'amplitude restante · 2 : résistance plus marquée sur presque toute l'amplitude, mobilisation encore facile · 3 : résistance importante, mobilisation passive difficile · 4 : segment rigide. Toute cotation ≥ 1 = hypertonie spastique. Elle ne distingue pas spasticité et rétraction : c'est le rôle de Tardieu.",
      msp: ["mas"] };
    const sp = (lab, col, n) => { let s = ""; for (let i = 0; i < n; i++) s += P(`M${200 + i * 6},${62} l5,-4 l-5,-4`, "none", col, 1.8); return T(232 + n * 2, 62, lab, 8, col, "start") + s; };
    const v2 = svg(supArm(el, flex, { extra: rotArrow(el, 34, -112, -20) + legend(20, 44, ["V1 : la plus lente possible", "V2 : vitesse de chute du segment", "V3 : la plus rapide possible"], [GRN, BLU, RED], 8) }), "Vue de côté : mobilisation à 3 vitesses");
    const catch_ = svg(supArm(el, pol(el, 23, -62), { extra: rotArrow(el, 34, -112, -66) + angle(el, 18, -110, -62, "") + bolt(el[0] + 26, el[1] - 30, .6) + T(20, 44, "V3 : ressaut franc à un angle précis", 8, RED, "start") + T(20, 55, "puis relâchement", 8, RED, "start") + T(20, 68, "→ noter l'angle d'apparition", 7.5, GRY, "start") }), "Vue de côté : réaction à V3");
    const lim = svg(supArm(el, pol(el, 23, -62), { extra: rotArrow(el, 34, -112, -66) + angle(el, 18, -110, -62, "") + T(20, 44, "limitation dès V1", 8, RED, "start") + T(20, 55, "(même angle à toutes les vitesses)", 7.5, GRY, "start") }), "Vue de côté : réaction dès V1");
    S["msp:tardieu"] = { views: [[v2, "Mobilisation passive à 3 vitesses : V1 la plus lente possible, V2 à la vitesse de la chute du segment sous l'effet de la gravité, V3 la plus rapide possible. On note la qualité de la réaction (0 à 4) et l'angle où elle apparaît."]],
      res: [["A", catch_], ["B", lim]],
      q: { t: "Que conclus-tu ?", o: ["A : résistance qui apparaît à vitesse rapide (V3) et pas à vitesse lente → spasticité", "B : limitation présente dès V1 → rétraction", "A : ressaut franc à un angle précis suivi d'un relâchement → qualité 2", "A : clonus inépuisable (> 10 s) → qualité 2", "B : spasticité"], ok: [0, 1, 2] },
      tip: "Qualité : 0 pas de résistance · 1 discrète résistance sans ressaut net · 2 ressaut franc à un angle précis, suivi d'un relâchement · 3 clonus épuisable (< 10 s) · 4 clonus inépuisable (> 10 s). Utile quand l'Ashworth est à 0 (on mobilise vite et on peut trouver une spasticité).",
      msp: ["tardieu"] };
  }

  // ======================= RÉFLEXES =======================
  { const plant = svg(sole(110, 110, 1.15) + P("M122,170 Q134,120 128,70 Q124,48 100,46 Q84,46 74,52", "none", RED, 2.6, 'marker-end="url(#kah)" stroke-dasharray="4 2"') +
      T(140, 140, "bord externe", 8, RED, "start") + T(140, 150, "du talon vers les orteils", 8, RED, "start") + T(110, 194, "plante du pied droit", 7.5, GRY) +
      `<rect x="200" y="40" width="5" height="50" rx="2" fill="#8a8f99" transform="rotate(30 200 40)"/>` + T(210, 34, "pointe mousse", 7.5, GRY, "start") + T(236, 120, "stimulation", 8.5, RED) + T(236, 131, "APPUYÉE", 8.5, RED), "Plante du pied (gros plan)");
    const A = svg(footSide(70, 150, 1.6, { hal: -28, others: 20 }) + arr([200, 100], [200, 136]) + T(250, 60, "flexion du gros orteil", 9, GRN), "Pied vu de côté");
    const B = svg(footSide(70, 150, 1.6, { hal: 40, others: 0 }) + rotArrow([176, 144], 34, -10, -48) + T(250, 60, "extension lente", 9, RED) + T(250, 72, "et majestueuse", 9, RED) + T(250, 84, "du gros orteil", 9, RED), "Pied vu de côté");
    S["msp:babinski"] = { views: [[plant, "Stimulation appuyée du bord externe de la plante du pied, du talon vers les orteils."]], res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : réponse normale (flexion)", "B : signe de Babinski → syndrome pyramidal", "B : syndrome cérébelleux", "B : Babinski absent au stade flasque, il n'apparaît qu'au stade spastique"], ok: [0, 1] },
      tip: "Extension lente et majestueuse du gros orteil (au lieu d'une flexion). Présent dès le stade flasque : spécifique de l'atteinte pyramidale.", msp: ["babinski"] };
  }
  { const kh = (fx, fy) => `<rect x="${fx + 34}" y="${fy - 18}" width="80" height="36" rx="8" fill="${BL}" stroke="${BLD}"/>` + `<ellipse cx="${fx + 30}" cy="${fy}" rx="13" ry="11" fill="#f6d2b4" stroke="${SKD}"/>` +
      cap([fx + 22, fy - 8], [fx - 6, fy - 6], 7, 6, "#f6d2b4") + cap([fx + 22, fy + 8], [fx - 6, fy + 6], 7, 6, "#f6d2b4");
    const base = (fl, ex) => svg(handTop(110, 100, 1.9, { fl }) + kh(186, 106) + ex + T(80, 180, "main du patient (vue du dos)", 7.5, GRY), "Gros plan : main du patient tenue par le kiné");
    const v = base([0, 0, 0, 0, 0], arr([214, 66], [203, 98]) + T(130, 56, "pichenette sur l'ongle du majeur", 8, RED, "start") + T(250, 140, "majeur maintenu", 7.5, BLU) + T(250, 150, "par le kiné", 7.5, BLU));
    const A = base([0, 0, 0, 0, 0], T(240, 52, "pouce et index immobiles", 8.5, GRN));
    const B = base([.9, .8, 0, 0, 0], rotArrow([150, 140], 18, -60, 60) + rotArrow([180, 136], 14, -40, 70) + T(230, 52, "flexion réflexe", 9, RED) + T(230, 63, "du pouce et de l'index", 9, RED));
    S["msp:hoffmann"] = { views: [[v, "Pichenette sur l'ongle (phalange distale) du majeur, doigt maintenu."]], res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : signe de Hoffmann absent", "B : signe de Hoffmann présent → syndrome pyramidal au membre supérieur", "B : syndrome cérébelleux", "B : atteinte de la sensibilité profonde"], ok: [0, 1] },
      tip: "Rechercher une hyperréflexie pyramidale au membre supérieur. Coté présent / absent.", msp: ["hoffmann"] };
  }

  // ---------- outils (suite) ----------
  // instrument tenu au contact du point p (vertical, au-dessus de p) : pin = pointe, mousse = côté mousse, pince, pack, fork, compas (écart e)
  const tool = (kind, p, { e = 14, hot = false } = {}) => { const [x, y] = p;
    if (kind === "pin") return `<rect x="${x - 2}" y="${y - 30}" width="4" height="26" rx="1.5" fill="#8a8f99"/>` + P(`M${x - 2},${y - 4} L${x},${y} L${x + 2},${y - 4}Z`, "#2f2b3a") + C(x, y - 31, 3.5, "#f7c873", "#c99a3e");
    if (kind === "mousse") return `<rect x="${x - 2}" y="${y - 30}" width="4" height="26" rx="1.5" fill="#8a8f99"/>` + C(x, y - 3.5, 3.5, "#f7c873", "#c99a3e") + P(`M${x - 2},${y - 30} L${x},${y - 35} L${x + 2},${y - 30}Z`, "#2f2b3a");
    if (kind === "pince") return P(`M${x - 2},${y} L${x - 8},${y - 30} M${x + 2},${y} L${x + 8},${y - 30}`, "none", "#8a8f99", 2.6) + P(`M${x - 8},${y - 30} Q${x},${y - 38} ${x + 8},${y - 30}`, "none", "#8a8f99", 2.6);
    if (kind === "pack") return `<rect x="${x - 13}" y="${y - 12}" width="26" height="12" rx="4" fill="${hot ? "#f59a7a" : "#8fc7f2"}" stroke="${hot ? "#c0504a" : "#3f7fc0"}"/>` + (hot ? "" : `<rect x="${x - 16}" y="${y - 3}" width="32" height="4" rx="2" fill="#fff" stroke="#bbb"/>`);
    if (kind === "fork") return fork([x, y - 18], 0, 1);
    if (kind === "compas") return P(`M${x - e / 2},${y} L${x},${y - 34} L${x + e / 2},${y}`, "none", "#8a8f99", 2.4) + C(x, y - 35, 3, "#5a6b7f");
    return ""; };
  // patient en DD vu de dessus (tête à gauche) : aN / aF = angles (°) des bras (haut / bas de l'image), lN / lF = angles des jambes ; long = longueur des jambes
  const topPat = ({ aN = 10, aF = -10, lN = -2, lF = 2, y = 100, x = 48, hair, grey = false } = {}) => {
    const shN = [x + 22, y - 15], shF = [x + 22, y + 15], hpN = [x + 102, y - 8], hpF = [x + 102, y + 8]; let o = "";
    const arm = (sh, a) => { const el = pol(sh, 25, a), wr = pol(el, 23, a); return cap(sh, el, 9, 8, SK) + cap(el, wr, 8, 7, SK) + `<ellipse cx="${f(pol(wr, 4, a)[0])}" cy="${f(pol(wr, 4, a)[1])}" rx="5.5" ry="4.2" fill="${SK}" stroke="${SKD}"/>`; };
    const leg = (hp, a) => { const kn = pol(hp, 40, a), an = pol(kn, 38, a); return cap(hp, kn, 18, 13, SK) + cap(kn, an, 13, 9, SK) + P(`M${f(an[0])},${f(an[1] - 5)} q12,0 13,5 q-1,5 -13,5z`.replace("q12,0 13,5 q-1,5 -13,5z", "q" + 10 + ",0 11,5 q-1,5 -11,5z"), SK, SKD); };
    o += leg(hpN, lN) + leg(hpF, lF) + P(`M${x + 14},${y - 18} H${x + 104} Q${x + 114},${y} ${x + 104},${y + 18} H${x + 14} Q${x + 6},${y} ${x + 14},${y - 18}Z`, TEE, TEED) + P(`M${x + 90},${y - 18} H${x + 108} Q${x + 120},${y} ${x + 108},${y + 18} H${x + 90}Z`, "#2f2b3a") + `<rect x="${x + 104}" y="${y - 17}" width="16" height="34" rx="6" fill="#2f2b3a"/>`;
    o += arm(shN, aN) + arm(shF, aF) + head([x, y], [-1, 0], "top", { grey, hair });
    return o; };
  const head = K.head;
  const legPt = (y, a, t, side = -1) => { const hp = [150, y + side * 8 * -1]; return null; };
  // point sur le segment de jambe / bras de topPat
  const segPt = (base, a, d) => pol(base, d, a);
  // patient en DD vu de côté, yeux fermés, kiné derrière la table qui tient un instrument au contact du point p
  const sensSide = (toolKind, p, { kx = 196, rest, extra = "", topt = {}, o: oo = {} } = {}) => {
    const o = merge(pose.supine({ hip: [150, 128] }), oo); const toolTop = [p[0], p[1] - 34];
    const k = kine(kx, rest || [228, 126], add(toolTop, [3, 2]));
    return k.b + tableSide() + who(o, true) + tool(toolKind, p, topt) + k.a + extra; };

  // ======================= MOTEUR =======================
  { const bridge = uni => { const o = { kind: "pat", neck: [86, 124], head: [70, 125], look: [0, -1], facing: 1,
        n: { sh: [90, 122], wr: [136, 132], elS: -1, hp: [150, 106], kn: [188, 94], an: [196, 132] },
        f: uni ? { sh: [90, 127], wr: [136, 135], elS: -1, hp: [150, 110], kn: [189, 100], an: [226, 94] } : { sh: [90, 127], wr: [136, 135], elS: -1, hp: [150, 110], kn: [186, 98], an: [194, 134] } };
      return tableSide() + person(o) + arr([150, 150 - 22 + 18], [150, 118 - 4]); };
    const v1 = svg(bridge(false) + T(250, 50, "pont bipodal", 9, BLU) + T(250, 62, "stabilisation postérieure", 7.5, GRY) + T(250, 72, "de hanche", 7.5, GRY), "Vue de côté : MI");
    const v2 = svg(bridge(true) + T(250, 50, "pont unipodal", 9, BLU) + T(250, 62, "stabilisation latérale", 7.5, GRY) + T(250, 72, "et postérieure de hanche", 7.5, GRY), "Vue de côté : MI");
    S["msp:moteur"] = { views: [[v1, "On demande des gestes fonctionnels et on cote chacun 0 (impossible), 1 (possible avec difficultés ou incomplet), 2 (acquis). MI : stabilisation latérale et postérieure de hanche (pont, pont unipodal)…"], [v2, "… verrouillage du genou, flexion de genou, flexion dorsale et éversion de cheville. MS : stabilité de l'épaule, du coude, pro-supination, préhension grossière, préhension fine."]],
      q: { t: "Le patient réussit le pont unipodal, mais avec difficultés et de façon incomplète. Quelle cotation ?", o: ["0", "1", "2", "3/5"], ok: [1] },
      tip: "Évaluer la commande motrice sélective, fonction par fonction (il ne s'agit pas d'une perte de force pure). 0 = incapable · 1 = capable avec difficultés, mouvement incomplet · 2 = mouvement acquis. Une cotation de 0 ou 1 oriente le traitement vers la fonction concernée.",
      msp: ["moteur"] };
  }
  { // testing du quadriceps, patient assis au bord de la table
    const sit = (an, ex = "", kineHand) => { const o = merge(pose.sit({ seat: [128, 130], dir: 1 }), { n: { an, kn: [168, 128], knS: 1 }, f: { an: add(an, [-3, -2]), kn: [166, 126] } });
      let k = ""; if (kineHand) { const ko = merge(pose.sit({ seat: [268, 152], dir: -1, kind: "kine", lean: 28 }), { n: { wr: kineHand, elS: 1 }, f: { wr: add(kineHand, [10, 2]), elS: 1 } }); k = stool(250, 186, 36, 34) + person(ko); }
      return tableSide(40, 180) + person(o) + k + ex; };
    const g2 = svg(tableSide(30, 290) + person(merge(pose.side({ hip: [150, 124] }), { n: { kn: [188, 118], an: [226, 126] } })) + rotArrow([190, 121], 26, 150, 20) + T(170, 60, "plan horizontal (sans pesanteur)", 8, BLU) + T(170, 72, "latérocubitus : extension du genou", 7.5, GRY), "2/5 : mouvement complet sans pesanteur");
    const g3 = svg(sit(pol([168, 128], 38, -4), rotArrow([168, 128], 30, 70, 2)) + T(250, 60, "extension complète", 8.5, GRN) + T(250, 71, "CONTRE la pesanteur", 8.5, GRN), "3/5 : contre pesanteur");
    const an4 = pol([168, 128], 38, -4), g4 = svg(sit(an4, push([196, 122], 90, RED, 2), add(an4, [-8, -9])) + T(90, 56, "contre pesanteur", 8.5, GRN) + T(90, 67, "+ résistance du kiné", 8.5, RED), "4/5 et 5/5 : contre résistance");
    S["msp:tu"] = { views: [[g3, "Mouvement complet contre pesanteur (3/5)."], [g4, "Contre pesanteur et légère résistance (4/5) ; résistance maximale (5/5)."], [g2, "Mouvement complet sans pesanteur (2/5). 1/5 : contraction visible ou palpable sans mouvement ; 0/5 : aucune contraction."]],
      q: { t: "Le patient étend complètement le genou contre la pesanteur, mais ne tient pas contre une légère résistance. Quelle cotation ?", o: ["1/5", "2/5", "3/5", "4/5", "5/5"], ok: [2] },
      tip: "En pratique, l'intérêt est souvent de savoir si le muscle est à 2, 3 ou 4 et plus (ex. moyen fessier à 3/5 : ne pas le mettre en unipodal). Chez l'hémiplégique spastique, on lui préfère le bilan moteur fonctionnel (0-1-2). Cotation de Held : même cotation de 0 à 5, mais en précisant la position du patient et l'apparition de facilitations et de syncinésies (quand le Bobath est à 2/2 mais que la clinique reste anormale).",
      msp: ["tu", "nx_held"] };
  }

  // ======================= SENSIBILITÉ =======================
  { const p = [128, 126], o = { n: { wr: [146, 130], el: [118, 130] } };
    const zoom = k => { const a = [30, 128], b = [250, 118]; return cap(a, b, 46, 34, SK) + `<ellipse cx="270" cy="117" rx="22" ry="17" fill="${SK}" stroke="${SKD}"/>` + T(140, 176, "avant-bras du patient (gros plan)", 7.5, GRY) +
      (k === "pin" ? tool("pin", [120, 104]) + tool("pin", [120, 104]).replace(/<rect[^>]*>/, "") : tool(k, [120, 104])); };
    const scale2 = (inner, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
    const v1 = svg(sensSide("pin", p, { o }) + T(40, 44, "yeux fermés", 8.5, PNK, "start") + T(40, 56, "côté atteint puis côté sain", 7.5, GRY, "start"), "Vue de côté");
    const zp = svg(zoom("pin") + scale2(tool("pin", [0, 0]), 120, 106, 1.8) + T(120, 34, "PIQUE : la pointe", 9, RED), "Gros plan"), zt = svg(zoom("") + scale2(tool("mousse", [0, 0]), 120, 106, 1.8) + T(120, 34, "TOUCHE : le côté mousse, même geste", 9, BLU), "Gros plan");
    S["msp:picTouche"] = { views: [[v1, "Yeux fermés, on alterne au hasard la pointe (pique) et le côté mousse (touche). Comparaison avec le côté sain."], [zp, "Pique : la pointe."], [zt, "Touche : on fait le même geste que pour le pique, sans laisser glisser la pointe sur la peau."]],
      q: { t: "Du côté atteint, le patient se trompe à plusieurs reprises (il répond « touche » quand on pique). Que conclus-tu ?", o: ["Trouble de la sensibilité superficielle (atteinte sensitive : lobe pariétal, voies spinothalamiques)", "Trouble de la sensibilité profonde (proprioception)", "Héminégligence (extinction sensitive)", "Astéréognosie"], ok: [0] },
      tip: "Coter le nombre de bonnes réponses et les zones d'hypo- ou d'anesthésie. Le pic-touche évalue déjà la nociception : les pincettes complètent si besoin.", msp: ["picTouche"] };
  }
  { const v1 = svg(tableTop() + topPat({ lN: -14, lF: 3 }) + palm([200, 76], -20) + palm([236, 70], -20) + rotArrow([150, 92], 66, 2, -12) + T(214, 52, "le kiné place le MI (ABD)", 8, RED) + T(70, 175, "yeux fermés, prises latérales qui ne changent pas", 7.5, PNK, "start"), "Vue de dessus");
    const A = svg(tableTop() + topPat({ lN: -14, lF: 16 }) + palm([200, 76], -20) + rotArrow([150, 108], 66, -2, 14, BLU) + T(230, 172, "l'autre MI reproduit la même position", 8, GRN), "Vue de dessus");
    const B = svg(tableTop() + topPat({ lN: -14, lF: 4 }) + palm([200, 76], -20) + T(230, 172, "position reproduite avec un écart", 8, RED) + angle([150, 108], 52, 4, 14, "") + dash(pol([150, 108], 40, 14), pol([150, 108], 78, 14)), "Vue de dessus");
    S["msp:sensPos"] = { views: [[v1, "Yeux fermés, le kiné mobilise passivement une articulation (ex. hanche en abduction/adduction, genou en flexion/extension) avec des prises latérales qui ne changent pas, puis le patient reproduit la position avec l'autre membre ou dit la position. De proximal à distal."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : sens de position correct", "B : trouble de la sensibilité profonde (atteinte proprioceptive : voie lemniscale, lobe pariétal)", "B : trouble de la sensibilité superficielle", "B : syndrome cérébelleux"], ok: [0, 1] },
      tip: "Coter correct / incorrect et l'écart d'amplitude. À relier à l'équilibre (les troubles sont majorés yeux fermés).", msp: ["sensPos"] };
  }
  { const touch = (n, fN, txt, col) => { const pN = [118, 52], pF = [118, 148]; let o = tableTop() + topPat({ aN: -30, aF: 30 });
      if (n) o += palm(add(pN, [0, -6]), 90); if (fN) o += palm(add(pF, [0, 6]), -90);
      return o + T(60, 30 + 2, "", 8) + bubble(52, 182, txt, col, 120) + T(250, 60, n && fN ? "les DEUX en même temps" : n ? "un côté" : "l'autre côté", 8.5, BLU); };
    // bras écartés : aN = -30 -> le poignet du haut est à ~ pol(sh, 48, -30)
    const v1 = svg(touch(true, false, "« ici, à gauche »", GRN), "Vue de dessus : 1) un côté");
    const v2 = svg(touch(false, true, "« ici, à droite »", GRN), "Vue de dessus : 2) l'autre côté");
    const A = svg(touch(true, true, "« des deux côtés »", GRN), "Vue de dessus : 3) les deux");
    const B = svg(touch(true, true, "« à droite seulement »", RED), "Vue de dessus : 3) les deux");
    S["msp:extinction"] = { views: [[v1, "On touche d'abord un côté…"], [v2, "… puis l'autre, puis les deux côtés en même temps."]], res: [["A", A], ["B", B]],
      q: { t: "Le patient perçoit chaque côté isolément. Lors de la stimulation simultanée, que conclus-tu ?", o: ["A : pas d'extinction", "B : extinction sensitive → héminégligence / atteinte pariétale", "B : anesthésie du côté gauche", "B : trouble de la sensibilité profonde"], ok: [0, 1] },
      tip: "Positif : le patient perçoit chaque côté isolément, mais seulement le côté sain quand on stimule les deux à la fois. Coter perçu / non perçu de chaque côté lors de la stimulation simultanée.", msp: ["extinction"] };
  }

  // ======================= LOT 2 : coordination =======================
  // patient assis sur une chaise, vu de côté (regarde à droite) ; o = ajustements de membres
  // tête de profil regardant à droite (corrige les cheveux de head() quand le regard est à droite)
  const headR = (c, grey, closed, r = 11) => { const hc = grey ? "#b9b4ad" : "#4a3326";
    return C(c[0], c[1], r, SK, SKD) + P(`M${f(c[0] + 1)},${f(c[1] - r)} A${r},${r} 0 0 0 ${f(c[0] + 1)},${f(c[1] + r)} Q${f(c[0] - 4)},${f(c[1])} ${f(c[0] + 1)},${f(c[1] - 11)}Z`, hc) + C(c[0] - 1, c[1] + 1, 2.4, SKS, SKD, .8) + C(c[0] + r, c[1] + 1, 2, SK, SKD, .9) +
      (closed ? P(`M${f(c[0] + 4.5)},${f(c[1] - 2)} q2,1.8 4,0`, "none", "#2f2b3a", 1.3) : C(c[0] + 6.5, c[1] - 2, 1.6, "#2f2b3a")) + C(c[0] + 8, c[1] + 5, 1.3, "#2f2b3a") + C(c[0] + 4, c[1] + 4, 2.2, "#ff9fc0"); };
  const pr = (o, closed) => person(o) + headR(o.head, o.grey, closed, 11 * (o.scale || 1));
  const sitP = (o = {}, { sx = 100, closed = false, grey = false, extra = {} } = {}) => { const m = merge(Object.assign(pose.sit({ seat: [sx, 137], dir: 1 }), { grey }, extra), o); return chair(sx - 22, 186, 46, 44, 1) + person(m) + headR(m.head, grey, closed); };
  const zig = (a, b, amp = 4, n = 8, col = RED) => { const d = sub(b, a), u = unit(d), p = [-u[1], u[0]]; let s = `M${f(a[0])},${f(a[1])}`;
    for (let i = 1; i <= n; i++) { const t = i / n, q = add(add(a, mul(d, t)), mul(p, (i % 2 ? amp : -amp) * (i < n ? 1 : 0))); s += ` L${f(q[0])},${f(q[1])}`; } return P(s, "none", col, 1.8, 'stroke-dasharray="none"'); };
  const trace = (pts, col) => P("M" + pts.map(p => p.join(",")).join(" L"), "none", col, 1.8);
  { const sx = 100, nose = [111, 66];
    const ext = { n: { el: [sx + 25, 84], wr: [sx + 48, 84] } };
    const tgt = C(nose[0], nose[1], 2.5, "none", PNK, 1.2);
    const v1 = svg(sitP(ext, { sx }) + arr([sx + 56, 84], [sx + 82, 84]) + T(200, 60, "bras tendus à l'horizontale", 8.5, GRY, "start") + T(200, 72, "tête immobile, regard fixe", 8, GRY, "start") + mark(nose[0], nose[1], "bout du nez", 40, -16), "Vue de côté : départ");
    const atN = { n: { el: [sx + 20, 94], wr: [nose[0] - 3, nose[1] + 1] } };
    const A = svg(sitP(atN, { sx }) + P(`M${sx + 48},84 Q${sx + 30},62 ${nose[0] + 6},${nose[1]}`, "none", GRN, 1.8, 'stroke-dasharray="4 3"') + T(200, 60, "trajet direct, le doigt", 8.5, GRN, "start") + T(200, 72, "touche le nez", 8.5, GRN, "start"), "A : trajet normal");
    const shortW = [sx + 33, 70];
    const B = svg(sitP({ n: { el: [sx + 22, 90], wr: shortW } }, { sx }) + trace([[sx + 48, 84], [sx + 44, 76], [sx + 50, 62], [sx + 40, 58], [sx + 46, 50], [sx + 36, 52], [sx + 38, 46], [sx + 32, 48]], RED) + tgt + T(200, 60, "le doigt dépasse ou manque", 8.5, RED, "start") + T(200, 72, "la cible, tremblement qui", 8.5, RED, "start") + T(200, 84, "augmente près du nez", 8.5, RED, "start"), "B : dysmétrie, tremblement d'action");
    S["msp:doigtNez"] = { views: [[v1, "Patient assis, bras tendus à l'horizontale ; il touche alternativement le bout de son nez avec l'index, sans bouger la tête, regard fixe ; lentement puis plus vite ; yeux ouverts puis fermés. On compare les deux côtés."], [A, "Bras bien tendus : le trajet est plus long, ce qui fait mieux ressortir la dyschronométrie."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : trajet précis, pas de tremblement", "B : le doigt dépasse ou n'atteint pas la cible, tremblement qui augmente à l'approche → syndrome cérébelleux (ataxie cinétique)", "B : troubles seulement yeux fermés → ataxie sensitive", "B : atteinte vestibulaire"], ok: [0, 1, 2] },
      tip: "Rechercher dysmétrie, hypermétrie, dyschronométrie et tremblement d'action (intentionnel). Description : précision, tremblement (lent / rapide), retard au départ ou à l'arrêt, côté. Si les troubles n'apparaissent qu'yeux fermés : ataxie sensitive.", msp: ["doigtNez"] };
  }
  { const sx = 100, el = [sx + 2, 109];
    const side = (wr, ex = "") => svg(sitP({ n: { el, wr } }, { sx }) + ex, "Vue de côté");
    const pr = side([sx + 26, 109], rotArrow([sx + 40, 109], 12, -100, 100) + T(190, 60, "pronation-supination rapide", 8.5, RED, "start") + T(190, 72, "et répétée, puis plus vite", 8.5, RED, "start"));
    const top = svg(handTop(90, 100, 1.5, { fl: [0, 0, 0, 0, 0] }) + handTop(210, 100, 1.5, { fl: [0, 0, 0, 0, 0], fill: "#f6d2b4" }) + rotArrow([90, 100], 48, 200, 330) + rotArrow([210, 100], 48, 210, 340) +
      T(90, 168, "dos de la main", 8, GRY) + T(210, 168, "paume", 8, GRY) + T(160, 40, "comme pour faire tourner des marionnettes", 8, RED), "Gros plan : les deux mains");
    const wave = (pts, col) => svg(`<rect x="14" y="40" width="292" height="110" rx="8" fill="#fff" stroke="#c4cfe8"/>` + trace(pts, col) + T(160, 168, "rythme du mouvement alternatif", 8, GRY), "");
    const rg = [], ir = []; for (let i = 0; i <= 60; i++) { rg.push([24 + i * 4.6, 95 + Math.sin(i * .9) * 34]); ir.push([24 + i * 4.6, 95 + Math.sin(i * .9 + Math.sin(i * .35) * 2) * (34 * (.3 + .7 * Math.abs(Math.sin(i * .21))))]); }
    const A = svg(`<rect x="14" y="40" width="292" height="110" rx="8" fill="#fff" stroke="#c4cfe8"/>` + trace(rg, GRN) + T(160, 168, "régulier, rapide, amplitude constante", 8.5, GRN), "A : normal");
    const B = svg(`<rect x="14" y="40" width="292" height="110" rx="8" fill="#fff" stroke="#c4cfe8"/>` + trace(ir.map((p, i) => [24 + i * 4.6, 95 + (p[1] - 95) * .8 + Math.sin(i * .25) * 6]), RED) + T(160, 168, "irrégulier, lent, désorganisé (adiadococinésie)", 8.5, RED), "B : côté atteint");
    S["msp:marionnettes"] = { views: [[pr, "Pronation-supination rapide et répétée des avant-bras, puis on augmente la vitesse. Au MI : frotter les pieds sur un paillasson, plutôt assis."], [top, "Les deux mains tournent alternativement dos de la main / paume."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : mouvements réguliers → normal", "B : mouvements irréguliers, lents, désorganisés du côté atteint → adiadococinésie, syndrome cérébelleux (homolatéral à la lésion)", "B : syndrome cérébelleux controlatéral à la lésion", "B : signe de Babinski"], ok: [0, 1] },
      tip: "Rechercher une adiadococinésie (incapacité à réaliser des mouvements alternatifs rapides). Cotation : normal / irrégulier / impossible, côté.", msp: ["marionnettes"] };
  }
  { const sx = 90, wrN = [sx + 52, 100];
    const k = kine(214, [wrN[0] + 4, wrN[1] + 2], [wrN[0] + 6, wrN[1] - 4]);
    const base = (wr, ex = "") => k.b + sitP({ n: { el: [sx + 8, 108], wr } }, { sx }) + k.a + ex;
    const v1 = svg(base(wrN, push([wrN[0] - 18, wrN[1] - 14], -40, RED, 1) + arr([wrN[0] + 30, wrN[1] + 24], [wrN[0] + 12, wrN[1] + 8], BLU) + T(40, 40, "le patient fléchit l'avant-bras", 8.5, RED, "start") + T(40, 52, "CONTRE une forte résistance", 8.5, RED, "start") + T(40, 64, "(kiné : prise aux poignets)", 8, GRY, "start")), "Vue de côté : avant le lâcher");
    const A = svg(base([sx + 36, 94], T(40, 40, "le kiné lâche brusquement", 8.5, GRY, "start") + T(40, 52, "l'avant-bras freine et s'arrête", 8.5, GRN, "start")), "A : freinage normal");
    const B = svg(base([sx + 14, 78], arr([sx + 50, 104], [sx + 20, 82]) + bolt(sx + 12, 70, .6) + T(30, 28, "le kiné lâche brusquement", 8.5, GRY, "start") + T(30, 39, "pas de freinage : flexion excessive,", 8.5, RED, "start") + T(30, 50, "l'avant-bras frappe la poitrine", 8.5, RED, "start")), "B : défaut de freinage");
    S["msp:stewart"] = { views: [[v1, "Le patient fléchit l'avant-bras contre une forte résistance du kiné, qui tient les poignets ; le kiné lâche brusquement. Faire les deux côtés en même temps pour comparer (et protéger le visage du patient)."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : l'avant-bras freine → négatif", "B : le patient ne freine pas, l'avant-bras part en flexion excessive → syndrome cérébelleux (hypotonie, asynergie)", "B : spasticité des fléchisseurs du coude", "B : adiadococinésie"], ok: [0, 1] },
      tip: "Rechercher un défaut de freinage (asynergie agonistes-antagonistes, hypotonie cérébelleuse). Cotation : positif / négatif, côté, importance. Différent de Tardieu (mobilisation passive à 3 vitesses).", msp: ["stewart"] };
  }

  // ---------- jambes / équilibre ----------
  { // épreuve talon-genou : patient en DD, tête à gauche
    const sup = (nAn, fKn, extra = "", closed = false) => { const o = merge(pose.supine({ hip: [140, 128] }), { n: { an: nAn, knS: 1 }, f: { hp: [140, 131], kn: fKn, an: [fKn[0] + 32, 132] } });
      return tableSide(14, 306) + who(o, closed) + extra; };
    const kn = [176, 100];
    const v1 = svg(sup([kn[0] + 3, kn[1] - 6], kn, mark(kn[0] - 4, kn[1] + 4, "genou opposé", -30, 30) + mark(kn[0] + 3, kn[1] - 8, "talon", 14, -16)) + T(170, 34, "talon posé sur le genou opposé", 8.5, GRY, "start"), "Vue de côté : départ");
    const v2 = svg(sup([kn[0] + 22, kn[1] + 12], kn, arr([kn[0] + 12, kn[1] - 4], [kn[0] + 30, kn[1] + 14]) + mark(kn[0] + 12, kn[1] + 6, "crête tibiale", 40, 28)) + T(170, 30, "le talon glisse le long de la", 8.5, GRY, "start") + T(170, 41, "crête tibiale, vers la cheville", 8.5, GRY, "start"), "Vue de côté : descente");
    const A = svg(sup([kn[0] + 22, kn[1] + 12], kn, P(`M${kn[0] + 3},${kn[1] - 6} L${kn[0] + 30},${kn[1] + 16}`, "none", GRN, 1.8, 'stroke-dasharray="4 3"')) + T(200, 50, "trajet précis, fluide", 8.5, GRN, "start"), "A : normal");
    const B = svg(sup([kn[0] + 34, kn[1] - 14], kn, trace([[kn[0] + 3, kn[1] - 6], [kn[0] + 14, kn[1] - 24], [kn[0] + 22, kn[1] - 6], [kn[0] + 30, kn[1] - 22], [kn[0] + 34, kn[1] - 14]], RED) + T(150, 30, "talon qui dépasse ou manque le", 8.5, RED, "start") + T(150, 41, "genou, mouvement décomposé,", 8.5, RED, "start") + T(150, 52, "oscillations le long du tibia", 8.5, RED, "start")), "B : dysmétrie");
    S["msp:talonGenou"] = { views: [[v1, "En décubitus dorsal, le patient pose le talon sur le genou opposé…"], [v2, "… puis le fait glisser le long de la crête tibiale ; yeux ouverts puis fermés."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : trajet précis → normal", "B : talon qui dépasse ou manque le genou, mouvement décomposé, oscillations → syndrome cérébelleux", "B : aggravé yeux fermés → ataxie sensitive", "B : signe de Babinski"], ok: [0, 1, 2] },
      tip: "Rechercher une dysmétrie et une décomposition du mouvement au MI. Cotation : description, côté. Aggravé yeux fermés : ataxie sensitive.", msp: ["talonGenou"] };
  }
  { // Romberg : debout pieds joints, vu de face
    const st = (closed, tilt = 0, extra = "") => { const o = merge(pose.stand({ front: true, x: 130, y: 184 }), { n: { an: [127, 182] }, f: { an: [133, 182] } });
      return `<g transform="rotate(${tilt} 130 184)">${who(o, closed)}</g>` + extra; };
    const sec = (hl, hr) => { const k = kine(240, hl, hr); return k.b + k.a; };
    const sw = (x) => arr([x, 30], [x - 26, 30], BLU) + arr([x - 40, 30], [x - 14, 30], BLU);
    const v1 = svg(st(false) + sec([206, 95], [206, 105]) + T(14, 42, "1) yeux ouverts", 8.5, GRN, "start"), "Vue de face : départ");
    const v2 = svg(st(true) + sec([206, 95], [206, 105]) + T(14, 42, "2) yeux fermés", 8.5, RED, "start"), "Vue de face : yeux fermés");
    const A = svg(st(true) + T(200, 60, "stable yeux ouverts et", 8.5, GRN, "start") + T(200, 71, "yeux fermés : négatif", 8.5, GRN, "start"), "A : Romberg négatif");
    const B = svg(st(true, 9) + arr([60, 100], [32, 108]) + T(180, 52, "stable yeux ouverts ;", 8.5, GRY, "start") + T(180, 63, "déséquilibre à la fermeture", 8.5, RED, "start") + T(180, 74, "des yeux : positif", 8.5, RED, "start") + T(180, 85, "(ataxie sensitive)", 8.5, RED, "start"), "B : Romberg positif");
    const Cc = svg(st(false, -3) + arr([200, 90], [222, 98], RED) + arr([60, 90], [38, 98], RED) + T(190, 40, "instable dès les yeux", 8.5, RED, "start") + T(190, 51, "ouverts, peu aggravé yeux", 8.5, RED, "start") + T(190, 62, "fermés : Romberg NÉGATIF", 8.5, RED, "start") + T(190, 73, "(syndrome cérébelleux)", 8.5, RED, "start"), "C : syndrome cérébelleux");
    S["msp:romberg"] = { views: [[v1, "Debout, pieds joints, bras le long du corps : on observe yeux ouverts…"], [v2, "… puis yeux fermés (sécuriser le patient)."]],
      res: [["A", A], ["B", B], ["C", Cc]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : déséquilibre à la fermeture des yeux → Romberg positif, ataxie sensitive (proprioceptive)", "C : instable dès les yeux ouverts, peu aggravé yeux fermés → Romberg négatif, syndrome cérébelleux", "C : Romberg positif, ataxie sensitive"], ok: [0, 1, 2] },
      tip: "Différencier une ataxie sensitive (proprioceptive) d'une ataxie cérébelleuse. Positif si le déséquilibre apparaît ou s'aggrave nettement à la fermeture des yeux. Ataxie proprioceptive (et vestibulaire, avec latéralisation) vs cérébelleuse.", msp: ["romberg"] };
  }
  { // cotation de la station assise et debout (hémiplégique), vue de face
    const fsit = (rt, extra = "", grey = true) => `<rect x="124" y="143" width="72" height="8" rx="3" fill="#c9a27a" stroke="#8c6a48"/><rect x="128" y="151" width="5" height="35" fill="#8c6a48"/><rect x="187" y="151" width="5" height="35" fill="#8c6a48"/>` +
      `<g transform="rotate(${rt} 160 142)">` + person({ kind: "pat", front: true, grey, neck: [160, 86], head: [160, 72], n: { sh: [146, 91], wr: [140, 128], hp: [152, 140], kn: [148, 160], an: [149, 184] }, f: { sh: [174, 91], wr: [180, 128], hp: [168, 140], kn: [172, 160], an: [171, 184] } }) + `</g>` + extra;
    const fst = (rt, extra = "") => `<g transform="rotate(${rt} 160 184)">` + person(merge(pose.stand({ front: true, x: 160, y: 184, z: .9 }), { grey: true })) + `</g>` + extra;
    const kin = (x, hl, hr) => { const k = kine(x, hl, hr); return k.b + k.a; };
    const pl = T(24, 42, "côté plégique", 8, PNK, "start");
    const A = svg(fsit(0, kin(250, [186, 94], [186, 102]) + push([186, 98], 180, RED, 1)) + T(14, 30, "assis 3 : tient seul et résiste", 8.5, GRN, "start") + T(14, 41, "aux poussées vers le côté plégique", 8.5, GRN, "start"), "Assis : cotation 3");
    const B = svg(fsit(-12, arr([220, 70], [236, 78], RED)) + T(14, 30, "assis 2 : tient seul", 8.5, RED, "start") + T(14, 41, "mais instable", 8.5, RED, "start"), "Assis : cotation 2");
    const Cc = svg(fst(-8) + T(14, 30, "debout 2 : tient seul", 8.5, RED, "start") + T(14, 41, "mais penche du côté plégique", 8.5, RED, "start") + arr([100, 100], [74, 106]), "Debout : cotation 2");
    const D = svg(fst(0) + kin(250, [196, 80], [196, 88]) + push([196, 84], 180, RED, 1) + T(14, 30, "debout 4 : résiste", 8.5, GRN, "start") + T(14, 41, "aux poussées", 8.5, GRN, "start"), "Debout : cotation 4");
    S["msp:postural"] = { views: [[A, "Assis : 0 ne tient pas · 1 tient avec aide · 2 tient seul mais instable · 3 tient seul et résiste aux poussées vers le côté plégique."], [D, "Debout : 0 ne tient pas · 1 tient avec aide · 2 tient seul mais penche du côté plégique · 3 tient seul en appui sur les 2 jambes · 4 résiste aux poussées."]],
      res: [["A", A], ["B", B], ["C", Cc], ["D", D]],
      q: { t: "Que conclus-tu ?", o: ["A : assis, cotation 3", "B : assis, cotation 2 (tient seul mais instable)", "C : debout, cotation 2 (tient seul mais penche du côté plégique)", "D : debout, cotation 4 (résiste aux poussées)", "C : debout, cotation 3"], ok: [0, 1, 2, 3] },
      tip: "Évaluer le contrôle postural de l'hémiplégique. Une cotation basse oriente le travail postural.", msp: ["postural"] };
  }

  // ======================= FONCTIONNEL / PRÉHENSION =======================
  { const armChair = (x, y = 186) => chair(x, y, 46, 44, 1) + `<rect x="${x + 4}" y="${y - 62}" width="34" height="5" rx="2" fill="#8c6a48"/><rect x="${x + 34}" y="${y - 62}" width="4" height="19" fill="#8c6a48"/>`;
    const walkP = (x, grey = true) => pr(Object.assign(merge(pose.stand({ x, y: 184, dir: 1, z: .82 }), { n: { an: [x + 13, 181], knS: -1 }, f: { an: [x - 11, 181] } }), { grey }));
    const cone = (x, y = 186) => P(`M${x - 6},${y} L${x},${y - 18} L${x + 6},${y}Z`, "#f59a4a", "#c0701e") + `<rect x="${x - 8}" y="${y - 1}" width="16" height="3" fill="#c0701e"/>`;
    const v1 = svg(armChair(40) + pr(Object.assign(merge(pose.sit({ seat: [66, 137], dir: 1 }), { n: { wr: [88, 122] } }), { grey: true })) + cone(262) + chrono(160, 56, "") + T(180, 60, "chronométré", 8, GRY, "start") + T(140, 100, "assis sur une chaise avec accoudoirs", 8, GRY, "start"), "Vue de côté : départ");
    const v2 = svg(armChair(24) + walkP(130) + arr([160, 80], [224, 80]) + cone(262) + `<path d="M60,176 H262" stroke="${RED}" stroke-width="1.6" stroke-dasharray="3 2.5"/>` + T(160, 196, "3 mètres", 8.5, RED) + T(190, 56, "marcher 3 m à vitesse habituelle", 8, GRY, "start"), "Vue de côté : marche");
    const top = svg(`<rect x="10" y="30" width="300" height="140" rx="8" fill="#eef2f8"/>` + `<rect x="24" y="86" width="26" height="28" rx="4" fill="#c9a27a" stroke="#8c6a48"/>` + `<rect x="24" y="86" width="5" height="28" fill="#8c6a48"/>` + P("M54,100 H250", "none", RED, 2.4, 'stroke-dasharray="5 3" marker-end="url(#kah)"') + `<g transform="translate(262 100)">${P("M-6,6 L0,-8 L6,6Z", "#f59a4a", "#c0701e")}</g>` +
      P("M258,106 Q230,150 150,140 Q90,134 56,114", "none", BLU, 2.4, 'stroke-dasharray="5 3" marker-end="url(#kahb)"') + T(150, 92, "3 mètres", 8.5, RED) + T(36, 130, "se rasseoir", 8, BLU) + T(36, 76, "se lever", 8, GRY) + T(262, 126, "demi-tour", 8, GRY) + chrono(150, 48, "") + T(168, 52, "temps en secondes", 8, GRY, "start"), "Vue de dessus : le parcours");
    S["msp:tug"] = { views: [[v1, "Assis sur une chaise avec accoudoirs, à vitesse habituelle, avec l'aide technique habituelle ; consignes claires, chronométré."], [v2, "Se lever, marcher 3 mètres…"], [top, "… faire demi-tour, revenir et se rasseoir."]],
      q: { t: "Une personne âgée vivant à domicile réalise le parcours en 16 secondes. Que conclus-tu ?", o: ["Risque de chute augmenté (repère > 13,5 s, seuil à adapter à la population)", "Résultat normal", "Marche limitée au domicile", "Syndrome cérébelleux"], ok: [0] },
      tip: "Évaluer la mobilité fonctionnelle et le risque de chute. Repère souvent cité : > 13,5 s = risque de chute augmenté chez la personne âgée vivant à domicile (seuil à adapter à la population). Cotation : temps en secondes.", msp: ["tug"] };
  }
  { const cone = (x, y = 186) => P(`M${x - 5},${y} L${x},${y - 15} L${x + 5},${y}Z`, "#f59a4a", "#c0701e");
    const walk = (x) => pr(Object.assign(merge(pose.stand({ x, y: 184, dir: 1, z: .82 }), { n: { an: [x + 13, 181], knS: -1 }, f: { an: [x - 11, 181] } }), { grey: true }));
    const v1 = svg(walk(140) + cone(40) + cone(100) + cone(220) + cone(280) + P("M30,186 H290", "none", RED, 1.2, "") + arr([166, 90], [206, 90]) + T(60, 197, "accélération", 7.5, GRY) + T(160, 197, "10 m chronométrés", 8, RED) + T(250, 197, "décélération", 7.5, GRY) + chrono(160, 44, "") + T(176, 48, "vitesse confortable", 8, GRY, "start"), "Vue de côté");
    const top = svg(`<rect x="10" y="60" width="300" height="70" rx="6" fill="#eef2f8"/>` + [20, 80, 240, 300].map(x => `<rect x="${x - 1}" y="56" width="2" height="78" fill="#c0701e"/>`).join("") + P("M20,95 H300", "none", BLU, 2.2, 'marker-end="url(#kahb)"') + `<rect x="80" y="86" width="160" height="18" fill="#f7c87344" stroke="#c99a3e" stroke-dasharray="3 2"/>` + T(160, 78, "10 m centraux chronométrés", 8.5, RED) + T(50, 120, "départ", 8, GRY) + T(270, 120, "arrivée", 8, GRY) + T(160, 160, "vitesse = 10 / temps (m/s)", 9, GRN) + T(160, 40, "parcours plus long que 10 m", 8.5, GRY), "Vue de dessus : le parcours");
    S["msp:tmw10"] = { views: [[v1, "Le patient marche à vitesse confortable sur un parcours plus long que 10 m ; on chronomètre les 10 m centraux (pour exclure l'accélération et la décélération)."], [top, "Vitesse = 10 / temps."]],
      q: { t: "Après AVC, un patient marche à 0,6 m/s. Que conclus-tu ?", o: ["Marche extérieure limitée (0,4 à 0,8 m/s)", "Marche limitée au domicile (< 0,4 m/s)", "Marche extérieure communautaire (> 0,8 m/s)", "Risque de chute (> 13,5 s)"], ok: [0] },
      tip: "Vitesse de marche, très liée au pronostic fonctionnel et à l'indépendance de marche. Après AVC (Perry) : < 0,4 m/s = marche limitée au domicile · 0,4 à 0,8 m/s = marche extérieure limitée · > 0,8 m/s = marche extérieure (communautaire).", msp: ["tmw10"] };
  }
  { const cube = (x, y, c = "#e5485a") => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" rx="1" fill="${c}" stroke="#fff" stroke-width=".8"/>`;
    const boxTop = (cubesL, cubesR) => `<rect x="60" y="50" width="200" height="100" rx="6" fill="#d9b88f" stroke="#8c6a48" stroke-width="2"/><rect x="156" y="46" width="8" height="108" fill="#8c6a48"/>` + cubesL.map((p, i) => cube(p[0], p[1], ["#e5485a", "#3f7fc0", "#f7c873", "#3fb6a8"][i % 4])).join("") + cubesR.map((p, i) => cube(p[0], p[1], ["#e5485a", "#3f7fc0", "#f7c873", "#3fb6a8"][i % 4])).join("");
    const L = [[80, 70], [100, 66], [120, 74], [90, 94], [112, 100], [134, 92], [78, 120], [104, 126], [128, 120], [140, 138], [86, 142]];
    const top = svg(boxTop(L, [[190, 80], [214, 100], [200, 124]]) + handTop(150, 102, 1, { dir: 1, fl: [.5, .5, .5, .5, .5], fill: SK }).replace(/^/, "") + cube(150, 84) + arr([130, 40], [188, 40]) + T(160, 190, "un par un, par-dessus la cloison", 8, GRY) + chrono(40, 176, "1 min"), "Vue de dessus");
    const sx = 100, tb = `<rect x="130" y="112" width="180" height="8" rx="3" fill="#7fd6c9" stroke="#2f9a8f"/><rect x="274" y="120" width="7" height="66" fill="${K.TBL}"/>`;
    const bx = `<rect x="184" y="98" width="100" height="14" fill="#d9b88f" stroke="#8c6a48"/><rect x="232" y="88" width="4" height="24" fill="#8c6a48"/>`;
    const side = svg(tb + bx + sitP({ n: { el: [sx + 22, 104], wr: [214, 96] } }, { sx, grey: false }) + cube(214, 88) + arr([200, 74], [250, 74]) + T(200, 56, "un seul MS à la fois", 8, GRY, "start") + chrono(60, 40, ""), "Vue de côté");
    S["msp:bbt"] = { views: [[top, "Déplacer un par un le plus de cubes possible d'un compartiment à l'autre, par-dessus la cloison, en 1 minute."], [side, "Un membre supérieur à la fois."]],
      q: { t: "Le côté atteint déplace 20 cubes en 1 minute contre 55 du côté sain. Que conclus-tu ?", o: ["Déficit de dextérité manuelle globale (grossière)", "Déficit de dextérité fine (Nine Hole Peg Test)", "Trouble de la sensibilité profonde", "Syndrome cérébelleux"], ok: [0] },
      tip: "Mesurer la dextérité manuelle globale (grossière), un membre supérieur à la fois. Cotation : nombre de cubes par minute, comparé au côté sain et aux normes (les performances diminuent avec l'âge).", msp: ["bbt"] };
  }
  { const board = (pegs) => { let o = `<rect x="70" y="50" width="130" height="110" rx="8" fill="#d9b88f" stroke="#8c6a48" stroke-width="2"/>`; for (let i = 0; i < 9; i++) { const x = 100 + (i % 3) * 36, y = 78 + Math.floor(i / 3) * 36; o += C(x, y, 5, "#8c6a48") + (pegs.includes(i) ? C(x, y, 3.2, "#e5485a", "#fff", .8) : ""); } return o; };
    const v1 = svg(board([0, 1, 2, 3]) + `<rect x="206" y="60" width="40" height="26" rx="5" fill="#d9b88f" stroke="#8c6a48"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${212 + i * 6}" y="52" width="2.4" height="12" fill="#e5485a"/>`).join("") + T(226, 100, "réserve de tiges", 7.5, GRY) + handTop(150, 120, .9, { dir: 1, fl: [.7, .7, .6, .6, .6] }).replace(/^/, "") + T(160, 182, "9 tiges dans 9 trous, puis on les retire", 8.5, GRY) + chrono(40, 176, ""), "Vue de dessus");
    S["msp:nhpt"] = { views: [[v1, "Placer 9 tiges dans 9 trous puis les retirer, le plus vite possible ; chronométré."]],
      q: { t: "À qui réserve-t-on ce test ?", o: ["Aux patients qui ont une motricité distale (au moins une cotation 1 en préhension fine)", "À tous les patients, même sans motricité de la main", "Aux seuls patients qui ont une sensibilité profonde normale", "Aux seuls patients cérébelleux"], ok: [0] },
      tip: "Mesurer la dextérité fine (préhension fine). Cotation : temps (ou nombre de tiges en 50 s). Temps allongé par rapport aux normes. Ne pas confondre avec le Box and Block Test (cubes, dextérité globale).", msp: ["nhpt"] };
  }

  // ======================= LOT 3 : sensibilité, négligence, réflexes =======================
  { const zoom = (inner, label) => { const a = [20, 134], b = [250, 122]; return svg(cap(a, b, 50, 38, SK) + `<ellipse cx="270" cy="121" rx="22" ry="18" fill="${SK}" stroke="${SKD}"/>` + inner + T(140, 184, "avant-bras du patient (gros plan)", 7.5, GRY), label); };
    const pin = (x, y) => tool("pin", [x, y]);
    const two = (e) => pin(130 - e / 2, 112) + pin(130 + e / 2, 112) + `<path d="M${130 - e / 2},112 h${e}" stroke="${PNK}" stroke-width="1.3"/>`;
    const v1 = svg(sensSide("pin", [128, 126], { o: { n: { wr: [146, 130], el: [118, 130] } } }) + T(40, 44, "yeux fermés", 8.5, PNK, "start") + T(40, 56, "une ou deux pointes, au hasard", 7.5, GRY, "start"), "Vue de côté");
    const g1 = zoom(pin(130, 112) + T(130, 52, "UNE pointe", 9, BLU), "Gros plan : une pointe");
    const g2 = zoom(two(26) + T(130, 52, "DEUX pointes en même temps, même pression", 8.5, BLU) + T(130, 63, "écart de départ : large", 7.5, GRY), "Gros plan : deux pointes");
    const A = zoom(two(14) + bubble(130, 44, "« je sens deux pointes »", GRN, 110) + T(130, 64, "écart minimal normal pour la zone", 7.5, GRN), "A : discrimination normale");
    const B = zoom(two(14) + bubble(130, 44, "« je sens une seule pointe »", RED, 120) + T(130, 64, "pointes rapprochées : écart minimal augmenté", 7.5, RED), "B : discrimination altérée");
    S["msp:nx_2pts"] = { views: [[v1, "Expliquer yeux ouverts, puis yeux fermés : poser une ou deux pointes EN MÊME TEMPS et avec la même pression, demander « que ressentez-vous ? »."], [g2, "On rapproche les pointes au fur et à mesure. Si erreur, faire ouvrir les yeux pour montrer."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : discrimination conservée", "B : écart minimal perçu augmenté par rapport au côté sain ou à la norme de la zone → trouble de la sensibilité discriminative (pariétal)", "B : trouble de la sensibilité profonde (position)", "B : héminégligence"], ok: [0, 1] },
      tip: "Cotation : écart minimal perçu (mm ou cm), par zone ; normes variables selon la zone (plus fin à la main qu'au bras). Inutile si la sensibilité superficielle est déjà très altérée. Intérêt pratique : si le patient ne distingue pas deux appuis, il peut ne pas sentir une des deux mains du kiné pendant un exercice.", msp: ["nx_2pts"] };
  }
  { // clonus achilléen / rotulien : patient en DD, kiné debout derrière la table
    const leg = (kn, an) => merge(pose.supine({ hip: [140, 128] }), { n: { kn, an }, f: { hp: [140, 131], an: [140 + 78, 134] } });
    const ach = (extra = "") => { const k = kine(262, [232, 120], [236, 128]); return k.b + tableSide(14, 306) + who(leg([180, 112], [214, 124])) + k.a + extra; };
    const rot_ = (extra = "") => { const k = kine(236, [186, 96], [192, 100]); return k.b + tableSide(14, 306) + who(leg([188, 94], [214, 128])) + k.a + extra; };
    const osc = (x, y, n, decay) => { let d = `M${x},${y}`; for (let i = 0; i < n; i++) { const a = decay ? 8 * (1 - i / n) : 8; d += ` l5,${-a} l5,${2 * a} l5,${-2 * a} l-5,${a}`.replace(/ l-5,[^ ]*$/, ""); } return P(d, "none", RED, 1.8); };
    const v1 = svg(ach(arr([248, 138], [232, 120]) + T(20, 40, "genou légèrement fléchi", 8, GRY, "start") + T(20, 51, "flexion dorsale BRUSQUE du pied,", 8, RED, "start") + T(20, 62, "puis on maintient la position", 8, RED, "start")), "Clonus achilléen");
    const v2 = svg(rot_(arr([160, 70], [186, 88]) + T(20, 40, "patient allongé : on abaisse", 8, RED, "start") + T(20, 51, "BRUSQUEMENT la rotule vers le pied", 8, RED, "start") + T(20, 62, "et on maintient", 8, RED, "start") + mark(188, 94, "rotule", -26, -22)), "Clonus rotulien");
    const rs = (extra, txt, col) => svg(ach(extra) + T(20, 40, txt[0], 8.5, col, "start") + T(20, 51, txt[1], 8, col, "start"), "Clonus achilléen");
    const A = rs("", ["absent : le pied reste immobile", "après la flexion dorsale"], GRN);
    const Bc = rs(rotArrow([232, 100], 14, 200, 340, RED) + P("M240,92 l-4,-6 l8,0 z", RED), ["épuisable : contractions rythmiques", "qui s'arrêtent en moins de 10 s (Tardieu 3)"], RED);
    const Cc = rs(rotArrow([232, 100], 14, 200, 340, RED) + P("M240,92 l-4,-6 l8,0 z", RED) + T(262, 100, "6 à 7 / s", 8, RED), ["inépuisable : contractions rythmiques", "tant que la position est maintenue (> 10 s, Tardieu 4)"], RED);
    S["msp:nx_clonus"] = { views: [[v1, "Achilléen : genou légèrement fléchi, flexion dorsale brusque du pied maintenue."], [v2, "Rotulien : patient allongé, abaisser brusquement la rotule vers le pied et maintenir."]],
      res: [["A", A], ["B", Bc], ["C", Cc]],
      q: { t: "Que conclus-tu ?", o: ["A : clonus absent", "B : clonus épuisable (Tardieu 3) → hyperréflexie", "C : contractions rythmiques involontaires (6 à 7/s) tant que la position est maintenue → clonus inépuisable (Tardieu 4) → syndrome pyramidal (stade spastique)", "C : syndrome cérébelleux"], ok: [0, 1, 2] },
      tip: "Mettre en évidence l'hyperréflexie du syndrome pyramidal. Au fauteuil, un pied qui « tremble » sur le repose-pied est souvent un clonus : on l'arrête en avançant le pied (légère flexion plantaire).", msp: ["nx_clonus"] };
  }
  { const bell = (x, y, ring) => P(`M${x - 5},${y + 4} q0,-3 1,-5 q1,-6 4,-6 q3,0 4,6 q1,2 1,5z`, "#d6a43a", "#8c6a1e", 1) + C(x, y + 6, 1.4, "#8c6a1e") + (ring ? C(x, y, 9, "none", RED, 1.6) : "");
    const others = [[40, 60, "#9aa6c4"], [60, 100, "#9aa6c4"], [110, 50, "#9aa6c4"], [140, 120, "#9aa6c4"], [90, 140, "#9aa6c4"], [170, 70, "#9aa6c4"], [200, 140, "#9aa6c4"], [250, 100, "#9aa6c4"], [230, 56, "#9aa6c4"], [280, 130, "#9aa6c4"]];
    const bells = [[34, 90], [70, 66], [58, 130], [100, 108], [126, 76], [156, 100], [186, 112], [214, 84], [244, 124], [274, 76], [262, 56]];
    const sheet = (ringFn, txt, col, label) => svg(`<rect x="16" y="30" width="288" height="136" rx="4" fill="#fff" stroke="#c4cfe8"/>` + others.map(o => C(o[0], o[1], 4, "none", o[2], 1.3)).join("") + bells.map(b => bell(b[0], b[1], ringFn(b))).join("") + T(160, 184, txt, 8.5, col), label);
    const A = sheet(() => true, "toutes les cloches entourées", GRN, "A : normal");
    const B = sheet(b => b[0] > 150, "omissions d'un hémi-espace (ici le gauche)", RED, "B : négligence gauche") + "";
    const v1 = sheet(() => false, "entourer les cloches parmi des dessins", GRY, "Test des cloches (avant)");
    const line = (mk, col, lab) => svg(`<rect x="16" y="40" width="288" height="110" rx="4" fill="#fff" stroke="#c4cfe8"/><path d="M40,95 H280" stroke="#2f2b3a" stroke-width="2.4"/><path d="M40,89 v12 M280,89 v12" stroke="#2f2b3a" stroke-width="2"/>` + (mk ? `<path d="M${mk},82 v26" stroke="${col}" stroke-width="2.4"/>` : "") + T(160, 130, mk === 160 ? "milieu marqué au centre" : "milieu déporté vers le côté sain (droit)", 8.5, col) + T(36, 72, "G", 8, GRY) + T(284, 72, "D", 8, GRY), lab);
    const lA = line(160, GRN, "A : bissection normale"), lB = line(206, RED, "B : bissection déportée");
    const clock = (half, col, lab) => svg(`<rect x="16" y="30" width="288" height="140" rx="4" fill="#fff" stroke="#c4cfe8"/>` + C(160, 100, 52, "none", "#2f2b3a", 2) + ((half ? [[12, 100, -38, 96], [1, 100, -50, 62]] : []), "") + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(h => !half || (h >= 1 && h <= 6) || h === 12).map(h => { const a = (h - 3) * 30; const p = pol([160, 100], 42, a); return T(p[0], p[1] + 3, h, 8, "#2f2b3a"); }).join("") + P("M160,100 L160,68 M160,100 L186,112", "none", "#2f2b3a", 2) + T(160, 182, lab, 8.5, col), "");
    const cA = clock(false, GRN, "horloge complète"), cB = clock(true, RED, "dessin amputé d'une moitié (côté gauche)");
    S["msp:nx_negl"] = { views: [[v1, "Test des cloches : entourer les cloches parmi des dessins ; barrage de lignes ; bissection de ligne ou « ficelle » (montrer le milieu) ; test des H ; copie de dessin (horloge, maison, bonhomme, fleur)."]],
      res: [["A", A], ["B", B], ["C", lB], ["D", cB]],
      q: { t: "Que conclus-tu ?", o: ["A : pas de négligence", "B : omissions d'un hémi-espace → héminégligence (souvent gauche, après lésion de l'hémisphère droit)", "C : milieu déporté vers le côté sain → héminégligence", "D : dessin amputé d'une moitié → héminégligence", "B : hémianopsie, car le patient compense en tournant la tête"], ok: [0, 1, 2, 3] },
      tip: "Observer aussi le constat : regard dévié, ne se retourne pas quand on l'appelle du côté négligé. Cotation : nombre d'omissions et côté des omissions ; décalage du milieu en bissection. Ne pas confondre avec une hémianopsie (le patient hémianopsique compense en tournant la tête). Un héminégligent surestime ses troubles sensitifs (défaut d'attention).", msp: ["nx_negl"] };
  }

  // ---------- gestes divers ----------
  { const fr = (o, closed) => who(merge(pose.stand({ front: true, x: 120, y: 184, z: .9 }), Object.assign({ grey: true }, o)), closed);
    const g = svg(fr({ n: { sh: [105, 57], el: [100, 82], wr: [114, 70] }, f: { sh: [135, 57], el: [140, 82], wr: [150, 100] } }) + bolt(150, 40, .8) + bubble(200, 50, "toux, rire, éternuement", RED, 120) + T(190, 120, "diffusion de la contraction à tout", 8, RED, "start") + T(190, 131, "l'hémicorps : flexion du MS", 8, RED, "start") + T(190, 142, "et extension du MI", 8, RED, "start"), "Syncinésies globales");
    const c = svg(fr({ n: { sh: [105, 57], el: [98, 80], wr: [110, 66] }, f: { sh: [135, 57], wr: [140, 22] } }) + arr([162, 60], [162, 30]) + T(190, 70, "le patient lève le bras sain :", 8, GRY, "start") + T(190, 81, "le coude de l'autre MS", 8, RED, "start") + T(190, 92, "se fléchit (syncinésie de", 8, RED, "start") + T(190, 103, "coordination)", 8, RED, "start"), "Syncinésies de coordination");
    const im = svg(fr({ n: { sh: [105, 57], wr: [92, 12] }, f: { sh: [135, 57], wr: [148, 12] } }) + T(190, 70, "on demande le geste au côté", 8, GRY, "start") + T(190, 81, "atteint : le côté sain", 8, GRY, "start") + T(190, 92, "reproduit le même geste", 8, RED, "start") + T(190, 103, "(syncinésie d'imitation)", 8, RED, "start"), "Syncinésies d'imitation");
    S["msp:nx_syncin"] = { views: [[g, "Globales : quand le patient tousse, rit, bâille, éternue ou fait un effort brusque (diffusion de la contraction à tout l'hémicorps, flexion du MS et extension du MI)."], [c, "De coordination : pendant les mouvements volontaires (ex. lever le bras entraîne la flexion du coude)."], [im, "D'imitation : le côté sain reproduit le geste demandé au côté atteint (ou l'inverse)."]],
      q: { t: "Quand le patient tousse, tout l'hémicorps se contracte (flexion du MS, extension du MI). De quelle syncinésie s'agit-il ?", o: ["Syncinésie globale", "Syncinésie de coordination", "Syncinésie d'imitation", "Clonus"], ok: [0] },
      tip: "Pas de test à proprement parler : on observe. Perte de sélectivité du syndrome pyramidal ; les globales annoncent le schéma spastique à venir. Dire à l'examen ce qu'on regarde et ce qu'on en conclut. Les syncinésies de coordination font « tricher » le patient dans les exercices bimanuels.", msp: ["nx_syncin"] };
  }
  { const key = (x, y, r = 1) => `<g transform="translate(${x} ${y}) scale(${r})">${C(-12, 0, 6, "none", "#8a8f99", 3)}<rect x="-6" y="-2" width="26" height="4" fill="#8a8f99"/><rect x="14" y="2" width="3" height="6" fill="#8a8f99"/><rect x="9" y="2" width="3" height="5" fill="#8a8f99"/></g>`;
    const coin = (x, y) => C(x, y, 7, "#e0c36a", "#a8892a", 1.4), pen = (x, y) => `<rect x="${x}" y="${y}" width="34" height="5" rx="2" fill="#e5485a" stroke="#9c2a37"/><path d="M${x + 34},${y} l6,2.5 l-6,2.5z" fill="#f2c6a0"/>`;
    const zoom = (txt, col, ans) => svg(`<rect x="200" y="36" width="104" height="44" rx="6" fill="#fff" stroke="#c4cfe8"/>` + key(224, 58, .7) + coin(262, 58) + pen(262, 68) + T(252, 94, "objets usuels", 7.5, GRY) +
      handTop(110, 118, 1.7, { dir: 1, fl: [.5, .6, .6, .6, .6] }) + key(118, 120, .8) + bubble(110, 56, ans, col, 130) + T(110, 190, txt, 8, GRY), "Gros plan : main du patient, yeux fermés");
    const A = zoom("sensibilité superficielle conservée", GRN, "« c'est une clé »"), B = zoom("sensibilité superficielle conservée", RED, "« je ne sais pas… »");
    const sx = 96, tb = `<rect x="130" y="112" width="170" height="8" rx="3" fill="#7fd6c9" stroke="#2f9a8f"/><rect x="274" y="120" width="7" height="66" fill="${K.TBL}"/>`;
    const v1 = svg(tb + sitP({ n: { el: [sx + 20, 104], wr: [sx + 40, 108] } }, { sx, closed: true }) + key(166, 100, .7) + T(170, 56, "yeux fermés : objet usuel", 8, GRY, "start") + T(170, 67, "placé dans la main", 8, GRY, "start"), "Vue de côté");
    S["msp:nx_stereo"] = { views: [[v1, "Yeux fermés, placer un objet usuel dans la main (clé, pièce, crayon) et demander de le nommer ou de le retrouver parmi d'autres."]], res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : objet reconnu, stéréognosie normale", "B : objets non reconnus alors que la sensibilité superficielle est conservée → astéréognosie, atteinte du cortex pariétal associatif", "B : trouble de la sensibilité superficielle seule", "B : héminégligence"], ok: [0, 1] },
      tip: "Cotation : nombre d'objets reconnus. Ininterprétable si la sensibilité superficielle ou la motricité de la main sont très altérées.", msp: ["nx_stereo"] };
  }
  { const sc = (kind, p, txt, y0) => sensSide(kind, p, { o: { n: { wr: [146, 130], el: [118, 130] } } });
    const k = kine(214, [250, 120], [172, 90]);
    const leg = (pt) => svg(k.b + tableSide(14, 306) + who(merge(pose.supine({ hip: [130, 128] }), { n: { an: [208, 124] } }), true) + tool("fork", [pt[0], pt[1] - 14]).replace("", "") + k.a + mark(208, 124, "malléole", 24, -28), "Vue de côté : malléole");
    const kk = kine(214, [250, 120], [200, 78]);
    const v1 = svg(kk.b + tableSide(14, 306) + who(merge(pose.supine({ hip: [130, 128] }), { n: { an: [208, 124] } }), true) + fork([204, 108], 0, 1) + kk.a + mark(208, 124, "malléole", -30, -34) + T(20, 40, "diapason mis en vibration,", 8, GRY, "start") + T(20, 51, "posé sur un relief osseux", 8, GRY, "start"), "Vue de côté : malléole");
    const kn = kine(214, [250, 120], [170, 70]);
    const v2 = svg(kn.b + tableSide(14, 306) + who(merge(pose.supine({ hip: [130, 128] }), { n: { an: [208, 124] } }), true) + fork([172, 108], 0, 1) + kn.a + mark(172, 124, "tubérosité tibiale", -40, -40) + T(20, 40, "ou tubérosité tibiale, styloïde", 8, GRY, "start") + T(20, 51, "(« dites-moi quand ça s'arrête »)", 8, GRY, "start"), "Vue de côté : tubérosité tibiale");
    S["msp:nx_pallest"] = { views: [[v1, "Diapason mis en vibration et posé sur un relief osseux (malléole, tubérosité tibiale, styloïde) ; le patient dit quand il sent la vibration et quand elle s'arrête."], [v2, "On compare au côté sain."]],
      q: { t: "Le patient ne perçoit pas la vibration, ou moins longtemps que du côté sain. Que conclus-tu ?", o: ["Atteinte des voies de la sensibilité profonde (centrale ou périphérique)", "Trouble de la sensibilité thermique", "Héminégligence", "Syndrome cérébelleux"], ok: [0] },
      tip: "Évaluer la sensibilité vibratoire (sensibilité profonde). Cotation : perçue / non perçue, durée de perception (comparaison D/G). Plus utilisé en périphérique (polyneuropathie) qu'en AVC.", msp: ["nx_pallest"] };
  }
  { const fr = (o, closed = true) => who(merge(pose.stand({ front: true, x: 160, y: 184, z: .9 }), o), closed);
    const th = [124, 42];
    const base = (fw, extra, lab) => svg(fr({ n: { sh: [147, 57], wr: [th[0] - 4, th[1] + 4] }, f: { sh: [173, 57], wr: fw } }) + C(th[0], th[1], 3.2, "#c0306a", "#fff", 1.2) + extra, lab);
    const v1 = svg(fr({ n: { sh: [147, 57], wr: [th[0] - 4, th[1] + 4] }, f: { sh: [173, 57], wr: [172, 108] } }) + C(th[0], th[1], 3.2, "#c0306a", "#fff", 1.2) + mark(th[0], th[1], "pouce du MS placé", -26, -12) + T(200, 60, "yeux fermés : le kiné place", 8, GRY, "start") + T(200, 71, "le MS atteint dans une position", 8, GRY, "start") + T(200, 82, "puis le patient va saisir son", 8, GRY, "start") + T(200, 93, "pouce avec l'autre main", 8, GRY, "start"), "Vue de face");
    const A = base([th[0] + 6, th[1] + 6], T(200, 60, "saisit le pouce du premier coup", 8, GRN, "start"), "A : réussi");
    const B = base([th[0] + 30, th[1] - 6], zig([th[0] + 30, th[1] - 20], [th[0] + 10, th[1] - 28], 4, 5) + T(200, 60, "tâtonne, manque le pouce", 8, RED, "start"), "B : tâtonnements");
    S["msp:nx_pouce"] = { views: [[v1, "Yeux fermés, l'examinateur place le MS atteint dans une position ; le patient doit aller saisir son pouce avec l'autre main."]], res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : réussi du premier coup → sens de position conservé", "B : la main saine cherche, tâtonne ou manque le pouce → trouble de la sensibilité profonde (ataxie sensitive) du MS placé", "B : syndrome cérébelleux", "B : héminégligence"], ok: [0, 1] },
      tip: "Évaluer la sensibilité profonde (position) du MS atteint. Cotation : réussi du premier coup / tâtonnements / échec. Suppose une bonne motricité et une bonne sensibilité du côté qui cherche.", msp: ["nx_pouce"] };
  }
  { const sx = 96, nA = { n: { el: [sx + 24, 84], wr: [sx + 48, 84] }, f: { el: [sx + 24, 84], wr: [sx + 48, 84] } };
    const sd = (o, ex = "") => svg(sitP(o, { sx, closed: true }) + ex, "Vue de côté");
    const v1 = sd(nA, T(190, 56, "bras tendus devant soi, paumes", 8, GRY, "start") + T(190, 67, "vers le haut, au même niveau", 8, GRY, "start") + T(190, 78, "puis yeux fermés", 8, PNK, "start") + `<path d="M${sx + 52},79 q8,-3 14,0" stroke="${PNK}" fill="none"/>`);
    const A = sd(nA, T(190, 56, "les bras restent au même niveau", 8, GRN, "start"));
    const B = sd({ n: { el: [sx + 22, 94], wr: [sx + 42, 112] }, f: { el: [sx + 24, 84], wr: [sx + 48, 84] } }, arr([sx + 62, 90], [sx + 62, 114]) + T(190, 56, "un bras dérive (chute, pronation,", 8, RED, "start") + T(190, 67, "doigts qui rampent : main instable", 8, RED, "start") + T(190, 78, "ataxique)", 8, RED, "start"));
    const top = (dev) => `<g transform="rotate(${dev} 60 100)">` + cap([60, 90], [200, 90], 12, 9, SK) + cap([60, 110], [200, 110], 12, 9, SK) + `<ellipse cx="206" cy="90" rx="9" ry="6" fill="${SK}" stroke="${SKD}"/><ellipse cx="206" cy="110" rx="9" ry="6" fill="${SK}" stroke="${SKD}"/>` + cap([212, 90], [232, 90], 4, 3, SK) + cap([212, 110], [232, 110], 4, 3, SK) + `</g>`;
    const ref = `<path d="M240,70 V150" stroke="#8a8f99" stroke-dasharray="3 2.5"/>`;
    const C1 = svg(ref + top(0) + T(150, 150, "index pointés, bras tendus, face au kiné (repère)", 8, GRY) + T(160, 178, "yeux fermés, ~20 s, 3 essais", 8, PNK), "Vue de dessus : départ");
    const C2 = svg(ref + top(11) + arr([250, 112], [270, 132], RED, 6) + T(160, 178, "les deux index dévient du même côté à chaque essai", 8, RED), "Vue de dessus : déviation");
    S["msp:nx_brasT"] = { views: [[v1, "Bras tendus devant soi, paumes vers le haut, l'un à côté de l'autre au même niveau, puis yeux fermés."], [C1, "Variante nm_index (déviation des index) : assis ou debout, bras tendus devant, index pointés ; le kiné se place en face dans la même position (repère). Yeux fermés, ~20 secondes, 3 essais."]],
      res: [["A", A], ["B", B], ["C", C2]],
      q: { t: "Que conclus-tu ?", o: ["A : les bras restent au même niveau → négatif", "B : un bras dérive (chute, pronation, mouvements reptatoires des doigts) → trouble de la proprioception ou parésie discrète", "C : les deux index dévient du même côté à chaque essai (déviation horizontale) → syndrome vestibulaire (côté atteint dans l'atteinte périphérique)", "C : déviation asymétrique → atteinte périphérique"], ok: [0, 1, 2] },
      tip: "Bras tendus : bien différencier trouble du tonus et trouble de commande ; donner les consignes avant de fermer les yeux. Épreuve des index : positif si les deux index dévient du même côté à chaque essai (côté atteint dans l'atteinte périphérique, déviation horizontale) ; asymétrique dans l'atteinte centrale.", msp: ["nx_brasT", "nm_index"] };
  }
  { const sx = 96, jam = (x, y) => `<rect x="${x - 4}" y="${y - 12}" width="8" height="26" rx="3" fill="#8a8f99" stroke="#5a6b7f"/>` + C(x + 11, y - 4, 9, "#fff", "#5a6b7f", 1.4) + P(`M${x + 11},${y - 4} l5,-4`, "none", RED, 1.4);
    const v1 = svg(sitP({ n: { el: [sx + 3, 110], wr: [sx + 27, 110] } }, { sx }) + jam(sx + 34, 110) + T(190, 44, "coude fléchi à 90°", 8, PNK, "start") + T(190, 56, "patient assis, avant-bras neutre", 8, GRY, "start") + T(190, 67, "serrer au maximum, 3 fois", 8, GRY, "start") + T(190, 78, "noter la position", 8, GRY, "start"), "Vue de côté");
    const zm = svg(handTop(110, 100, 1.8, { dir: 1, fl: [.8, .8, .8, .8, .8] }) + `<rect x="170" y="62" width="14" height="76" rx="6" fill="#8a8f99" stroke="#5a6b7f"/>` + C(240, 96, 28, "#fff", "#5a6b7f", 2) + P("M240,96 l16,-14", "none", RED, 2.4) + T(240, 140, "force en kg", 8, GRY) + T(110, 176, "préhension globale, côté sain puis atteint", 8, GRY), "Gros plan : dynamomètre");
    S["msp:nx_jamar"] = { views: [[v1, "Patient assis, coude fléchi à 90°, avant-bras neutre ; serrer au maximum 3 fois ; noter la position (la force varie avec la position du poignet et de l'avant-bras)."], [zm, "Force en kg, comparée au côté sain."]],
      q: { t: "Quelle est la position de test décrite ?", o: ["Assis, coude fléchi à 90°, avant-bras neutre, 3 serrages maximaux, position notée", "Debout, bras tendus, un seul serrage", "Assis, coude en extension, avant-bras en pronation, 10 serrages", "Décubitus dorsal, bras le long du corps"], ok: [0] },
      tip: "Mesurer la force de préhension globale. Asymétrie de force = déficit de préhension globale. En pathologie centrale, la force n'est pas le cœur du problème : préférer le Bobath (balle de tennis) et noter la qualité de la prise et du lâcher.", msp: ["nx_jamar"] };
  }

  // ======================= VESTIBULAIRE / EXTRAPYRAMIDAL =======================
  { // vue de dessus d'un patient debout (tête vers le haut de l'image), centre (x,y), rotation deg
    const topFig = (x, y, deg = 0, col = TEE) => `<g transform="translate(${x} ${y}) rotate(${deg})"><ellipse cx="0" cy="12" rx="5" ry="3.5" fill="#3b3e4a"/><ellipse cx="0" cy="12" rx="5" ry="3.5" fill="#3b3e4a" transform="translate(7 0)"/>` + cap([-12, -2], [-10, -26], 7, 6, SK) + cap([12, -2], [10, -26], 7, 6, SK) + `<ellipse cx="0" cy="0" rx="17" ry="8" fill="${col}" stroke="${TEED}"/>` + C(0, -2, 8, SK, SKD) + P("M-8,-2 a8,8 0 0 1 16,0 q-8,-3 -16,0z", "#4a3326") + `</g>`;
    const wheel = (x, y, R, rays) => C(x, y, R, "#fff", "#c4cfe8", 1.4) + rays.map(a => { const p = pol([x, y], R, a); return `<path d="M${x},${y} L${f(p[0])},${f(p[1])}" stroke="#c4cfe8"/>`; }).join("");
    const rays = [0, 45, 90, 135, 180, 225, 270, 315];
    const stepP = (x, hipy = 106) => { const o = Object.assign(merge(pose.stand({ x, y: 184, dir: 1 }), { n: { hp: [x + 2, hipy], kn: pol([x + 2, hipy], 40, 40), an: pol(pol([x + 2, hipy], 40, 40), 38, 95), knS: -1 }, f: { an: [x - 2, 181] } }), {}); o.n.wr = [x + 50, 68]; o.f.wr = [x + 48, 70]; return pr(o, true); };
    const v1 = svg(stepP(130) + arr([180, 82], [226, 82]) + T(180, 56, "yeux fermés, bras tendus à 90°", 8, PNK, "start") + T(180, 100, "genoux montés", 8, GRY, "start") + T(180, 111, "(hanche ≈ 45°)", 8, GRY, "start"), "Vue de côté : piétinement");
    const v2 = svg(wheel(160, 105, 80, rays) + topFig(160, 105) + T(160, 24, "cercle au sol, 8 rayons de 1 m", 8, GRY) + T(160, 196, "50 pas sur place, pieds joints, yeux fermés", 8, PNK), "Vue de dessus : départ");
    const A = svg(wheel(160, 105, 80, rays) + topFig(160, 105) + T(160, 196, "reste au centre, rotation faible : négatif", 8.5, GRN), "A : normal");
    const B = svg(wheel(160, 105, 80, rays) + topFig(160, 105, 0, "#bfe6e0").replace(/<g /, '<g opacity=".4" ') + topFig(214, 70, 55) + P("M170,98 Q200,90 206,76", "none", RED, 1.8, 'marker-end="url(#kah)"') + rotArrow([214, 70], 34, -100, -30) + T(160, 196, "rotation > 45° et/ou déplacement > 1 m : positif", 8.5, RED), "B : déviation");
    S["msp:nm_fukuda"] = { views: [[v2, "Cercle tracé au sol avec 8 rayons de 1 m. Patient au centre, pieds joints, bras tendus à 90° de flexion, yeux fermés."], [v1, "Il piétine sur place 50 pas en montant les genoux (flexion de hanche d'environ 45°). Le kiné montre le test avant, ne donne aucune indication pendant, et arrête si risque de chute."]],
      res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : rotation > 45° et/ou déplacement > 1 m, du côté de la lésion → syndrome vestibulaire (périphérique surtout)", "B : troubles dès le début, peu majorés yeux fermés, non latéralisés → syndrome vestibulaire", "B : le côté de la rotation est le côté sain"], ok: [0, 1] },
      tip: "Test de dépistage : peu spécifique à lui seul (faire aussi Romberg, index, marche en étoile). Chez le cérébelleux : troubles dès le début, peu majorés yeux fermés, non latéralisés. Cotation : angle de rotation et déplacement à la fin des 50 pas.", msp: ["nm_fukuda"] };
  }
  { const fig = (x, y, deg = 0) => `<g transform="translate(${x} ${y}) rotate(${deg})"><ellipse cx="0" cy="14" rx="9" ry="3.5" fill="#3b3e4a"/>` + cap([-12, -2], [-10, -22], 6, 5, SK) + cap([12, -2], [10, -22], 6, 5, SK) + `<ellipse cx="0" cy="0" rx="15" ry="7" fill="${TEE}" stroke="${TEED}"/>` + C(0, -2, 7, SK, SKD) + P("M-7,-2 a7,7 0 0 1 14,0 q-7,-3 -14,0z", "#4a3326") + `</g>`;
    const base = (paths, txt, col, lab) => svg(`<rect x="14" y="26" width="292" height="150" rx="8" fill="#fff" stroke="#c4cfe8"/>` + paths + fig(160, 100) + T(160, 190, txt, 8.5, col), lab);
    const dirs = [-90, -30, 30, 90, 150, 210];
    const ray = (a, dev) => { const p = pol([160, 100], 60, a), q = pol([160, 100], 60, a + dev); return `<path d="M160,100 L${f(p[0])},${f(p[1])}" stroke="#c4cfe8" stroke-width="3" stroke-dasharray="3 3"/>` + (dev ? P(`M160,100 L${f(q[0])},${f(q[1])}`, "none", RED, 2) : P(`M160,100 L${f(q[0])},${f(q[1])}`, "none", GRN, 2)); };
    const v1 = base(`<path d="M160,36 V164" stroke="#2f9a8f" stroke-width="3" stroke-dasharray="4 3"/>` + arr([176, 90], [176, 54]) + arr([176, 110], [176, 146], BLU), "3 pas en avant puis 3 pas en arrière sur une ligne, yeux fermés", PNK, "Vue de dessus : départ");
    const A = base([-90, 90].map(a => ray(a, 0)).join(""), "retour sur la ligne à chaque fois : négatif", GRN, "A : normal");
    const B = base([-90, -30, 30, 90, 150, 210].map((a, i) => ray(a, 14 + i * 3)).join(""), "les trajets dessinent une étoile : positif", RED, "B : marche en étoile");
    S["msp:nm_etoile"] = { views: [[v1, "Yeux fermés, le patient fait 3 pas en avant puis 3 pas en arrière sur une ligne, plusieurs fois de suite (d'abord yeux ouverts pour comparer). Le kiné sécurise."]], res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : trajectoire sur la ligne → négatif", "B : les trajets dessinent une étoile, déviation progressive du côté atteint → syndrome vestibulaire", "B : syndrome cérébelleux, non latéralisé", "B : test impossible en cas de vertiges intenses → positif"], ok: [0, 1] },
      tip: "Révéler une déviation vestibulaire à la marche quand la vue est supprimée. Impossible si vertiges intenses. Test clinique d'orientation.", msp: ["nm_etoile"] };
  }
  { const sx = 96, kx = 218;
    const base = (extra, txt, col, lab) => { const k = kine(kx, [sx + 31, 112], [sx + 35, 106]); return svg(k.b + sitP({ n: { el: [sx + 3, 109], wr: [sx + 27, 109] }, f: { el: [sx + 18, 98], wr: [sx + 30, 76] } }, { sx }) + k.a + extra + txt.map((t, i) => T(14, 34 + i * 11, t, 8, i ? GRY : col, "start")).join(""), lab); };
    const saw = (x, y) => P(`M${x},${y} l4,-6 l4,12 l4,-12 l4,12 l4,-6`, "none", RED, 1.8);
    const v1 = base(rotArrow([sx + 42, 76], 11, -100, 100) + rotArrow([sx + 48, 109], 0.1, 0, 1).replace(/.*/, ""), ["le kiné mobilise passivement un segment (coude)", "pendant que l'autre main fait les marionnettes"], PNK, "Vue de côté");
    const A = base("", ["résistance inchangée pendant le mouvement", "controlatéral : négatif"], GRN, "A : absente");
    const B = base(saw(sx + 38, 130) + rotArrow([sx + 42, 76], 11, -100, 100), ["la rigidité (résistance cédant par à-coups)", "apparaît ou augmente : positif"], RED, "B : rigidité majorée");
    S["msp:nm_froment"] = { views: [[v1, "Le kiné mobilise passivement un segment (coude, poignet) pendant que le patient fait un mouvement volontaire de l'autre membre (marionnettes de l'autre main, ouvrir-fermer la main) ou un effort mental (répondre à des questions, compter)."]], res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : rigidité inchangée → négatif", "B : la rigidité (résistance cédant par à-coups) apparaît ou augmente pendant le mouvement controlatéral ou l'effort mental → syndrome extrapyramidal (Parkinson)", "B : spasticité pyramidale", "B : syndrome cérébelleux"], ok: [0, 1] },
      tip: "Révéler ou majorer une rigidité extrapyramidale (roue dentée) peu visible. Cotation : présent / absent ; léger, modéré, sévère ; unilatéral ou bilatéral. Manœuvre de sensibilisation ; pas de cotation standardisée dans les cours.", msp: ["nm_froment"] };
  }
  { const wallL = `<rect x="0" y="0" width="52" height="186" fill="#e9e4f5"/>`;
    const pt = (x, o = {}, rt = 0) => `<g transform="rotate(${rt} ${x} 184)">` + pr(Object.assign(merge(pose.stand({ x, y: 184, dir: 1 }), o), { grey: true })) + `</g>`;
    const kin = (x, rt = 0) => { const o = merge(pose.stand({ x, y: 184, dir: 1, kind: "kine" }), { n: { wr: [x + 38, 58], elS: -1 }, f: { wr: [x + 40, 62], elS: -1 } }); return pr(o); };
    const v1 = svg(wallL + kin(92) + pt(130) + push([114, 64], 180, RED, 1).replace(/^/, "") + T(150, 40, "pull test : le kiné tire brusquement", 8, RED, "start") + T(150, 51, "les épaules vers l'arrière", 8, RED, "start") + T(40, 40, "", 8), "Vue de côté");
    const feet = (xs) => xs.map(([x, n]) => `<ellipse cx="${x}" cy="182" rx="9" ry="3" fill="#8a8f99" opacity=".6"/>` + T(x, 196, n, 7.5, GRN)).join("");
    const A = svg(wallL + kin(92) + pt(150, { n: { an: [141, 182] } }) + feet([[128, 1], [112, 2]]).replace(/GRN/g, "") + T(160, 40, "1 ou 2 pas de rattrapage", 8.5, GRN, "start") + T(160, 51, "(normal)", 8, GRN, "start"), "A : réaction posturale normale");
    const B = svg(wallL + kin(92) + pt(142, {}, -16) + arr([200, 100], [170, 122]) + T(160, 40, "pas de rattrapage multiples ou", 8.5, RED, "start") + T(160, 51, "chute en bloc : rétropulsion", 8.5, RED, "start"), "B : rétropulsion");
    S["msp:nm_pull"] = { views: [[v1, "Patient debout, pieds légèrement écartés, yeux ouverts, prévenu. Le kiné, derrière lui (avec un mur ou une aide derrière soi), tire brusquement les épaules vers l'arrière et observe la réaction."]], res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : 1 ou 2 pas de rattrapage → normal (complément hors cours)", "B : pas de rattrapage multiples ou chute en bloc → perte des réactions posturales (rétropulsion), instabilité posturale parkinsonienne (stade III et plus)", "B : syndrome cérébelleux", "A : rétropulsion"], ok: [0, 1] },
      tip: "Évaluer les réactions posturales vers l'arrière chez le parkinsonien. Cotation : nombre de pas de rattrapage (complément hors cours : normal si 1 ou 2 pas ; anormal si 3 pas ou plus, ou chute sans réaction). À faire en sécurité.", msp: ["nm_pull"] };
  }

  // ======================= SENSIBILITÉ (suite) =======================
  { const zoomF = (inner, lab, extra = "") => svg(cap([20, 134], [250, 122], 50, 38, SK) + `<ellipse cx="270" cy="121" rx="22" ry="18" fill="${SK}" stroke="${SKD}"/>` + inner + extra + T(140, 184, "avant-bras du patient (gros plan)", 7.5, GRY), lab);
    const big = (inner, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
    const base = (kind, o = {}) => sensSide(kind, [128, 126], { o: { n: { wr: [146, 130], el: [118, 130] } } });
    // kinesthésie
    { const k = kine(190, [164, 100], [176, 96]);
      const sup = (wr, ex = "") => svg(k.b + tableSide() + who(merge(pose.supine({ hip: [130, 128] }), { n: { el: [88, 118], wr } }), true) + k.a + ex, "Vue de côté");
      const v1 = sup([112, 90], arr([100, 72], [124, 60]) + T(14, 34, "yeux fermés : le kiné refait l'un des", 8, PNK, "start") + T(14, 45, "3 mouvements, le patient dit lequel", 8, PNK, "start"));
      const num = (txt, a, b) => svg(arr(a, b) + T(160, 40, txt, 9.5, BLU) + T(160, 160, "mouvement montré yeux ouverts", 8, GRY), "");
      S["msp:ns_kinesth"] = { views: [[v1, "Le kiné réalise 3 mouvements différents avec le membre du patient (montrés yeux ouverts) ; yeux fermés, il refait un des mouvements et le patient dit lequel."]],
        q: { t: "Que conclus-tu si le patient se trompe sur le mouvement réalisé ?", o: ["Trouble de la kinesthésie → atteinte de la sensibilité profonde (sens du mouvement)", "Trouble de la sensibilité thermique", "Astéréognosie", "Héminégligence"], ok: [0] },
        tip: "Évaluer la perception du mouvement (sensibilité profonde). Cotation : bonnes réponses sur le nombre d'essais. En séance, on peut aussi demander pendant les mobilisations : « Sentez-vous que je bouge votre bras ? ». Peut être perturbée par une dystonie spastique (CR 17/10/2024).", msp: ["ns_kinesth"] }; }
    // hallux
    { const foot = (hal, n, txt) => { const tip = [70 + 66 * 1.6 + 17 * 1.6 * Math.cos(hal * Math.PI / 180), 150 - 4 * 1.6 - 17 * 1.6 * Math.sin(hal * Math.PI / 180)];
        return svg(footSide(70, 150, 1.6, { hal, others: 20 }) + cap([tip[0] + 36, tip[1] - 16], [tip[0] - 4, tip[1] - 7], 8, 7, "#f6d2b4") + cap([tip[0] + 36, tip[1] + 14], [tip[0] - 4, tip[1] + 6], 8, 7, "#f6d2b4") + T(250, 50, n, 14, BLU) + T(250, 64, txt, 8.5, GRY) + T(140, 30, "prise latérale sur la phalange", 7.5, GRY, "start") + T(140, 41, "(pas sur la pulpe)", 7.5, GRY, "start"), "Position " + n); };
      const p1 = foot(-28, "1", "flexion maximale"), p2 = foot(0, "2", "neutre"), p3 = foot(40, "3", "extension maximale");
      S["msp:ns_hallux"] = { views: [[p1, "Montrer yeux ouverts les 3 positions du gros orteil : 1 flexion maximale…"], [p2, "… 2 neutre…"], [p3, "… 3 extension maximale. Puis yeux fermés : placer l'orteil dans une position et faire dire 1, 2 ou 3. Bien mélanger les positions, sans pousser ni trop appuyer."]],
        q: { t: "Yeux fermés, l'orteil est placé en extension maximale ; le patient répond « 1 ». Que conclus-tu ?", o: ["Erreur : trouble de la sensibilité profonde (statesthésie) distale ; si le résultat est mauvais, remonter (genou, hanche)", "Réponse correcte", "Trouble de la sensibilité thermique", "Un 10/10 exclut tout trouble"], ok: [0] },
        tip: "Évaluer le sens de position (statesthésie) à l'extrémité du MI. Cotation : erreurs sur le nombre d'essais (ex. sur 5 ou sur 10). Un 10/10 n'exclut pas un trouble : si le patient se plaint encore, affiner (5 positions, positions plus rapprochées).", msp: ["ns_hallux"] }; }
    // réglettes
    { const reg = [[110, 14, "1"], [150, 26, "2"], [190, 38, "3"]].map(([x, h, n]) => `<rect x="${x - 14}" y="${150 - h}" width="28" height="${h}" rx="2" fill="#d9b88f" stroke="#8c6a48"/>` + T(x, 168, n, 9, GRY)).join("");
      const v1 = svg(reg + T(160, 50, "3 réglettes (languettes) de hauteurs différentes", 8.5, GRY) + T(160, 64, "montrées yeux ouverts", 8, GRY), "Les réglettes");
      const v2 = svg(handTop(110, 100, 1.8, { dir: 1, fl: [.6, .6, .8, .8, .8] }) + `<rect x="162" y="80" width="30" height="8" rx="2" fill="#d9b88f" stroke="#8c6a48"/>` + T(160, 40, "yeux fermés : une réglette sous un doigt", 8.5, PNK) + T(160, 52, "ou entre deux doigts (pince pouce-index)", 8.5, PNK) + T(160, 176, "le patient dit laquelle (1, 2 ou 3)", 8, GRY), "Gros plan : pince pouce-index");
      S["msp:ns_reglettes"] = { views: [[v1, "Montrer yeux ouverts 3 réglettes ou languettes de hauteurs différentes (1, 2, 3)."], [v2, "Yeux fermés, en placer une sous un doigt ou entre deux doigts (par exemple la pince pouce-index) et faire dire laquelle."]],
        q: { t: "Le patient se trompe de réglette. Que conclus-tu ?", o: ["Trouble de la sensibilité profonde fine des doigts (atteinte proprioceptive distale du MS)", "Trouble de la sensibilité thermique", "Syndrome cérébelleux", "Héminégligence"], ok: [0] },
        tip: "Évaluer finement la sensibilité profonde des doigts (hauteur, épaisseur). Cotation : bonnes réponses sur le nombre d'essais. Sert aussi d'exercice (adaptation de Perfetti) ; les languettes sont plus fines que les balles.", msp: ["ns_reglettes"] }; }
    // toux
    { const k = kine(160, [124, 112], [140, 112]); const bd = (txt) => svg(k.b + tableSide() + who(merge(pose.supine({ hip: [150, 128] }), {})) + k.a + bubble(60, 80, txt, RED, 70) + bolt(76, 100, .7) + mark(130, 120, "abdominaux", -30, 28) + T(180, 52, "mains au contact de l'abdomen", 8, GRY, "start") + T(180, 63, "on apprécie la contraction et", 8, GRY, "start") + T(180, 74, "l'efficacité de la toux", 8, GRY, "start"), "Vue de côté");
      S["msp:ns_toux"] = { views: [[bd("« toussez »"), "Les mains du kiné au contact de l'abdomen du patient, on lui demande de tousser ; on apprécie la contraction des abdominaux et l'efficacité de la toux."]],
        q: { t: "La toux est faible ou inefficace. Que conclus-tu ?", o: ["Faiblesse des abdominaux (muscles expiratoires) : risque d'encombrement, kiné respiratoire prioritaire", "Syndrome vestibulaire", "Trouble de la sensibilité profonde", "Toux normale"], ok: [0] },
        tip: "Dans le Guillain-Barré, le testing des abdos est le plus important, il doit être fait en premier dans le bilan musculaire (CR 17/10/2024). Description : toux efficace, faible ou inefficace ; expectoration seule possible ou non.", msp: ["ns_toux"] }; }
    // thermique
    { const pk = (hot, x, ans, col) => zoomF(big(tool("pack", [0, 0], { hot }), x, 108, 2) + bubble(130, 40, ans, col, 70), (hot ? "Pack chaud" : "Pack froid (à travers un linge)"));
      const H = pk(true, 130, "« chaud »", GRN), Co = pk(false, 130, "« froid »", GRN), Bx = pk(false, 130, "« chaud »", RED);
      S["msp:ns_thermique"] = { views: [[H, "Packs ou objets chauds et froids (selon le matériel) appliqués au hasard, yeux fermés, 10 fois sur 3 segments."], [Co, "Le froid se pose toujours à travers un linge, sinon il déclenche la voie nociceptive."]], res: [["A", Co], ["B", Bx]],
        q: { t: "Que conclus-tu ?", o: ["A : réponse correcte", "B : confusion chaud / froid sur une zone → atteinte de la sensibilité thermique (voies thermo-algiques)", "B : trouble de la sensibilité profonde", "B : héminégligence"], ok: [0, 1] },
        tip: "Rechercher un trouble de la sensibilité thermique (risque de brûlure). Cotation : bonnes réponses sur 10 par segment. Utile si le patient risque de se brûler (douche, plaque chauffante, héminégligence).", msp: ["ns_thermique"] }; }
    // algésie
    { const v1 = svg(sensSide("pince", [128, 126], { o: { n: { wr: [146, 130], el: [118, 130] } } }) + T(40, 44, "yeux fermés", 8.5, PNK, "start") + T(40, 56, "pincettes appliquées brièvement", 7.5, GRY, "start"), "Vue de côté");
      const z = zoomF(big(tool("pince", [0, 0]), 130, 110, 2) + T(130, 36, "pincette, application brève", 9, RED), "Gros plan");
      S["msp:ns_algesie"] = { views: [[v1, "Pincettes appliquées brièvement, toujours les yeux fermés ; le patient dit ce qu'il ressent."], [z, "Cotation : perçue / non perçue, par zone."]],
        q: { t: "Que conclus-tu si la stimulation douloureuse n'est pas perçue, ou est ressentie de façon exagérée ?", o: ["Atteinte de la sensibilité douloureuse (non perçue, ou hyperesthésie)", "Atteinte de la sensibilité profonde", "Astéréognosie", "Syndrome cérébelleux"], ok: [0] },
        tip: "Tester la sensibilité nociceptive (douloureuse). Le pic-touche évalue déjà la nociception (CR 2026-27) : les pincettes complètent si besoin.", msp: ["ns_algesie"] }; }
  }
  { const leg = (extra, lab) => svg(footSide(90, 160, 1.5, { hal: 0, others: 0 }) + extra, lab);
    const fing = (x) => cap([x + 40, 82], [x + 4, 86], 9, 8, "#f6d2b4") + `<ellipse cx="${x + 2}" cy="86" rx="4" ry="4" fill="#f6d2b4" stroke="${SKD}"/>`;
    const dent = (ok) => ok ? "" : `<ellipse cx="108" cy="86" rx="4" ry="9" fill="#a8714f"/>` + T(170, 90, "l'empreinte persiste", 8.5, RED, "start") + T(170, 102, "(godet)", 8.5, RED, "start");
    const v1 = leg(fing(108) + T(170, 56, "appui du doigt sur la zone", 8.5, GRY, "start") + T(170, 67, "œdématiée (pied, sus-malléolaire)", 8.5, GRY, "start"), "Vue de côté : appui");
    const A = leg(T(170, 80, "l'empreinte disparaît", 8.5, GRN, "start"), "A : négatif");
    const B = leg(dent(false), "B : positif");
    S["msp:ns_godet"] = { views: [[v1, "Appui du doigt sur la zone œdématiée (pied, zone sus-malléolaire), puis on regarde si l'empreinte persiste."]], res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif", "B : l'empreinte persiste → œdème qui prend le godet", "B : thrombose veineuse profonde confirmée", "B : trouble de la sensibilité profonde"], ok: [0, 1] },
      tip: "Cotation : positif / négatif, zone concernée. Rechercher aussi les signes de thrombose veineuse profonde (ballant du mollet).", msp: ["ns_godet"] };
  }
  { const arm = (extra, lab, txt, col) => svg(cap([20, 124], [250, 116], 46, 34, SK) + `<ellipse cx="270" cy="116" rx="20" ry="16" fill="${SK}" stroke="${SKD}"/>` + extra + T(160, 176, txt, 8.5, col), lab);
    const pinch = (h) => `<path d="M${130 - h},103 L${139},${103 - h * 1.6} L${151},${103 - h * 1.6} L${160 + h},103Z" fill="${SK}" stroke="${SKD}" stroke-width="1.2"/>` + cap([120, 84 - h], [140, 100 - h * 1.5], 9, 8, "#f6d2b4") + cap([172, 84 - h], [152, 100 - h * 1.5], 9, 8, "#f6d2b4");
    const v1 = arm(pinch(10), "Pincement au poignet", "on pince la peau et on observe combien de temps le pli persiste", GRY);
    const A = arm("", "A : normal", "le pli se défait aussitôt", GRN);
    const B = arm(`<path d="M132,104 L141,92 L149,92 L158,104Z" fill="${SK}" stroke="${SKD}" stroke-width="1.2"/>` + chrono(60, 60, "") + T(76, 63, "le pli persiste", 8.5, RED, "start"), "B : pli persistant", "persistance du pli : déshydratation", RED);
    S["msp:ns_pli"] = { views: [[v1, "Pincer la peau (au poignet dans le rapport) et observer combien de temps le pli persiste."]], res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : le pli se défait → pas de déshydratation", "B : persistance du pli → déshydratation (à relier à l'hydratation en anamnèse)", "B : œdème qui prend le godet", "B : trouble de la sensibilité douloureuse"], ok: [0, 1] },
      tip: "Cotation : temps de persistance du pli (secondes). Repère issu d'un rapport de stage (7 s chez le patient Charcot-Marie-Tooth qui buvait moins d'1 L par jour) ; aucun seuil dans les cours.", msp: ["ns_pli"] };
  }
  { const sc = (x, load) => `<rect x="${x - 24}" y="176" width="48" height="8" rx="3" fill="#8a8f99" stroke="#5a6b7f"/>` + `<rect x="${x - 14}" y="${f(158 - 0)}" width="28" height="14" rx="3" fill="#2f2b3a"/>` + `<rect x="${x - 12}" y="160" width="${f(24 * load)}" height="10" fill="${load > .6 ? RED : GRN}"/>`;
    const st = (hlp, lp) => `<g>` + person(merge(pose.stand({ front: true, x: 160, y: 176, z: .85 }), { n: { an: [140, 174], hp: [150, 176 - 66] }, f: { an: [180, 174], hp: [170, 176 - 66] } })) + `</g>`;
    const mk = (a, b, txt, col, lab) => svg(st() + sc(140, a) + sc(180, b) + T(140, 154, "G", 8, GRY) + T(180, 154, "D", 8, GRY) + T(262, 64, txt[0], 8.5, col, "middle") + T(262, 75, txt[1], 8.5, col, "middle"), lab);
    const A = mk(.5, .5, ["poids identique", "sous chaque pied"], GRN, "A : symétrique"), B = mk(.25, .8, ["poids plus élevé", "sous un seul pied"], RED, "B : asymétrique");
    const v1 = mk(.5, .5, ["on lit le poids", "sous chaque pied"], GRY, "Vue de face");
    S["msp:ns_balances"] = { views: [[v1, "Debout, un pied sur chaque balance ; on lit le poids sous chaque pied."]], res: [["A", A], ["B", B]],
      q: { t: "Que conclus-tu ?", o: ["A : répartition symétrique", "B : répartition asymétrique → mise en charge asymétrique (déficit d'un côté, appréhension)", "B : trouble de la sensibilité thermique", "B : syndrome vestibulaire"], ok: [0, 1] },
      tip: "Objectiver une asymétrie de mise en charge. Cotation : poids sous chaque pied. Cité dans le bilan fonctionnel de la fiche SEP.", msp: ["ns_balances"] };
  }
})();

// ===== groupe msp-respi =====
(function () {
  const K = window.KL;
  const { tableTop, headTop, SK, SKD, SKS, HAIR, TEE, TEED, SHORT, BL, BLD, PANT, f, cap, C, P, T, arr, bolt, mark, dash, tableSide, floor, svg, person, pose, merge, chair, wall, step, belt, angle, rotArrow, palm, push, legend, add, sub, mul, unit, rot, mid, pol, head } = K;
  const S = window.KINE_SCHEMAS;
  const RED = "#e5485a", GRN = "#2f9a8f", BLU = "#2f6fb8", GRY = "#5a6b9a", PINK = "#c0306a";

  // ---------- accessoires propres au groupe ----------
  // chronomètre (vu de face)
  const chrono = (p, r = 7) => C(p[0], p[1], r, "#fff", "#2f2b3a", 1.6) + `<rect x="${f(p[0] - 2)}" y="${f(p[1] - r - 4)}" width="4" height="4" fill="#2f2b3a"/>` + P(`M${f(p[0])},${f(p[1])} L${f(p[0])},${f(p[1] - r + 2)} M${f(p[0])},${f(p[1])} L${f(p[0] + r - 3)},${f(p[1])}`, "none", RED, 1.4);
  // oxymètre de pouls au bout du doigt (p = doigt)
  const oxi = p => `<rect x="${f(p[0] - 5)}" y="${f(p[1] - 4)}" width="10" height="8" rx="2" fill="#2f6fb8" stroke="#1d4c80"/>` + `<rect x="${f(p[0] - 3)}" y="${f(p[1] - 2)}" width="6" height="3" fill="#9fe3ff"/>`;
  // écran d'appareil avec une valeur
  const screen = (x, y, w, h, l1, l2 = "", col = "#1d4c80") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fff" stroke="${col}" stroke-width="1.4"/>` + T(x + w / 2, y + (l2 ? h / 2 - 1 : h / 2 + 3), l1, 7.5, col) + (l2 ? T(x + w / 2, y + h / 2 + 9, l2, 7.5, col) : "");
  // cône / plot : vu de dessus et vu de côté
  const coneTop = (x, y) => C(x, y, 6, "#ff9f43", "#c56a12", 1.2) + C(x, y, 2.2, "#fff");
  const coneSide = (x, y = 186) => P(`M${x - 7},${y} L${x},${y - 16} L${x + 7},${y}Z`, "#ff9f43", "#c56a12") + `<rect x="${x - 4}" y="${y - 10}" width="8" height="2.5" fill="#fff"/>`;
  // bulle de parole
  const bubble = (x, y, txt, w, col = "#2f2b3a", tail = [-8, 14]) => `<rect x="${f(x - w / 2)}" y="${y - 9}" width="${w}" height="15" rx="7" fill="#fff" stroke="#9aa6c4"/>` + P(`M${x + tail[0] - 4},${y + 5} l${tail[0] < 0 ? -4 : 4},${tail[1] - 6} l8,-${tail[1] - 6}`, "#fff", "#9aa6c4") + T(x, y + 2, txt, 7.5, col);
  // marcheur vu de côté (dir = sens de marche), s = amplitude du pas
  const walker = ({ x = 160, dir = 1, grey = false, kind = "pat", s = 1, mood = "", ox = false, y = 184 } = {}) => {
    const b = pose.stand({ x, dir, kind, y }), sh = b.n.sh, wr = add(sh, [-12 * dir * s, 41]);
    return person(merge(b, { grey, mood, n: { an: [x + 15 * dir * s, y - 3], wr, elS: dir }, f: { an: [x - 13 * dir * s, y - 4], wr: add(sh, [13 * dir * s, 40]), elS: dir } })) + (ox ? oxi(add(wr, [-1.5 * dir * s, 5])) : "");
  };
  // personnage vu de dessus (marche) : c = centre des épaules, deg = direction de la marche
  const topP = (c, deg, { kind = "pat", grey = false, s = 1 } = {}) => { const sh = kind === "kine" ? BL : TEE, shd = kind === "kine" ? BLD : TEED;
    return `<g transform="translate(${f(c[0])} ${f(c[1])}) rotate(${deg})">` +
      `<ellipse cx="${9 * s}" cy="5" rx="6" ry="3.5" fill="#3b3e4a"/><ellipse cx="${-7 * s}" cy="-5" rx="6" ry="3.5" fill="#3b3e4a"/>` +
      `<ellipse cx="${-5 * s}" cy="12" rx="6" ry="3.5" fill="${SK}" stroke="${SKD}"/><ellipse cx="${6 * s}" cy="-12" rx="6" ry="3.5" fill="${SK}" stroke="${SKD}"/>` +
      `<ellipse cx="0" cy="0" rx="7" ry="13" fill="${sh}" stroke="${shd}" stroke-width="1.2"/></g>` + head(c, [0, -1], "top", { grey, hair: kind === "kine" ? "#2f2b3a" : HAIR, r: 7.5 }); };
  // couloir vu de dessus (x0 → x1) avec plots aux extrémités et graduations
  const corridor = (x0, x1, y, h, ticks = 0) => { let s = `<rect x="${x0 - 14}" y="${y - h / 2}" width="${x1 - x0 + 28}" height="${h}" rx="6" fill="#eef1f6" stroke="#b9c2d3"/>`;
    for (let i = 1; i < ticks; i++) { const xx = x0 + (x1 - x0) * i / ticks; s += P(`M${f(xx)},${y + h / 2 - 6} v6`, "none", "#9aa6c4", 1.4); }
    return s + coneTop(x0, y) + coneTop(x1, y); };
  // flèche aller-retour (boucle) vue de dessus
  const loop = (x0, x1, y1, y2, col = BLU) => P(`M${x0 + 10},${y1} H${x1 - 4} A${(y2 - y1) / 2},${(y2 - y1) / 2} 0 0 1 ${x1 - 4},${y2} H${x0 + 4} A${(y2 - y1) / 2},${(y2 - y1) / 2} 0 0 1 ${x0 + 4},${y1}`, "none", col, 1.6, 'stroke-dasharray="5 3"') + arr([x1 - 30, y1], [x1 - 14, y1], col) + arr([x0 + 30, y2], [x0 + 14, y2], col);
  // cote de distance (flèche double + texte)
  const dim = (x0, x1, y, txt, col = BLU) => P(`M${x0},${y} H${x1} M${x0},${y - 4} v8 M${x1},${y - 4} v8`, "none", col, 1.4) + T((x0 + x1) / 2, y - 4, txt, 8.5, col);
  // kiné debout vu de côté tenant un chrono
  const kineChrono = (x, dir = -1, extra = {}) => { const b = pose.stand({ x, dir, kind: "kine" }), sh = b.n.sh, wr = add(sh, [16 * dir, 30]);
    return person(merge(b, { n: { wr, elS: dir }, ...extra })) + chrono(add(wr, [9 * dir, -4])); };

  // canne (aide technique) tenue dans la main h
  const cane = (h, dx = 6) => P(`M${f(h[0] - 4)},${f(h[1] - 3)} q4,-5 8,0 L${f(h[0] + dx)},185`, "none", "#6b4f2f", 3);
  // marcheur avec canne (aide technique) : la canne est dans la main du premier plan, en avant
  const walkerCane = ({ x = 160, dir = 1, grey = true, mood = "", s = .8, ox = false } = {}) => {
    const b = pose.stand({ x, dir, kind: "pat2" }), sh = b.n.sh, wr = add(sh, [12 * dir, 36]);
    return person(merge(b, { grey, mood, kind: "pat2", n: { an: [x + 14 * dir * s, 181], wr, elS: dir }, f: { an: [x - 12 * dir * s, 180], wr: add(sh, [-8 * dir, 40]), elS: dir } })) + cane(add(wr, [4 * dir, 3]), 14 * dir) + (ox ? oxi(add(wr, [3 * dir, 4])) : "");
  };
  // empreintes de pas vues de dessus
  const steps = (x0, x1, y, n) => { let s = ""; for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + .5) / n, yy = y + (i % 2 ? 6 : -6); s += `<ellipse cx="${f(x)}" cy="${yy}" rx="5" ry="2.6" fill="#8a93a8"/>`; } return s; };
  // ligne au sol (vue de côté) avec étiquette
  const gline = (x, lab, col = RED) => `<rect x="${x - 1.5}" y="186" width="3" height="10" fill="${col}"/>` + (lab ? T(x, 197, lab, 7, col) : "");

  // ===================== TEST DE MARCHE DE 6 MINUTES =====================
  { const top = svg(corridor(40, 280, 96, 54, 10) + loop(40, 280, 80, 112) + topP([150, 80], 90, { grey: false }) + topP([290, 166], 0, { kind: "kine" }) + chrono([272, 166]) +
      dim(40, 280, 140, "couloir plat : 30 m (25 à 35 m)") + T(160, 60, "aller-retour, demi-tour autour des plots", 8, GRY) + T(150, 158, "marquage au sol (repères tous les 3 m)", 7.5, GRY) + T(262, 169, "kiné + chrono", 7.5, GRY, "end"), "Vue de dessus : le couloir");
    const side = (o) => { const w = walker({ x: 120, dir: 1, mood: o.mood, ox: true }); return svg(floor + coneSide(24) + coneSide(300) + w + kineChrono(250, -1) + o.ex, "Vue de côté"); };
    const v2 = side({ ex: bubble(184, 40, "temps annoncé : « 2 min »", 102, GRY, [30, 14]) + T(84, 64, "oxymètre (SpO2, FC)", 7.5, BLU, "end") + P("M86,66 L100,95", "none", BLU, .8) + T(160, 196, "marcher le plus loin possible, sans courir", 7.5, GRY) });
    const resA = svg(floor + walker({ x: 110, dir: 1, ox: true }) + screen(196, 44, 106, 34, "distance ≥ norme", "F 482 m / H 550 m", GRN) + screen(196, 88, 106, 22, "SpO2 stable", "", GRN) + coneSide(24) + coneSide(300), "Fin des 6 min");
    const resB = svg(floor + walker({ x: 110, dir: 1, mood: "aie", s: .6, ox: true }) + screen(190, 44, 118, 34, "distance < 350 m", "", RED) + screen(190, 88, 118, 22, "désaturation à l'effort", "", RED) + T(68, 40, "Borg ↑", 9, RED) + coneSide(24) + coneSide(300), "Fin des 6 min");
    S["msp:rb_tm6"] = { views: [[top, "Couloir plat aller-retour de 25 à 35 m (30 m balisé), conditions standardisées (température, revêtement, marquage). Le patient marche le plus loin possible en 6 min à son rythme, peut ralentir ou s'arrêter (le chrono continue)."],
        [v2, "FC, SpO2, TA et Borg au repos ; temps annoncé avec des phrases standardisées, sans encouragement libre ; FC, SpO2 et Borg à 0 min, 6 min et + 2 min (ou en continu). Avec ou sans O2 (le noter)."]],
      res: [["A", resA], ["B", resB]],
      q: { t: "Que conclus-tu ?", o: ["A : distance dans les normes des supports (femme 482 m, homme 550 m)", "B : < 350 m : pronostic défavorable (BPCO) ; chez l'insuffisant cardiaque, mortalité à 1 an de 50 % (Lamotte)", "B : désaturation d'effort", "Le TM6 renseigne sur l'ischémie et la TA d'effort", "Le patient doit courir le plus vite possible pour que le test soit valable"], ok: [0, 1, 2] },
      tip: "Pas un test sous-maximal chez le malade (VO2 et FC proches de l'ergospirométrie) ; ne renseigne pas sur l'ischémie ni la TA ; très bon test de suivi (composante E du BODE). 2 ou 3 tests d'habituation. Ne pas le faire si désaturation majeure au moindre effort ou sans la place. En géria : souvent trop long, à faire après le Tinetti.",
      msp: ["rb_tm6", "rt_tm6", "rc_tm6", "gb_6mwt"] };
  }
  // ===================== TEST DE MARCHE DE 2 MINUTES =====================
  { const top = svg(corridor(40, 280, 92, 50, 10) + loop(40, 280, 78, 106) + topP([180, 78], 90, { grey: true }) + P("M186,70 l6,-4", "none", "#6b4f2f", 3) + topP([290, 160], 0, { kind: "kine" }) + chrono([272, 160]) +
      dim(40, 280, 134, "couloir balisé") + T(160, 56, "à son rythme, le plus loin possible pendant 2 min", 8, GRY) + T(262, 163, "kiné + chrono", 7.5, GRY, "end"), "Vue de dessus");
    const side = svg(floor + coneSide(24) + coneSide(300) + walkerCane({ x: 120, ox: true }) + kineChrono(250, -1) + T(64, 70, "aide technique", 7.5, BLU, "end") + P("M66,72 L144,150", "none", BLU, .8) + T(64, 92, "SpO2", 7.5, BLU, "end") + P("M66,94 L132,102", "none", BLU, .8) + T(200, 30, "distance, Borg / Sadoul, SpO2, arrêts", 8, GRY), "Vue de côté");
    const rA = svg(floor + walkerCane({ x: 110 }) + screen(186, 50, 122, 34, "110 à 130 m", "(âgé, avec aide technique)", GRN), "Après 2 min");
    const rB = svg(floor + walkerCane({ x: 110, mood: "aie", s: .5 }) + screen(186, 50, 122, 34, "< 110 m", "+ arrêts, dyspnée", RED), "Après 2 min");
    S["msp:gb_2mwt"] = { views: [[top, "Dans un couloir balisé, le patient marche 2 minutes à son rythme, le plus loin possible, avec son aide technique (ses aides habituelles)."], [side, "On mesure la distance, on note les arrêts et leur cause, la dyspnée (Borg, Sadoul), la SpO2 et la fatigue."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : repère du cours atteint (110 à 130 m pour un patient âgé avec aide technique)", "B : en dessous, endurance réduite (déconditionnement, endurance de marche)", "B : le patient aurait dû marcher 10 m le plus vite possible", "Il faut le faire sans l'aide technique habituelle pour comparer"], ok: [0, 1] },
      tip: "Préféré au 6MWT chez le patient fatigable (et en neuro : moins fatigant). En neuro, pas de seuil dans les cours : on compare d'un bilan à l'autre ; noter les conditions (aide, orthèse, intérieur ou extérieur, examinateur) pour comparer.",
      msp: ["gb_2mwt", "nx_2mwt"] };
  }
  // ===================== TEST DES 14 MÈTRES (10 m chronométrés) =====================
  { const X0 = 20, X1 = 60, X2 = 260, X3 = 300; // 20 px = 1 m
    const top = svg(`<rect x="10" y="70" width="300" height="50" rx="6" fill="#eef1f6" stroke="#b9c2d3"/>` + [X0, X1, X2, X3].map((x, i) => P(`M${x},70 v50`, "none", i % 3 ? RED : GRY, i % 3 ? 3 : 1.6, i % 3 ? "" : 'stroke-dasharray="4 3"')).join("") +
      steps(X1, X2, 95, 14) + topP([36, 95], 90, { grey: false }) + dim(X0, X1, 148, "2 m") + dim(X1, X2, 148, "10 m chronométrés") + dim(X2, X3, 148, "2 m") + dim(X0, X3, 170, "14 m", GRY) +
      T(X1, 62, "départ chrono", 7.5, RED) + T(X2, 62, "arrivée chrono", 7.5, RED) + T(X0, 130, "départ", 7, GRY) + T(X3, 130, "arrêt", 7, GRY) + T(160, 52, "on compte les pas sur les 10 m", 8, GRY), "Vue de dessus : le parcours");
    const side = svg(floor + gline(X1, "départ") + gline(X2, "arrivée") + walker({ x: 90, dir: 1 }) + kineChrono(286, -1) + arr([116, 60], [160, 60], BLU) + T(138, 50, "le plus vite possible sans prendre de risque", 7.5, BLU, "start"), "Vue de côté");
    const rA = svg(floor + walker({ x: 90 }) + screen(170, 46, 136, 34, "vitesse ≥ 0,8 m/s", "(10 m ÷ temps)", GRN) + T(238, 104, "suivi : moins de temps,", 7.5, GRN) + T(238, 114, "moins de pas = mieux", 7.5, GRN), "Vitesse de marche");
    const rB = svg(floor + walker({ x: 90, mood: "aie", s: .5 }) + screen(170, 46, 136, 34, "vitesse < 0,8 m/s", "pas courts, nombreux", RED), "Vitesse de marche");
    S["msp:nx_14m"] = { views: [[top, "Parcours de 14 m : le patient part 2 m avant la ligne de départ (phase de démarrage et de stabilisation) ; le chrono démarre au franchissement de la ligne et s'arrête à la ligne d'arrivée 10 m plus loin ; le patient s'arrête réellement 2 m après."], [side, "Consigne : marcher le plus vite possible sans prendre de risque. On note le temps et le nombre de pas ; 3 essais, on garde le meilleur ; on note les conditions (aide technique, orthèse, chaussures)."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : vitesse ≥ 0,8 m/s", "B : vitesse < 0,8 m/s : risque accru de dépendance et de chute", "Au bilan suivant, diminution du temps et du nombre de pas = évolution positive, SAUF chez le parkinsonien festinant", "Plus de pas = meilleure marche", "Chez le cérébelleux, c'est le test de marche le plus intéressant"], ok: [0, 1, 2] },
      tip: "Les supports varient (10 m ou 14 m, avec ou sans zone d'élan) : précise toujours ton protocole. Chez le parkinsonien festinant, une marche plus rapide peut être plus dangereuse. Chez le cérébelleux, l'intérêt est faible (pas irréguliers) : demander d'abord la distance de marche.",
      msp: ["nx_14m", "nm_14m"] };
  }
  // ===================== T25FW (25 pieds chronométrés) =====================
  { const top = svg(`<rect x="30" y="74" width="260" height="44" rx="6" fill="#eef1f6" stroke="#b9c2d3"/>` + P("M60,74 v44 M260,74 v44", "none", RED, 3) + topP([46, 96], 90) + arr([70, 96], [110, 96], BLU) +
      dim(60, 260, 140, "25 pieds (≈ 7,6 m)") + T(60, 66, "départ", 7.5, RED) + T(260, 66, "arrivée", 7.5, RED) + chrono([280, 160]) + T(270, 163, "temps en secondes", 7.5, GRY, "end"), "Vue de dessus");
    const side = svg(floor + gline(40, "départ") + gline(280, "arrivée") + walker({ x: 120 }) + kineChrono(250, -1), "Vue de côté");
    S["msp:ns_t25fw"] = { views: [[top, "Marche chronométrée sur 25 pieds (test cité comme très utilisé dans la SEP). Les cours ne détaillent ni les consignes ni le nombre d'essais."], [side, "Cotation : temps en secondes. Aucun seuil dans les cours : on compare d'un bilan à l'autre."]],
      q: { t: "Que mesure ce test ?", o: ["La vitesse de marche sur une courte distance (temps en secondes)", "La distance parcourue en 2 minutes", "Le temps pour se lever, marcher 3 m, faire demi-tour et se rasseoir", "La gêne à la marche par un questionnaire"], ok: [0] },
      tip: "Seulement cité dans le cours 3 (2026-27) : à l'examen, utilise d'abord les tests détaillés dans tes cours (10 m ou 14 m, 2MWT ou 6MWT).",
      msp: ["ns_t25fw"] };
  }
  // ===================== LEVERS DE CHAISE =====================
  const wallL = `<rect x="0" y="22" width="20" height="164" fill="#e9e4f5"/>` + T(10, 100, "mur", 7, GRY);
  const chairW = (x = 24) => chair(x, 186, 46, 44, 1);
  // assis, bras croisés sur la poitrine (dir = 1 : regarde à droite)
  const sitX = ({ x = 46, grey = false, mood = "", lean = 8, ox = false } = {}) => { const b = pose.sit({ seat: [x, 136], lean }), nk = b.neck;
    return (ox ? "" : "") + person(merge(b, { grey, mood, n: { wr: add(nk, [9, 12]), elS: 1, el: add(nk, [12, 24]) }, f: { wr: add(nk, [6, 9]), el: add(nk, [9, 22]), elS: 1 } })) + (ox ? oxi(add(nk, [13, 13])) : ""); };
  const standX = ({ x = 50, grey = false, mood = "", ox = false } = {}) => { const b = pose.stand({ x, dir: 1 }), nk = b.neck;
    return person(merge(b, { grey, mood, n: { wr: add(nk, [9, 12]), elS: 1, el: add(nk, [11, 25]) }, f: { wr: add(nk, [6, 9]), el: add(nk, [8, 23]), elS: 1 } })) + (ox ? oxi(add(nk, [13, 13])) : ""); };
  const counter = (x, y, txt, col = BLU) => screen(x, y, 70, 22, txt, "", col);
  const chairViews = ({ grey = false, time = "30 s", extra = "", ox = false }) => {
    const v1 = svg(floor + wallL + chairW() + sitX({ grey }) + arr([110, 110], [110, 70], BLU) + T(118, 92, "se lever complètement", 7.5, BLU, "start") + T(118, 102, "et se rasseoir", 7.5, BLU, "start") + kineChrono(262, -1) + T(196, 40, time, 9, RED) +
      mark(47, 103, "bras croisés", 16, -50) + T(47, 196, "chaise ± 43 cm, sans accoudoirs", 7, GRY, "start"), "Vue de côté : départ assis");
    const v2 = svg(floor + wallL + chairW() + standX({ x: 74, grey, ox }) + P("M78,110 h0", "none") + T(110, 50, "debout complet :", 7.5, GRN, "start") + T(110, 60, "hanches et genoux tendus", 7.5, GRN, "start") + extra + kineChrono(262, -1), "Vue de côté : lever complet");
    return [v1, v2]; };
  { const [v1, v2] = chairViews({ ox: true, extra: T(110, 120, "SpO2 et FC avant / après", 7.5, BLU, "start") });
    const rA = svg(floor + wallL + chairW() + standX({ x: 74 }) + counter(160, 60, "≥ 13 (F) / 14 (H)", GRN) + T(195, 98, "levers complets en 30 s", 8, GRN), "Nombre de levers en 30 s");
    const rB = svg(floor + wallL + chairW() + sitX({ mood: "aie" }) + counter(160, 60, "< 13 levers", RED) + T(195, 98, "+ désaturation pendant le test", 8, RED), "Nombre de levers en 30 s");
    S["msp:rb_sts"] = { views: [[v1, "Chaise de ± 43 cm sans accoudoirs, contre un mur ; assis au milieu de la chaise, bras croisés sur la poitrine."], [v2, "Le patient se lève complètement et se rassoit le plus de fois possible en 30 s (ou 1 min) ; SpO2 et FC avant et après."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : dans la norme (femme ≈ 13, homme ≈ 14 levers en 30 s)", "B : en dessous de la norme : faiblesse des membres inférieurs, déconditionnement, risque de chute", "B : désaturation à l'effort", "Le test se fait avec appui des mains sur les accoudoirs", "On chronomètre un seul lever, le plus lentement possible"], ok: [0, 1, 2] },
      tip: "Senior Fitness Test (normes 12,8 / 14,3 selon le tableau). Utile quand le 6MWT est impossible. Variante 1 min sit-to-stand (Covid long) : au moins 5 levers pour être interprétable, recherche d'une désaturation d'effort.",
      msp: ["rb_sts", "rt_sts30", "rc_chaise30", "gb_chair30"] };
  }
  { const [v1, v2] = chairViews({ grey: true, time: "5 levers" });
    const rA = svg(floor + wallL + chairW() + sitX({ grey: true }) + screen(140, 56, 120, 34, "5 levers en ≤ 15 s", "", GRN), "Temps des 5 levers");
    const rB = svg(floor + wallL + chairW() + sitX({ grey: true, mood: "aie" }) + screen(140, 56, 120, 34, "5 levers en > 15 s", "force basse", RED), "Temps des 5 levers");
    S["msp:gb_sts5"] = { views: [[v1, "Bras croisés, se lever et se rasseoir 5 fois le plus vite possible ; on chronomètre."], [v2, "Chaque lever doit être complet ; le chrono s'arrête au 5e lever (temps en secondes)."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : pas de force basse selon le seuil cité", "B : > 15 s = force basse (hors cours : EWGSOP2) : faiblesse, sarcopénie probable", "On compte le nombre de levers en 30 s", "B : risque de dénutrition (< 15 kg)"], ok: [0, 1] },
      tip: "Seuil hors cours (EWGSOP2) : > 15 s = force basse. Fait aussi partie de la SPPB.",
      msp: ["gb_sts5"] };
  }
  { const [v1, v2] = chairViews({ ox: true, time: "1 min", extra: T(110, 120, "SpO2 et FC surveillées", 7.5, BLU, "start") });
    const rA = svg(floor + wallL + chairW() + standX({ x: 74, ox: true }) + screen(140, 50, 140, 22, "SpO2 stable", "", GRN) + screen(140, 80, 140, 22, "nombre de levers dans la norme", "", GRN), "Après 1 min");
    const rB = svg(floor + wallL + chairW() + sitX({ mood: "aie", ox: true }) + screen(140, 50, 140, 22, "chute de SpO2", "", RED) + screen(140, 80, 140, 22, "nombre de levers bas", "", RED), "Après 1 min");
    S["msp:ra_1minsts"] = { views: [[v1, "Assis sur une chaise sans accoudoirs (bras croisés), se lever et se rasseoir le plus de fois possible en 1 minute."], [v2, "SpO2 et FC surveillées (avant / après)."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : pas de désaturation, nombre de levers dans la norme", "B : désaturation à l'effort ; guide la reprise par phases (COVID long)", "B : nombre de levers bas par rapport aux normes", "Il faut marcher 6 minutes dans un couloir de 30 m", "SpO2 < 96 % au repos : on fait le test quand même sans prévenir"], ok: [0, 1, 2] },
      tip: "SpO2 < 96 % au repos : référer au médecin. Au moins 5 levers pour être interprétable (fiche 30 s sit-to-stand).",
      msp: ["ra_1minsts"] };
  }
  // ===================== STEP TEST =====================
  { const stepper = (up, mood = "") => { const b = pose.stand({ x: 150, dir: 1 }), sh = b.n.sh;
      return up ? person(merge(b, { mood, pelvis: [152, 90], neck: [154, 32], head: [155, 18], n: { hp: [154, 90], an: [158, 166], knS: -1, sh: [154, 37], wr: [146, 80] }, f: { hp: [150, 90], an: [158, 166], knS: -1, sh: [151, 38], wr: [164, 78] } })) + oxi([146, 84])
        : person(merge(b, { mood, n: { an: [176, 166], knS: -1, wr: add(sh, [-8, 40]) }, f: { an: [144, 181], wr: add(sh, [10, 40]) } })) + oxi([141, 98]); };
    const st = step(130, 186, 80, 20);
    const v1 = svg(floor + st + stepper(false) + arr([184, 120], [184, 96], BLU) + T(70, 80, "monter et descendre", 8, BLU) + T(70, 90, "une marche à son rythme", 8, BLU) + kineChrono(280, -1) + T(60, 60, "FC, SpO2, Borg", 8, BLU), "Vue de côté");
    const v2 = svg(floor + st + stepper(true) + T(60, 60, "30 s, ou 6 min (TS6)", 8, RED) + kineChrono(280, -1), "Vue de côté : en haut");
    const rA = svg(floor + st + stepper(true) + screen(200, 40, 100, 22, "montées : comptées", "", GRN) + screen(200, 70, 100, 22, "SpO2 stable", "", GRN), "Résultat");
    const rB = svg(floor + st + stepper(false, "aie") + screen(200, 40, 100, 22, "peu de montées", "", RED) + screen(200, 70, 100, 22, "désaturation", "", RED) + screen(200, 100, 100, 22, "dyspnée importante", "", RED), "Résultat");
    S["msp:rb_step"] = { views: [[v1, "Le patient monte et descend une marche à son rythme pendant un temps donné ; FC, SpO2 et Borg surveillés."], [v2, "Durée : 30 s, ou 6 min pour le TS6 ; on compte le nombre de montées."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : tolérance à l'effort conservée (suivi de la revalidation)", "B : peu de montées, désaturation, dyspnée importante → déconditionnement", "Le step test exige un couloir de 30 m", "On compte le nombre de levers de chaise"], ok: [0, 1] },
      tip: "Alternative au TM6 quand on ne dispose pas d'un couloir.",
      msp: ["rb_step"] };
  }
  // ===================== PRESSIONS ET DÉBITS : accessoires =====================
  // patient assis sur une chaise (regarde à droite), mains tenant un appareil devant la bouche ; renvoie { s, hd, mo } (mo = bouche)
  const sitHold = ({ x = 110, grey = false, mood = "", hold = [32, 10], lean = 4, stand = false } = {}) => {
    const b = stand ? pose.stand({ x, dir: 1 }) : pose.sit({ seat: [x, 136], lean }), hd = b.head, mo = add(hd, [9, 5]), w = add(hd, hold);
    const s = (stand ? "" : chair(x - 22, 186, 46, 44, 1)) + person(merge(b, { grey, mood, n: { wr: add(w, [-3, 6]), elS: -1 }, f: { wr: add(w, [-2, 2]), elS: -1 } }));
    return { s, hd, mo, w }; };
  const noseClip = hd => `<rect x="${f(hd[0] + 8)}" y="${f(hd[1] - 3)}" width="7" height="5" rx="1.5" fill="#f2a33a" stroke="#a96714"/>`;
  // manomètre portable + embout buccal (mo = bouche)
  const mano = (mo, val = "cmH2O") => `<rect x="${f(mo[0])}" y="${f(mo[1] - 3)}" width="14" height="6" rx="2" fill="#dfe7f2" stroke="#6b7a8c"/>` +
    `<rect x="${f(mo[0] + 13)}" y="${f(mo[1] - 12)}" width="26" height="30" rx="4" fill="#3d4c63" stroke="#232c3a"/>` + `<rect x="${f(mo[0] + 16)}" y="${f(mo[1] - 9)}" width="20" height="10" rx="1.5" fill="#bdf2c8"/>` + T(mo[0] + 26, mo[1] - 1.5, val, 4.5, "#1d4c30");
  // débitmètre de pointe (tube gradué, curseur), embout à la bouche ; mask = masque facial (peak cough flow)
  const peakF = (mo, cur = .6, mask = false) => (mask ? P(`M${f(mo[0] - 2)},${f(mo[1] - 12)} q10,2 12,10 q-2,8 -12,10 z`, "#cfe9ff", "#5f8fbf", 1.2, 'opacity=".9"') : `<rect x="${f(mo[0] - 1)}" y="${f(mo[1] - 3)}" width="9" height="6" rx="2" fill="#dfe7f2" stroke="#6b7a8c"/>`) +
    `<rect x="${f(mo[0] + (mask ? 10 : 7))}" y="${f(mo[1] - 6)}" width="52" height="12" rx="5" fill="#f4f7fb" stroke="#6b7a8c" stroke-width="1.3"/>` +
    [1, 2, 3, 4, 5, 6, 7].map(i => P(`M${f(mo[0] + (mask ? 10 : 7) + i * 6.5)},${f(mo[1] - 6)} v4`, "none", "#6b7a8c", .8)).join("") + `<rect x="${f(mo[0] + (mask ? 10 : 7) + 4 + cur * 44)}" y="${f(mo[1] - 7)}" width="3" height="14" fill="${RED}"/>`;
  // courbe pression – temps (plateau)
  const curve = (x, y, w, h, plat, col = BLU, lab = "") => P(`M${x},${y + h} L${x + 8},${y + h} L${x + 16},${y + h - plat} L${x + w - 16},${y + h - plat * .94} L${x + w - 8},${y + h} L${x + w},${y + h}`, "none", col, 2) + (lab ? T(x + w / 2, y + h - plat - 4, lab, 7.5, col) : "");
  const zoom = (inner, cx, cy, k) => `<g transform="translate(${f(160 - cx * k)} ${f(108 - cy * k)}) scale(${k})">${inner}</g>`;

  // ===================== PImax / PEmax =====================
  { const A = sitHold({}), sc = floor + A.s + mano(A.mo) + noseClip(A.hd);
    const v1 = svg(sc + T(200, 40, "manomètre portable", 8, BLU, "start") + T(200, 52, "embout buccal + pince-nez", 8, BLU, "start") + T(240, 120, "assis", 8, GRY), "Vue de côté");
    const zIn = zoom(A.s + mano(A.mo, "cmH2O") + noseClip(A.hd), A.hd[0] + 14, A.hd[1] + 4, 3);
    const v2 = svg(zIn + mark(A.hd[0] * 0 + 196, 72, "pince-nez", -40, -28) + T(244, 186, "manomètre", 8.5, BLU) + T(78, 186, "embout buccal bouché (valve fermée)", 8, BLU), "Gros plan");
    const g = (pi, pe, col) => `<rect x="20" y="40" width="280" height="140" rx="8" fill="#fff" stroke="#c9d3e3"/>` + P("M36,160 H290 M36,160 V52", "none", GRY, 1.2) + T(40, 58, "pression (cmH2O)", 7.5, GRY, "start") + T(288, 174, "temps", 7.5, GRY, "end") +
      curve(46, 60, 110, 100, pi, col, "PImax depuis le VR") + curve(170, 60, 110, 100, pe, col, "PEmax depuis la CPT") + P("M62,170 h78", "none", GRN, 1.4) + T(101, 178, "plateau ≥ 1 s", 7, GRN);
    const v3 = svg(g(62, 84, BLU), "Mesure : plateau");
    const rA = svg(g(62, 84, GRN) + T(160, 34, "PImax ≈ 100 cmH2O, PEmax ≈ 150 cmH2O", 8.5, GRN), "Résultat");
    const rB = svg(g(22, 30, RED) + T(160, 34, "valeurs basses / valeurs prédites", 8.5, RED), "Résultat");
    S["msp:rb_pimax"] = { views: [[v1, "Manomètre portable, embout buccal, pince-nez."], [v2, "PImax : effort inspiratoire maximal contre valve fermée depuis le VR (ou la CRF). PEmax : effort expiratoire maximal contre valve fermée depuis la CPT (ou la CRF)."], [v3, "Plateau d'au moins 1 s ; plusieurs essais (au moins 3, 4-5), meilleure valeur parmi des mesures concordantes (écart < 20 %)."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : repères de la fiche MK1 (PImax environ 100 cmH2O, PEmax environ 150 cmH2O)", "B : valeurs basses → faiblesse possible des muscles respiratoires (diaphragme, maladie neuro-musculaire)", "B : une valeur basse prouve toujours un déficit musculaire", "On mesure la PImax par une expiration forcée de 6 s (VEMS)"], ok: [0, 1] },
      tip: "Dépend de la réalisation ; une valeur basse n'indique pas forcément un déficit musculaire (emphysème, thorax rigide) ; grande dispersion des normes. Sert au dosage de l'IMT (15-40 % de la PImax) ; après ventilation mécanique, une PIM > 28 cmH2O prédirait un meilleur bénéfice de l'IMT.",
      msp: ["rb_pimax", "rt_pimax"] };
  }
  // ===================== SNIP =====================
  { const face = (mood) => { const c = [120, 104]; return C(c[0], c[1], 58, SK, SKD, 1.6) + P(`M62,98 A58,58 0 0 1 178,98 Q160,60 120,66 Q80,60 62,98Z`, HAIR) +
      C(98, 96, 4, "#2f2b3a") + C(142, 96, 4, "#2f2b3a") + P("M120,98 q-10,22 -10,26 q10,6 20,0 q0,-4 -10,-26", SKS, SKD) + `<ellipse cx="114" cy="128" rx="4" ry="2.6" fill="#7a4a3a"/>` + `<ellipse cx="126" cy="128" rx="4" ry="2.6" fill="#7a4a3a"/>` +
      P("M106,146 q14,4 28,0", "none", "#7a2f3a", 2) + C(62, 108, 7, SKS, SKD) + C(178, 108, 7, SKS, SKD); };
    const plug = `<ellipse cx="114" cy="130" rx="5" ry="4" fill="#f2a33a" stroke="#a96714"/>` + P("M112,134 C100,160 80,170 60,176", "none", "#6b7a8c", 3) + `<rect x="18" y="164" width="44" height="22" rx="4" fill="#3d4c63"/>` + `<rect x="22" y="168" width="36" height="9" rx="1.5" fill="#bdf2c8"/>` + T(40, 175, "cmH2O", 6, "#1d4c30");
    const v1 = svg(face() + plug + T(30, 156, "capteur", 8, BLU) + mark(114, 130, "bouchon nasal (une narine)", -60, -100) + arr([150, 152], [130, 134], BLU) + T(196, 158, "reniflement maximal bref", 8, BLU, "start") + T(196, 168, "par l'autre narine", 8, BLU, "start") + T(196, 178, "(< 500 ms)", 8, BLU, "start"), "Vue de face");
    const rA = svg(face() + plug + screen(206, 60, 100, 34, "meilleur des", "± 10 essais", GRN) + T(256, 112, "valeur dans la norme", 8, GRN), "Résultat");
    const rB = svg(face() + plug + screen(206, 60, 100, 34, "valeur basse", "(cmH2O)", RED) + T(256, 112, "faiblesse des inspirateurs", 8, RED), "Résultat");
    S["msp:rb_sniff"] = { views: [[v1, "Bouchon nasal dans une narine relié au capteur ; reniflements maximaux brefs par l'autre narine (< 500 ms chacun), ± 10 essais par narine ; on garde le meilleur. Sans embout buccal."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : force inspiratoire conservée", "B : valeur basse → faiblesse des inspirateurs (atteinte neuro-musculaire, paralysie diaphragmatique)", "C'est un effort inspiratoire maximal soutenu sur un embout buccal", "On mesure une expiration forcée dans un spiromètre"], ok: [0, 1] },
      tip: "Mesure la force inspiratoire sans embout buccal : utile chez le neuro-musculaire.",
      msp: ["rb_sniff"] };
  }
  // ===================== DEP (débit expiratoire de pointe) =====================
  { const A = sitHold({ x: 110, stand: true, hold: [34, 8] });
    const v1 = svg(floor + A.s + peakF(A.mo, .7) + arr([A.mo[0] + 12, A.mo[1] - 16], [A.mo[0] + 48, A.mo[1] - 16]) + T(236, 40, "inspiration maximale, puis", 8, BLU) + T(236, 50, "expiration la plus forte et rapide", 8, BLU) + T(236, 60, "possible, brève", 8, BLU) + T(236, 120, "debout (ou assis bien droit)", 8, GRY), "Vue de côté");
    const pf = (cur, col, txt) => svg(`<g transform="translate(-40 -20) scale(1)"></g>` + zoom(peakF([40, 100], cur), 70, 100, 4) + T(160, 186, txt, 9, col) + T(40, 50, "curseur", 8, RED) + T(270, 50, "L/min", 8, GRY), "Gros plan : débitmètre de pointe");
    const v2 = pf(.7, BLU, "3 essais : on garde la meilleure valeur, toujours le même appareil");
    const rA = pf(.75, GRN, "proche de la théorique / du meilleur personnel");
    const rB = pf(.35, RED, "baisse (et variabilité) du DEP");
    S["msp:rb_dep"] = { views: [[v1, "Debout ou assis bien droit ; inspiration maximale puis expiration la plus rapide et brève possible dans le débitmètre de pointe."], [v2, "3 essais ; garder la meilleure valeur ; toujours le même appareil. Résultat en L/min, comparé aux valeurs prédites (âge, taille, sexe, origine) ou à la meilleure valeur du patient."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : pas d'obstruction des grosses voies objectivée", "B : baisse (et variabilité) → obstruction des grosses voies, crise d'asthme", "Une variabilité de 10 % confirme l'asthme chez l'adulte (PATHO RESPI)", "Le DEP sert à classer la BPCO en GOLD", "On garde la plus basse des 3 valeurs"], ok: [0, 1, 2] },
      tip: "Suivi de l'asthme ; ne remplace pas le VEMS. Inutile dans la BPCO (un BPCO peut avoir un DEP normal).",
      msp: ["rb_dep", "rc_dep"] };
  }
  // ===================== PEAK COUGH FLOW =====================
  { const A = sitHold({ x: 110, hold: [36, 8] });
    const v1 = svg(floor + A.s + peakF(A.mo, .6, true) + T(236, 40, "toux la plus forte possible", 8, BLU) + T(236, 52, "dans le débitmètre de pointe", 8, BLU) + T(236, 64, "avec masque facial", 8, BLU) + arr([A.mo[0] + 14, A.mo[1] - 18], [A.mo[0] + 50, A.mo[1] - 18]), "Vue de côté");
    const pf = (cur, col, l1, l2) => svg(zoom(peakF([40, 100], cur, true), 74, 100, 3.6) + T(160, 176, l1, 9, col) + T(160, 188, l2, 8, col) + T(40, 50, "masque facial", 8, BLU) + T(272, 50, "L/min", 8, GRY), "Gros plan");
    const rA = pf(.7, GRN, "≥ 160 L/min", "toux efficace");
    const rB = pf(.25, RED, "< 160 L/min", "toux inefficace : aide à la toux nécessaire");
    S["msp:rb_pcf"] = { views: [[v1, "Débitmètre de pointe avec masque facial ; le patient tousse le plus fort possible ; plusieurs essais, garder le meilleur (L/min)."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : toux efficace", "B : < 160 L/min → toux inefficace (neuro-musculaire, post-opératoire) : aide à la toux nécessaire", "On ausculte pendant la toux pour coter", "Le patient expire lentement pendant 6 s"], ok: [0, 1] },
      tip: "Évalue l'efficacité de la toux : seuil du cours 160 L/min.",
      msp: ["rb_pcf"] };
  }
  // ===================== AMPLIATION THORACIQUE =====================
  const tape = (y, x0, x1, col = "#f2a33a", sag = 3) => P(`M${f(x0)},${f(y)} Q${f((x0 + x1) / 2)},${f(y + sag)} ${f(x1)},${f(y)}`, "none", col, 3.2, 'stroke-linecap="round"') + P(`M${f(x0)},${f(y)} Q${f((x0 + x1) / 2)},${f(y + sag)} ${f(x1)},${f(y)}`, "none", "#7a4a00", .6, 'stroke-dasharray="1 4"');
  const frontP = ({ x = 110, grey = true, mood = "", z = 1 } = {}) => { const b = pose.stand({ x, front: true, z, kind: "pat" }); return { b, s: person(merge(b, { grey, mood })) }; };
  { const F = frontP({ x: 100 }), nk = F.b.neck, k = 1;
    const lv = [["axillaire", nk[1] + 9], ["mamelonnaire", nk[1] + 22], ["xiphoïdien", nk[1] + 35]];
    const v1 = svg(floor + F.s + lv.map(([n, y]) => tape(y, nk[0] - 19, nk[0] + 19)).join("") +
      lv.map(([n, y], i) => mark(nk[0] + 19, y + 1, "niveau " + n, 28, [-6, 4, 14][i], PINK)).join("") + T(250, 176, "mètre ruban souple", 8, GRY), "Vue de face : 3 niveaux");
    const bs = pose.stand({ x: 110, dir: 1, z: 1 }), nks = bs.neck, sh = person(merge(bs, { grey: true })), yx = nks[1] + 35;
    const v2 = svg(floor + sh + tape(yx, nks[0] - 11, nks[0] + 11, "#f2a33a", 0) +
      P(`M${nks[0] - 17},${yx - 22} Q${nks[0] - 22},${yx} ${nks[0] - 16},${yx + 22}`, "none", BLU, 1.6, 'stroke-dasharray="3 3"') + P(`M${nks[0] + 17},${yx - 22} Q${nks[0] + 22},${yx} ${nks[0] + 16},${yx + 22}`, "none", BLU, 1.6, 'stroke-dasharray="3 3"') +
      arr([nks[0] + 24, yx - 8], [nks[0] + 40, yx - 8], RED) + arr([nks[0] - 24, yx - 8], [nks[0] - 40, yx - 8], RED) + T(224, 60, "inspiration maximale :", 8.5, RED, "start") + T(224, 71, "le périmètre augmente", 8.5, RED, "start") + T(224, 96, "expiration maximale :", 8.5, GRN, "start") + T(224, 107, "le périmètre diminue", 8.5, GRN, "start"), "Vue de côté : inspiration / expiration");
    const resA = svg(floor + F.s + screen(176, 44, 132, 34, "≈ 10 cm (homme)", "5 à 10 cm (femme)", GRN) + T(242, 96, "repères des supports", 8, GRN) + tape(nk[1] + 35, nk[0] - 19, nk[0] + 19), "Ampliation : inspi - expi");
    const resB = svg(floor + frontP({ x: 100, mood: "aie" }).s + screen(176, 44, 132, 34, "92 - 88 = 4 cm", "hypomobilité thoracique", RED) + T(242, 96, "inférieur à la norme", 8, RED) + tape(nk[1] + 35, nk[0] - 19, nk[0] + 19), "Ampliation : inspi - expi");
    S["msp:rb_ampli"] = { views: [[v1, "Mètre ruban aux niveaux axillaire, mamelonnaire et xiphoïdien (souvent sous les aisselles et/ou au niveau xiphoïdien), patient assis ou debout ; toujours au même niveau."], [v2, "Périmètre en inspiration maximale puis en expiration maximale ; on fait la différence (cm)."]],
      res: [["A", resA], ["B", resB]],
      q: { t: "Que conclus-tu ?", o: ["A : dans les repères des supports (≈ 10 cm chez l'homme, 5-10 cm chez la femme)", "B : inférieure à la norme (92 - 88 = 4 cm) : hypomobilité thoracique", "B : raideur thoracique, restriction pariétale, distension (emphysème), restriction post-op", "On mesure le tour de taille au repos une seule fois", "On mesure le débit de pointe"], ok: [0, 1, 2] },
      tip: "Normes peu standardisées dans les supports (± 5 à 10 cm, ± 7 cm en moyenne selon un rapport) : toujours mesurer au même niveau et comparer au bilan précédent.",
      msp: ["rb_ampli", "rt_ampli"] };
  }
  // ===================== PÉRIMÉTRIE =====================
  { const b = pose.stand({ x: 110, front: true, z: 1, kind: "pat2" }), P2 = person(merge(b, { grey: true, n: { an: [b.n.an[0] - 6, 182] }, f: { an: [b.f.an[0] + 6, 182] } }));
    const hp = b.n.hp[1], pts = [hp + 24, hp + 50, 172], xl = b.n.hp[0] - 4, xr = b.f.hp[0] + 4;
    const rings = [[hp + 24, "cuisse"], [hp + 50, "genou / mollet"]].map(([y]) => tape(y, xl - 8, xl + 8, "#f2a33a", 2) + tape(y, xr - 8, xr + 8, "#f2a33a", 2)).join("");
    const v1 = svg(floor + P2 + rings + mark(xr + 8, hp + 24, "repère fixe, cuisse", 40, -6, PINK) + mark(xr + 8, hp + 50, "repère fixe, mollet", 40, 6, PINK) + T(262, 178, "D comparé à G", 8.5, BLU), "Vue de face : membres inférieurs");
    // pied : mesure en 8 autour de cheville et talon
    const foot8 = svg( cap([120, 40], [120, 128], 28, 22, SK) + P("M96,128 L150,128 Q158,150 232,152 Q250,156 246,170 L96,174 Q86,150 96,128Z", SK, SKD) +
      P("M100,108 L148,160 Q154,168 150,176 L96,176 M148,108 L100,164", "none", "#f2a33a", 3.2, 'stroke-linecap="round" stroke-linejoin="round"') + P("M100,108 Q120,100 148,108", "none", "#f2a33a", 3.2) + T(160, 44, "œdème de la cheville", 8.5, GRY, "start") + T(160, 55, "et du pied", 8.5, GRY, "start") + T(160, 84, "mètre ruban « en 8 »", 8.5, BLU, "start") + T(160, 95, "(cou-de-pied, talon)", 8.5, BLU, "start"), "Œdème du pied : mesure en 8");
    const rA = svg(floor + P2 + rings + screen(170, 40, 140, 34, "périmètre D = G", "pas d'amyotrophie ni d'œdème", GRN), "Résultat");
    const rB = svg(floor + P2 + rings + screen(170, 40, 140, 34, "périmètre ≠ côté opposé", "ou ≠ bilan précédent", RED) + T(240, 92, "diminué : amyotrophie", 8, RED) + T(240, 103, "augmenté : œdème", 8, RED), "Résultat");
    S["msp:ns_perim"] = { views: [[v1, "Mesure au mètre ruban à des repères fixes, comparée au côté opposé et d'un bilan à l'autre."], [foot8, "L'œdème du pied est mesuré « en 8 » (rapport de stage)."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : pas de différence avec le côté opposé ni avec le bilan précédent", "B : périmètre diminué par rapport au côté opposé ou au bilan précédent : amyotrophie", "B : périmètre augmenté : œdème", "Coter la force de 0 à 5", "Mesurer l'angle articulaire au goniomètre"], ok: [0, 1, 2] },
      tip: "Dans le GB, l'amyotrophie est souvent bilatérale : pas de point de comparaison, on suit l'évolution dans le temps (cm).",
      msp: ["ns_perim"] };
  }
  // ===================== SIGNE DE HOMANS =====================
  { const hip = [110, 127], pb = pose.supine({ hip, dir: -1 }), an = pb.n.an;
    const build = (dorsi, bolt_) => { const toe = dorsi ? [an[0] - 3, an[1] - 16] : null;
      const k0 = pose.stand({ x: 238, dir: -1, kind: "kine", lean: 40 }), sh = k0.n.sh;
      const wrFoot = [an[0] + 3, an[1] - 6], wrKnee = [pb.n.kn ? pb.n.kn[0] : 150, 118];
      const pat = person(merge(pb, { grey: true, mood: bolt_ ? "aie" : "", n: dorsi ? { toe } : {} }));
      const kn = person(merge(k0, { n: { wr: [an[0] + 4, an[1] - 10], elS: -1 }, f: { wr: [hip[0] + 42, 116], elS: -1 } }));
      return floor + tableSide(14, 306) + pat + kn + (dorsi ? arr([an[0] + 6, an[1] - 22], [an[0] - 10, an[1] - 30], RED, -6) : "") + (bolt_ ? bolt(hip[0] + 62, 118, 1.1) : ""); };
    const base = build(false, false), A = svg(build(true, false) + T(258, 30, "flexion dorsale du pied", 8.5, BLU) + T(258, 41, "pression modérée", 8.5, BLU) + mark(hip[0] + 52, 124, "mollet", -26, -26, PINK), "Vue de côté : jambe tendue");
    const rA = svg(build(true, false) + T(80, 60, "pas de douleur du mollet", 8.5, GRN), "Négatif");
    const rB = svg(build(true, true) + T(80, 60, "douleur du mollet", 8.5, RED), "Positif");
    const top = svg(tableTop(30, 50, 260, 100) + headTop(52, 100) + P("M66,86 H150 Q160,100 150,114 H66 Q58,100 66,86Z", TEE, TEED) + P("M140,86 H160 Q170,100 160,114 H140Z", SHORT) + cap([160, 94], [236, 94], 18, 12, SK) + cap([160, 108], [236, 108], 18, 12, SKS) + P("M236,88 q8,0 10,6 v8 q-2,6 -10,6z", SK, SKD) + P("M236,102 q8,0 10,6 v4 q-2,6 -10,6z", SKS, SKD) + palm([250, 98], 180) + T(240, 160, "DD, jambes tendues", 8.5, GRY), "Vue de dessus");
    S["msp:ra_homans"] = { views: [[A, "Patient en DD, jambe tendue ; le kiné fait une flexion dorsale du pied avec une pression modérée."], [top, "À faire systématiquement : ne pas repérer une TVP / EP est une erreur grave à l'examen. À associer aux autres signes : rougeur, chaleur, gonflement, perte du ballant."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : négatif (ce qui n'exclut pas une TVP : signe peu sensible, peu spécifique)", "B : douleur du mollet à la flexion dorsale : suspicion de TVP, prévenir le médecin", "B : pas de massage ni de mobilisation, avis médical", "Patient assis, on mesure le périmètre du genou au mètre ruban", "B : lésion méniscale"], ok: [0, 1, 2] },
      tip: "Signe peu fiable seul : à associer aux autres signes et au score de Wells (hors cours). Complément hors cours : un Homans négatif n'exclut pas une TVP.",
      msp: ["ra_homans", "gb_homans"] };
  }
  // ===================== TINETTI (POMA) =====================
  const pat = (b, o = {}) => person(merge(b, o));
  { const cx = 100;
    const bs = pose.sit({ seat: [cx, 136], lean: 0 }), sh = bs.n.sh;
    const v1 = svg(floor + chair(cx - 24, 186, 46, 44, 1) + pat(bs, { grey: true, n: { wr: [cx + 24, 126], elS: 1 }, f: { wr: [cx + 22, 124], elS: 1 } }) + T(218, 70, "chaise dure,", 8.5, BLU, "start") + T(218, 81, "sans accoudoirs", 8.5, BLU, "start") + arr([cx + 40, 90], [cx + 40, 60], BLU) + T(218, 108, "équilibre assis, se lever,", 8, GRY, "start") + T(218, 119, "tentatives, se rasseoir", 8, GRY, "start"), "Équilibre : sur la chaise");
    const bp = pose.stand({ x: 100, dir: 1 }), nk = bp.neck, bk = pose.stand({ x: 168, dir: -1, kind: "kine" });
    const kn = person(merge(bk, { n: { wr: [nk[0] + 8, nk[1] + 16], elS: -1 }, f: { wr: [bk.f.sh[0] + 5, bk.f.sh[1] + 40], elS: -1 } }));
    const v2 = svg(floor + pat(bp, { grey: true, n: { an: [104, 181], hp: [101, 106] }, f: { an: [98, 181], hp: [99, 106] } }) + kn + arr([160, 84], [128, 72], RED) +
      T(240, 40, "poussée sternale", 8.5, RED) + T(240, 52, "3 fois", 8.5, RED) + T(60, 90, "pieds joints", 8, BLU, "end") + mark(nk[0] + 8, nk[1] + 14, "sternum", -30, -22, PINK) + T(235, 120, "puis yeux fermés", 8, GRY), "Équilibre : poussées sternales");
    const top = svg(corridor(30, 160, 100, 46, 6) + loop(30, 160, 88, 112) + topP([90, 88], 0, { grey: true }) + P("M96,70 l5,-3", "none", "#6b4f2f", 3) + T(95, 56, "marche : rythme habituel, puis plus vite mais sûr", 7.5, GRY) +
      C(244, 100, 28, "#eef1f6", "#b9c2d3", 1.2) + topP([244, 100], 90, { grey: true }) + rotArrow([244, 100], 22, -50, 240) + T(244, 148, "tour de 360°", 8.5, BLU) + T(95, 138, "avec l'aide technique habituelle", 7.5, GRY), "Vue de dessus : marche et tour de 360°");
    S["msp:gb_tinetti"] = { views: [[v1, "Équilibre (/16) sur chaise dure sans accoudoirs : équilibre assis, se lever, tentatives, équilibre debout immédiat et prolongé."], [v2, "Poussées sternales pieds joints (3 fois), yeux fermés, tour de 360°, s'asseoir."], [top, "Marche (/12) dans un couloir, rythme habituel puis plus rapide mais sûr, avec l'aide technique habituelle : mise en route, longueur et hauteur du pas, symétrie, continuité, trajectoire, tronc, écartement des talons."]],
      q: { t: "Que conclus-tu d'un score de Tinetti ?", o: ["Score /28 (équilibre /16 + marche /12) ; 28 = normal", "< 26 : problème d'équilibre ou de marche", "< 19 : risque de chute multiplié par 5 (19-24 : risque élevé)", "14 items cotés de 0 à 4, score sur 56", "Le score donne la cause du trouble (sensibilité, moteur, tonus, cognitif)"], ok: [0, 1, 2] },
      tip: "« LE test en gériatrie », à connaître item par item pour la MSP. Il ne donne pas la cause : il faut ensuite chercher pourquoi (sensibilité, moteur, tonus, cognitif).",
      msp: ["gb_tinetti", "nx_tinetti"] };
  }
  // ===================== TEST UNIPODAL =====================
  { const one = (up, mood = "") => { const b = pose.stand({ x: 150, dir: 1 }), hp = b.f.hp;
      return person(merge(b, { grey: true, mood, n: { an: [153, 184], hp: [152, 106] }, f: up ? { hp: [150, 106], kn: [166, 130], an: [150, 148], elS: 1 } : { an: [140, 184] } })); };
    const guard = k => { const b = pose.stand({ x: 250, dir: -1, kind: "kine" }); return person(merge(b, { n: { wr: [226, 100], elS: -1 }, f: { wr: [240, 98], elS: -1 } })); };
    const v1 = svg(floor + one(true) + guard() + T(60, 60, "yeux ouverts, sans appui", 8.5, BLU) + T(60, 72, "le patient lève un pied", 8.5, BLU) + T(60, 100, "ne pas le toucher,", 7.5, GRY) + T(60, 110, "rester prêt à le rattraper", 7.5, GRY), "Vue de côté : appui monopodal");
    const v2 = svg(floor + one(true) + chrono([236, 54], 10) + T(236, 80, "jusqu'à 30 s maximum", 8.5, BLU) + T(236, 91, "2 ou 3 essais,", 8, GRY) + T(236, 101, "chaque côté", 8, GRY) + T(70, 60, "meilleur essai", 8.5, GRN), "Chronométrage");
    const rA = svg(floor + one(true) + screen(190, 40, 110, 34, "≥ 5 s", "pas de risque de chute (seuil)", GRN), "Résultat");
    const rB = svg(floor + one(false, "aie") + screen(190, 40, 110, 34, "< 5 s", "risque de chute", RED) + T(80, 140, "repose le pied", 8.5, RED), "Résultat");
    S["msp:gb_unipodal"] = { views: [[v1, "Debout, yeux ouverts, sans appui, le patient lève un pied."], [v2, "On chronomètre jusqu'à 30 s maximum ; meilleur de 2 ou 3 essais, de chaque côté."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : tient au moins 5 s, pas de risque de chute selon ce seuil", "B : < 5 s : risque de chute", "On chronomètre jusqu'à 30 s maximum, meilleur de 2 ou 3 essais de chaque côté", "Pieds joints, yeux fermés, 30 s", "Marcher en tandem sur une ligne de 3 m"], ok: [0, 1, 2] },
      tip: "Test de dépistage simple du risque de chute. Cotation : temps en secondes.",
      msp: ["gb_unipodal"] };
  }
  // ===================== ARM CURL 30 s =====================
  const dumb = (p, deg = 0, w = 20) => `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${deg})"><rect x="${-w / 2}" y="-1.8" width="${w}" height="3.6" fill="#6b7280"/><rect x="${-w / 2 - 3}" y="-6" width="5" height="12" rx="1.5" fill="#2f2b3a"/><rect x="${w / 2 - 2}" y="-6" width="5" height="12" rx="1.5" fill="#2f2b3a"/></g>`;
  { const cx = 140, bs = pose.sit({ seat: [cx, 136], lean: 0 }), sh = bs.n.sh;
    const arm = (flex) => { const el = [sh[0] + 3, sh[1] + 24], wr = flex ? [el[0] + 8, el[1] - 22] : [el[0] + 3, el[1] + 22];
      return chair(cx - 24, 186, 46, 44, 1) + person(merge(bs, { grey: true, n: { el, wr, elS: 1 }, f: { wr: [cx + 24, 124], elS: 1 } })) + dumb(add(wr, [0, flex ? -3 : 3]), flex ? -75 : 90, 16); };
    const v1 = svg(floor + arm(false) + T(210, 60, "assis, haltère de 3 kg", 8.5, BLU, "start") + T(210, 71, "(F : souvent 2,3 kg", 8, GRY, "start") + T(210, 81, "dans la version d'origine)", 8, GRY, "start") + T(60, 100, "coude tendu", 8.5, GRN, "end"), "Départ");
    const v2 = svg(floor + arm(true) + rotArrow([sh[0] + 3, sh[1] + 24], 30, 90, 20, RED) + T(210, 60, "flexion complète du coude", 8.5, RED, "start") + T(210, 71, "le plus de fois possible", 8.5, RED, "start") + chrono([262, 110], 10) + T(262, 132, "30 s", 8.5, RED), "Arrivée");
    const rA = svg(floor + arm(true) + screen(190, 30, 116, 34, "femme ≈ 13, homme ≈ 16", "flexions en 30 s", GRN), "Résultat");
    const rB = svg(floor + arm(false) + screen(190, 30, 116, 34, "moins que la norme", "force du MS réduite", RED), "Résultat");
    S["msp:gb_armcurl"] = { views: [[v1, "Assis, haltère de 3 kg (femme : souvent 2,3 kg dans la version d'origine)."], [v2, "Flexions complètes du coude le plus de fois possible en 30 s."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : norme des supports atteinte (femme 13, homme 16)", "B : en dessous de la norme : force des membres supérieurs réduite", "On compte le nombre de flexions en 30 s", "Push-up sur les accoudoirs pendant 1 minute", "Serrer un dynamomètre 3 fois"], ok: [0, 1, 2] },
      tip: "Senior Fitness Test : évalue la force des membres supérieurs. Cotation : nombre de flexions en 30 s.",
      msp: ["gb_armcurl"] };
  }
  // ===================== HANDGRIP =====================
  { const cx = 140, bs = pose.sit({ seat: [cx, 136], lean: 0 }), sh = bs.n.sh;
    const dyn = p => `<rect x="${f(p[0] - 6)}" y="${f(p[1] - 8)}" width="12" height="22" rx="4" fill="#3d4c63" stroke="#232c3a"/><rect x="${f(p[0] - 4)}" y="${f(p[1] - 6)}" width="8" height="6" fill="#bdf2c8"/>`;
    const sc = (mood = "") => { const el = [sh[0] + 2, sh[1] + 25], wr = [el[0] + 23, el[1] - 1]; return chair(cx - 24, 186, 46, 44, 1) + person(merge(bs, { grey: true, mood, n: { el, wr, elS: 1 }, f: { wr: [cx + 24, 126], elS: 1 } })) + dyn(add(wr, [6, 2])); };
    const el = [sh[0] + 2, sh[1] + 25];
    const v1 = svg(floor + sc() + angle(el, 16, 90, 0, "90°") + T(200, 60, "assis, coude à 90°,", 8.5, BLU, "start") + T(200, 71, "avant-bras neutre", 8.5, BLU, "start") + T(200, 92, "dynamomètre :", 8, GRY, "start") + T(200, 103, "serrer au maximum", 8, GRY, "start"), "Vue de côté");
    const v2 = svg(floor + sc() + T(200, 60, "3 essais par main", 8.5, BLU, "start") + T(200, 71, "meilleure valeur gardée", 8.5, GRN, "start") + chrono([262, 110], 9), "Essais");
    const rA = svg(floor + sc() + screen(190, 30, 116, 34, "≥ 15 kg", "(cours)", GRN), "Résultat");
    const rB = svg(floor + sc("aie") + screen(180, 30, 134, 44, "< 15 kg : risque de dénutrition,", "perte fonctionnelle, dépendance", RED), "Résultat");
    S["msp:gb_handgrip"] = { views: [[v1, "Assis, coude à 90°, avant-bras neutre ; serrer le dynamomètre au maximum."], [v2, "3 essais par main, on garde la meilleure valeur (kg)."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : au-dessus du seuil du cours (15 kg)", "B : < 15 kg : risque de dénutrition, de perte fonctionnelle et de dépendance", "Hors cours (EWGSOP2) : < 27 kg homme, < 16 kg femme", "Soulever un haltère de 3 kg en 30 s", "Serrer la main du kiné et coter de 0 à 5"], ok: [0, 1, 2] },
      tip: "Marqueur de sarcopénie et de dénutrition (fragilité). Le seuil EWGSOP2 est hors cours.",
      msp: ["gb_handgrip"] };
  }
  // ===================== SPPB =====================
  { const feet = (cx, cy, kind) => { const ft = (x, y) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="5.5" ry="13" fill="#3b3e4a" stroke="#24262e"/>`;
      return kind === 0 ? ft(cx - 7, cy) + ft(cx + 7, cy) : kind === 1 ? ft(cx - 7, cy + 7) + ft(cx + 7, cy - 7) : ft(cx, cy + 14) + ft(cx, cy - 14); };
    const pan = (x, t) => `<rect x="${x}" y="44" width="92" height="104" rx="8" fill="#fff" stroke="#b9c2d3"/>` + T(x + 46, 62, t, 8, GRY) + feet(x + 46, 100, ["pieds joints", "semi-tandem", "tandem"].indexOf(t)) + T(x + 46, 142, "10 s", 8.5, RED);
    const v1 = svg(pan(14, "pieds joints") + pan(114, "semi-tandem") + pan(214, "tandem") + T(160, 172, "vue de dessus des pieds, 10 s chacun", 8.5, BLU) + T(160, 184, "(chaque partie cotée /4)", 8, GRY), "Équilibre : trois positions");
    const v2 = svg(corridor(50, 270, 90, 50, 4) + P("M50,65 v50 M270,65 v50", "none", RED, 3) + steps(60, 260, 90, 10) + topP([70, 90], 90, { grey: true }) + dim(50, 270, 140, "4 m (vitesse de marche)") + chrono([284, 150], 8) + T(160, 56, "marche à vitesse habituelle, temps chronométré", 8, GRY), "Vitesse de marche sur 4 m");
    const [c1] = chairViews({ grey: true, time: "5 levers" });
    S["msp:gb_sppb"] = { views: [[v1, "Équilibre pieds joints, semi-tandem, tandem (10 s chacun)."], [v2, "Vitesse de marche sur 4 m."], [c1, "5 levers de chaise chronométrés. Chaque partie est cotée sur 4."]],
      q: { t: "Que conclus-tu d'un score de SPPB ?", o: ["Score /12 (3 parties de /4 : équilibre, marche sur 4 m, 5 levers de chaise)", "< 10 : risque de chute et de dépendance", "≤ 8 : performance basse (sarcopénie sévère selon EWGSOP2)", "14 items d'équilibre cotés de 0 à 4", "Se lever, marcher 3 m, revenir (chronométré)"], ok: [0, 1, 2] },
      tip: "Batterie de performance, complément hors cours (Guralnik 1994). Évalue la performance des membres inférieurs ; fragilité, sarcopénie.",
      msp: ["gb_sppb"] };
  }
  // ===================== SCHELLONG =====================
  { const cuff = (x, y, deg = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${deg})"><rect x="-6" y="-7" width="12" height="14" rx="2" fill="#f2a33a" stroke="#a96714"/></g>`;
    const lying = (mood = "") => { const hip = [120, 127], pb = pose.supine({ hip, dir: -1 }), sh = pb.n.sh; return tableSide(14, 306) + person(merge(pb, { grey: true, mood })) + cuff(sh[0] + 14, sh[1] + 2, 90); };
    const standing = (mood = "") => { const b = pose.stand({ x: 110, dir: 1 }), sh = b.n.sh; return person(merge(b, { grey: true, mood })) + cuff(sh[0] + 1, sh[1] + 12, 0); };
    const kn = person(merge(pose.stand({ x: 240, dir: -1, kind: "kine" }), {}));
    const v1 = svg(floor + lying() + T(210, 70, "couché 5 à 10 minutes", 8.5, BLU, "start") + T(210, 82, "puis TA et FC", 8.5, BLU, "start") + chrono([60, 70], 9) + T(60, 92, "5-10 min", 8, RED), "Vue de côté : couché");
    const v2 = svg(floor + standing() + T(180, 56, "debout : TA et FC", 8.5, BLU, "start") + T(180, 68, "à 1, 3 et 5 minutes", 8.5, BLU, "start") + T(180, 90, "on note les symptômes", 8, GRY, "start") + chrono([262, 130], 9) + T(60, 100, "brassard", 8, GRY, "end"), "Vue de côté : debout");
    const grid = (a, b, c, col) => `<rect x="170" y="36" width="140" height="62" rx="6" fill="#fff" stroke="${col}" stroke-width="1.4"/>` + T(240, 52, a, 8, col) + T(240, 66, b, 8, col) + T(240, 80, c, 8, col);
    const rA = svg(floor + standing() + grid("couché → debout", "TA systolique : baisse < 20 mmHg", "diastolique : baisse < 10 mmHg", GRN), "Résultat");
    const rB = svg(floor + standing("aie") + grid("couché → debout", "systolique : baisse ≥ 20 mmHg", "ou diastolique : baisse ≥ 10 mmHg", RED) + T(240, 118, "vertiges au lever", 8.5, RED), "Résultat");
    S["msp:gb_schellong"] = { views: [[v1, "TA et FC après 5 à 10 minutes couché."], [v2, "Puis debout à 1, 3 et 5 minutes ; on note les symptômes."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : pas de variation suffisante : pas d'hypotension orthostatique", "B : baisse de la systolique ≥ 20 mmHg ou de la diastolique ≥ 10 mmHg : hypotension orthostatique", "Utile si vertiges au lever ou après alitement", "TA prise une seule fois assis", "Marcher 6 minutes puis prendre la TA"], ok: [0, 1, 2] },
      tip: "Test clinique. Cotation : variation de TA (mmHg) et de FC.",
      msp: ["gb_schellong"] };
  }
  // ===================== ESCALIERS =====================
  { const stairs = n => { let s = ""; for (let i = 1; i <= n; i++) s += `<rect x="${100 + 24 * (i - 1)}" y="${186 - 14 * i}" width="24" height="${14 * i}" fill="#a7b4c4" stroke="#6b7a8c"/>`; return s; };
    const rail = (x0, x1) => { const y = x => 186 - 14 * (x - 100) / 24 - 66; let s = P(`M${x0},${f(y(x0))} L${x1},${f(y(x1))}`, "none", "#8c6a48", 3); for (let x = 112; x < x1; x += 48) s += P(`M${x},${f(y(x))} v${f(66)}`, "none", "#8c6a48", 1.5); return s; };
    const climb = (alt, mood = "") => { const z = .8, b = pose.stand({ x: 160, y: 144, dir: 1, z }), sh = b.n.sh;
      return person(merge(b, { grey: true, mood, n: alt ? { hp: [162, 82], an: [182, 127], knS: -1, wr: [176, 76], elS: 1 } : { an: [172, 141], wr: [176, 76], elS: 1 }, f: alt ? { an: [154, 141] } : { an: [158, 141], wr: [170, 82], elS: 1 } })); };
    const v1 = svg(stairs(6) + floor.replace("y=\"186\"", "y=\"186\"") + climb(true) + rail(100, 250) + T(26, 60, "rampe : utilisée ou non", 8, BLU, "start") + T(26, 74, "jambe qui commence", 8, BLU, "start") + T(26, 88, "enjambement alterné", 8, BLU, "start") + T(26, 99, "ou marche par marche", 8, BLU, "start"), "Vue de côté : montée");
    const v2 = svg(stairs(6) + floor + climb(true) + rail(100, 250) + chrono([60, 150], 10) + T(60, 174, "chronométrer", 8, RED) + T(26, 60, "nombre de marches par minute", 8, BLU, "start") + T(26, 74, "aide technique ou humaine ?", 8, BLU, "start"), "Chronométrage et aides");
    const rA = svg(stairs(6) + floor + climb(true) + rail(100, 250) + screen(10, 34, 128, 34, "enjambement alterné", "sans rampe ni aide", GRN), "Résultat");
    const rB = svg(stairs(6) + floor + climb(false, "aie") + rail(100, 250) + screen(10, 34, 128, 52, "marche par marche", "rampe indispensable,", RED) + T(74, 79, "appréhension", 7.5, RED), "Résultat");
    S["msp:ns_escaliers"] = { views: [[v1, "Observer la montée et la descente : utilisation de la rampe ou non, type d'enjambement (alterné ou marche par marche), jambe qui commence."], [v2, "Chronométrer : nombre de marches par minute ; besoin d'une aide technique ou humaine."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : enjambement alterné, sans rampe ni aide : pas de limitation observée", "B : marche par marche, rampe ou aide indispensable, appréhension : limitation fonctionnelle aux escaliers", "Indispensable si le patient a des escaliers chez lui (objectif de traitement, adaptation du domicile)", "Marcher 2 minutes dans un couloir", "Monter sur un step 10 fois en 20 s"], ok: [0, 1, 2] },
      tip: "Cotation : description et nombre de marches par minute.",
      msp: ["ns_escaliers"] };
  }
  // ===================== MARCHE EN DOUBLE TÂCHE =====================
  { const scene = (o = {}) => floor + coneSide(24) + coneSide(300) + walker({ x: 120, grey: true, s: o.s || 1, mood: o.mood || "" }) + kineChrono(286, -1);
    const v1 = svg(scene(), "Marche spontanée");
    const v2 = svg(scene() + bubble(120, 40, "20, 19, 18, 17...", 90, BLU, [4, 14]) + T(176, 70, "décompte à l'envers", 8.5, BLU, "start") + T(176, 81, "ou tâche verbale", 8.5, BLU, "start") + T(176, 98, "noter mots, chiffres,", 7.5, GRY, "start") + T(176, 108, "erreurs", 7.5, GRY, "start"), "2. Marche + tâche attentionnelle");
    const rA = svg(scene() + bubble(120, 40, "20, 19, 18, 17...", 90, GRN, [4, 14]) + screen(170, 56, 112, 34, "marche inchangée", "tâche correcte", GRN), "Résultat");
    const rB = svg(scene({ s: .45, mood: "aie" }) + bubble(120, 40, "20, 19... euh...", 90, RED, [4, 14]) + screen(170, 56, 112, 34, "marche dégradée", "ou erreurs à la tâche", RED), "Résultat");
    S["msp:ns_doubletache"] = { views: [[v1, "Marche spontanée d'abord : paramètres de la marche."], [v2, "On ajoute un décompte (compter à l'envers) ou une tâche verbale ; on observe les paramètres de la marche et on note les mots, chiffres et erreurs."]],
      res: [["A", rA], ["B", rB]],
      q: { t: "Que conclus-tu ?", o: ["A : ni la marche ni la tâche ne se dégradent", "B : la marche ou la tâche cognitive se dégrade en double tâche : marche dépendante de l'attention, risque de chute augmenté", "La double tâche reproduit la vie quotidienne (obstacles, distractions sonores) qui mobilise l'attention", "Marcher 10 m le plus vite possible sans consigne", "Marcher en tandem yeux fermés"], ok: [0, 1, 2] },
      tip: "Cotation : paramètres de marche avec et sans tâche ; nombre de mots, de chiffres et d'erreurs.",
      msp: ["ns_doubletache"] };
  }
})();

// ===== Raccordement aux applis =====
(function () {
  const S = window.KINE_SCHEMAS;
  // fiches MSP des 5 premiers tests de hanche
  [["hanche-t-thomas", "thomas"], ["hanche-t-faber", "faber"], ["hanche-t-ober", "ober"], ["hanche-t-trendelenburg", "trendel"]].forEach(([k, m]) => { if (S[k]) S[k].msp = [...new Set([...(S[k].msp || []), m])]; });
  // Vidéos Physiotutors choisies pour chaque dessin (lien direct)
  const V = window.KINE_VIDEOS = {"hanche-t-beighton":"ZwWts_P-Xws","hanche-t-faber":"89Qiht82zmg","hanche-t-thomas":"NMDd-4NspHs","hanche-t-ober":"Amjv6FzDeLE","hanche-t-thomasmod":"n8zRF56N-U8","hanche-t-trendelenburg":"DF4_IckG2pE","hanche-t-fadir":"xyJUIhsL4lg","hanche-t-noble":"PmUGl7ryQOo","hanche-t-rennes":"pKktA1bjQbc","hanche-t-clino":"qhDv5ZmQFhs","hanche-t-coxtest":"8xrDWgIUMO4","hanche-t-mob-flex":"g0Xg68ytaYQ","hanche-t-mob-rot":"g0Xg68ytaYQ","hanche-t-mob-abd":"g0Xg68ytaYQ","hanche-t-mob-ext":"g0Xg68ytaYQ","hanche-t-mob-add":"g0Xg68ytaYQ","hanche-t-conflit":"To4r0YQI6Nc","si-t-sacral":"7rxOWC9qoOA","si-t-thigh":"id4GqQ82BiM","si-t-4p":"id4GqQ82BiM","si-t-distraction":"OUwzaMVgGMk","si-t-compression":"pWjvrhWMR4w","si-t-gaenslen":"ED_bYoQk9d4","si-t-tfd":"HBapDoZZ_T8","si-t-gillet":"dvhvKXnXAac","si-t-patrick":"89Qiht82zmg","si-t-aslr":"qhDv5ZmQFhs","msp:aslr":"qhDv5ZmQFhs","si-t-trigger-pir":"zha5jIv4_44","lomb-t-rot":"kFkRa17hlVc","lomb-t-force":"ptO9ZvsUPDg","lomb-t-dermatomes":"SzAyUsA25MQ","lomb-t-lasegue":"LdAD9GNv8FI","lomb-t-slump":"HFGfP84uwEo","cerv-t-adson":"BnwwvuSagIU","cerv-t-spurling":"3ZSNdv0o0yk","cerv-t-eden":"yV1V90ohpvM","cerv-t-bakody":"8_AHkiiPYS8","cerv-t-roos":"rM4fB-t_l9E","cerv-t-wright":"L6BoVyE_vfE","msp:or_leri":"4VxKyPRq6HA","msp:or_ulnt":"rir6x6Iiqc4","msp:or_schober":"xijrrijZGqY","msp:or_rancurel":"V49zvZMZQTM","msp:flexrot":"TziMAn77ZRU","tm-t-stabilizer":"O0bMUrzZxAA","msp:or_transverse":"O0bMUrzZxAA","msp:or_extcerv":"qUZ5QzuoQsw","msp:or_flexprof":"0JEWM_McBmM","msp:or_reposit":"rd4arBuB4cU","msp:or_passext":"2OyQGH9vzok","msp:or_ely":"0FgacndWb4Q","msp:or_mckenzie":"ShM14BoX2WE","msp:jobe":"sczh9mw_upE","msp:fullcan":"NuBOHdm20cc","msp:relocation":"YX1uJhjhwWg","msp:neer":"nNyax0iocZo","msp:hawkins":"GmEYBVEwYB0","msp:arc":"evQkUXa3rgQ","msp:release":"10uSROESJdo","msp:apprehension":"jZ29dAXKA5M","msp:srt":"tyxDTbVn_gg","msp:jerk":"j_qG1MNOws8","msp:sat":"r-vODYKgn3s","msp:speed":"gbG_O9Gv8aQ","msp:loadshift":"yisL1nTx7-Y","msp:patte":"m37QX-VJjPM","msp:liftoff":"AgkTH52_PBI","msp:obrien":"PtpEdfYcQHk","msp:belly":"RDfStbLsj6Q","msp:bicepsload":"vO6wz8D51bA","msp:yergason":"VacicmeoaW4","msp:gird":"RtTa4dvZsYc","msp:crossarm":"liyd2Jz3m4E","msp:hook":"YsqdHsuLgC4","msp:squeezeBic":"EGKj3rB2Jn8","msp:clairon":"jcmEOCeyIDI","msp:lachman":"JFkbKNNa7xQ","msp:mcmurray":"lwDFPAyGGgI","msp:smillie":"4TnCQppTy1g","msp:pivot":"qqy5IfkEvfw","msp:tiroir":"AT3Z7EOd3aU","msp:zohlen":"pRqnODPqxFs","msp:appley":"6Z_9lfX_Pc8","msp:glacon":"r18O50lzMGw","msp:sebt":"qFVuS-P2FrI","msp:cotton":"MClYsVLGhfA","msp:squeeze":"ANgWSz0UoDg","msp:stepdown":"Io0TgfyQLAk","msp:frick":"s53uzyUv0bc","msp:sp_crossover":"mZk26NvfIVI","msp:hop":"mZk26NvfIVI","msp:sidehop":"CHTPHTe7eNU","msp:windlass":"fg0PtnoAzSs","msp:ottawa":"Ai90tgrsecY","msp:talartilt":"kuf-tFSQrVk","msp:sp_navdrop":"BejuNMmD7-Y","msp:lunge":"U7woPNLUT3Q","msp:sp_palpmtss":"TmwAZSc-f_E","msp:babinski":"iV_a2WSbdM8","msp:hoffmann":"uVI55amnVuk","msp:nx_clonus":"JW3jyUkFVdA","msp:tug":"grrYoBucNPE","msp:gb_tinetti":"HU34ofZqrIA","msp:rb_sts":"O1BXw0abQLs","msp:ns_perim":"Xfjf9qm0VR0"};
  const yt = i => "https://www.youtube.com/watch?v=" + i;
  // vidéo d'une fiche MSP (id MSP) ou d'une technique ortho (id ortho)
  window.KINE_VIDEO_MSP = id => { if (V["msp:" + id]) return yt(V["msp:" + id]); const k = Object.keys(S).find(k => V[k] && (S[k].msp || []).includes(id)); return k ? yt(V[k]) : null; };
  window.KINE_VIDEO = id => { if (V[id]) return yt(V[id]); for (const m of (S[id] && S[id].msp) || []) { const u = window.KINE_VIDEO_MSP(m); if (u) return u; } return null; };
  // Appli MSP : dessin d'une fiche de test MSP (clé « msp:<id> » en priorité, sinon un dessin dont le champ msp cite l'id)
  window.KINE_MSP = id => S["msp:" + id] || Object.values(S).find(s => (s.msp || []).includes(id)) || null;
  // Appli ortho : les tests du cours de Mme Desmet (décrits dans les chapitres) deviennent des fiches « Techniques et tests »
  const O = window.ORTHO;
  if (O && O.techniques) for (const [id, s] of Object.entries(S)) if (s.titre && s.zone && !id.startsWith("msp:") && !O.techniques.some(t => t.id === id))
    O.techniques.push({ id, zone: s.zone, titre: s.titre, cat: s.cat || "Test", pathos: s.pathos || [], src: s.src || [], html: s.html || "" });
})();
