"use strict";
// ============================================================================
//  APPLI PATHOLOGIES : une seule appli qui relie pathologies, tests, structures
//  anatomiques, terrains, cas cliniques, QCM et sources.
//  Le contenu vient TEL QUEL des applis existantes (MSPDATA, ORTHO, QDATA,
//  MSPFP) ; window.LIENS (data/liens.js, généré par gen/gen.py) ajoute les
//  liens croisés, et window.ATLAS (data/atlas.js) l'inventaire par zone.
//  Rien n'est inventé ici : cette couche ne fait que relier et afficher.
// ============================================================================
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = s => document.querySelector(s);
const norm = s => String(s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe");
const strip = h => String(h || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

const M = window.MSPDATA || { PATHOS: {}, TESTS: {}, SRC: {}, REMARQUES: [], CELLS: [], PATHO_TYPES: {} };
const O = window.ORTHO || { pathos: [], chapitres: [], cas: [], qcm: [], techniques: [], remarques: [], src: {}, zones: [] };
const Q = window.QDATA || { fiches: {}, questions: [], imgs: {}, sources: {} };
const FP = window.MSPFP || { fiches: {}, cats: {} };
const L = window.LIENS || { fiches: {}, tests: {}, structures: {}, terrains: {} };
const A = window.ATLAS || null;

// ---------- Progression (révisions, QCM) ----------
const K_VUES = "appli-patho-vues", K_QCM = "appli-patho-qcm", K_SET = "appli-patho-reglages";
const VUES = load(K_VUES, {}); const QR = load(K_QCM, {}); const SET = Object.assign({ tri: "alpha", groupe: "", zone: "", nz: "" }, load(K_SET, {}));
function vu(id) { const v = VUES[id] = VUES[id] || { n: 0, last: 0 }; if (Date.now() - v.last > 30 * 60e3) v.n++; v.last = Date.now(); save(K_VUES, VUES); }
const K_KID = "appli-patho-enfants"; const KID = load(K_KID, {});
function qcmRes(id, ok, fid) { if (ok && fid) { KID[fid] = (KID[fid] || 0) + 1; save(K_KID, KID); } QR[id] = { r: ok ? 1 : 0, t: Date.now(), n: ((QR[id] || {}).n || 0) + 1 }; save(K_QCM, QR);
  // progression partagée avec l'appli d'anat (XP, croquettes, enfants)
  const S = load("kine_shared_progress", {}) || {}; const m = S.patho = S.patho || { bonnes: 0, total: 0, parJour: {} };
  const d = todayKey(), j = m.parJour[d] = m.parJour[d] || { bonnes: 0, total: 0 }; m.total++; j.total++; if (ok) { m.bonnes++; j.bonnes++; } m.maj = Date.now(); save("kine_shared_progress", S); }

// ---------- Groupes et zones ----------
const GROUPES = { otr: "🦴 OTR (ortho, trauma, rhumato)", sport: "🏃 Sport", geria: "👵 Gériatrie", pedia: "👶 Pédiatrie", methode: "🧭 Méthode et examen" };
const ZONES = { cerv: "Rachis cervical", thor: "Rachis thoracique", lomb: "Rachis lombaire", si: "Bassin et sacro-iliaque", hanche: "Hanche", genou: "Genou", cheville: "Cheville et pied", epaule: "Épaule", coude: "Coude", main: "Poignet et main", tete: "Tête (céphalées, ATM)", jambe: "Cuisse et jambe", general: "Général / plusieurs zones" };
const ZRX = [["cerv", /cervic|whiplash|nevralgie d'arnold|defile|torticolis|parsonage/], ["thor", /thorac|dorsal|scheuermann|scoliose|thorax/], ["lomb", /lomb|radicul.*lomb|sciati|crural|hernie discale lomb|canal lombaire|queue de cheval|spondylo|facettaire|baastrup|forestier|derangement|tassement|vertebr/],
  ["si", /sacro|bassin|pubi|symphyse|iliaque|coccy/], ["hanche", /hanche|cox|pth|femoro-acetab|col du femur|extremite superieure du femur|piriforme|fessier|glute|trochant|ddh|lch/], ["genou", /genou|lca|lcp|menisq|rotul|patell|femoro-patell|sfp|gonarthr|ptg|plateau tibial|collateraux|osteotomie|bandelette|sbit/],
  ["cheville", /chevill|pied|achill|plantaire|talalgie|haglund|syndesmose|calcan|pied bot/], ["epaule", /epaule|coiffe|acromio|capsulite|omarthr|humerus|cools|luxation glen|instabilite d'epaule|ptei/], ["coude", /coude|epicondyl|biceps distal/],
  ["main", /poignet|main|pouce|canal carpien/], ["tete", /cephal|migraine|tete|atm/], ["jambe", /ischio|adducteur|mollet|dechirure|mtss|tibial|loges|cuisse|jambe/]];
const OZ = { cerv: "cerv", lomb: "lomb", hanche: "hanche", si: "si", tm: "general", gen: "general" };
const FICHES = Object.values(L.fiches).filter(f => f.app === "msp" || f.app === "ortho");
for (const f of FICHES) {
  f.groupes = f.app === "ortho" ? ["otr"] : [...new Set([f.cell, ...(f.types || []).filter(t => GROUPES[t])])];
  if (f.app === "ortho") f.zones = [OZ[f.zone] || "general"];
  else { const t = norm(f.titre); f.zones = ZRX.filter(([, rx]) => rx.test(t)).map(([z]) => z); if (!f.zones.length) f.zones = ["general"]; }
  if (A) { const a = (A.pathologies || []).filter(p => (p.fiches || []).includes(f.id)); if (a.length) f.atlas = a.map(p => p.id); }
  f.nCasTotal = (f.nCas || 0) + Object.values(L.fiches).filter(c => c.app === "ortho-cas" && false).length;
}
const FBYID = Object.fromEntries(Object.values(L.fiches).map(f => [f.id, f]));
const TESTS = L.tests, STR = L.structures, TERR = L.terrains;
const STRBYNAME = Object.fromEntries(Object.values(STR).map(x => [x.nom, x]));
const fTitle = id => (FBYID[id] || {}).titre || id;
const fHref = id => String(id).startsWith("atlas:") ? "#/atlas/p/" + encodeURIComponent(String(id).slice(6)) : "#/f/" + encodeURIComponent(id);
const fLink = id => `<a href="${fHref(id)}">${esc(fTitle(id))}</a>`;
const ICO = { atlas: "🗺️", msp: "📗", ortho: "📘", "ortho-chap": "📑", "ortho-cas": "🧑‍⚕️", fullphysio: "✨" };

// ---------- Index inverse : pour chaque fiche, ses tests / structures / terrains ----------
const BYF = {};
const bf = id => BYF[id] = BYF[id] || { tests: new Set(), str: new Set(), terr: new Set() };
for (const [k, t] of Object.entries(TESTS)) t.fiches.forEach(f => bf(f).tests.add(k));
for (const [k, s] of Object.entries(STR)) s.fiches.forEach(f => bf(f).str.add(k));
for (const [k, t] of Object.entries(TERR)) t.fiches.forEach(f => bf(f).terr.add(k));
// fiches Fullphysio et chapitres ortho rattachés à une fiche pathologie
const FP_OF = id => id.startsWith("msp:") && FP.fiches[id.slice(4)] ? "fp:" + id.slice(4) : null;


// ---------- Les enfants des pathologies (repris de l'appli d'anat : même dessin, mêmes 6 âges) ----------
// Chaque pathologie a son enfant. Il grandit avec les bonnes réponses aux QCM de SA pathologie :
// ici, et dans les applis MSP / ortho du même site (progression partagée).
const ART = window.ANIMALS_ART, PFED = [0, 2, 5, 9, 14, 20];
const ZFAM = { cerv: "cou", thor: "dos", lomb: "dos", si: "hanche", hanche: "hanche", genou: "genou", cheville: "pied", epaule: "epaule", coude: "epaule", main: "epaule", tete: "cou", jambe: "muscle", general: "os" };
const METHODE = f => (f.types || []).includes("methode") && !(f.types || []).some(t => t === "sport" || t === "otr" || t === "geria") || /^(msp:(techniques|anam-papalia|gb_examen|gb_anam|gb_bilans|gb_echelles|or_examen|sx_exos|sp_methode|tv2_sport_renfo|c2_physio|sp_tm)|ortho:tm-p-dysfonction)$/.test(f.id);
if (ART && window.KIDS_NEW) KIDS_NEW(FICHES.filter(f => !METHODE(f) && !ART.PATHO_BY[f.id]).map(f => ({ key: f.id, titre: f.titre, fam: (f.groupes || []).includes("pedia") ? "bebe" : ZFAM[f.zones[0]] || "os", old: (f.groupes || []).includes("geria") })));
const kidOf = fid => ART && ART.PATHO_BY ? ART.PATHO_BY[fid] : null;
function kidOk(fid) {
  if (typeof ALIAS !== "undefined" && ALIAS[fid]) return (KID[fid] || 0) + kidOk(ALIAS[fid]);
  let n = KID[fid] || 0; const [app, pid] = fid.split(":");
  if (app === "msp") { const Mp = load("revanat-msp-v1", {}) || {}, pre = "msp:" + pid + ":"; for (const k in Mp) if (k.startsWith(pre) && Mp[k] && Mp[k].ok) n += Mp[k].ok; }
  if (app === "ortho") { const Pp = load("revanat-ortho-v1", {}) || {}; O.qcm.filter(q => q.patho === pid).forEach(q => { const r = Pp["q:" + q.id]; if (r && r.ok) n += r.ok; }); }
  return n;
}
const kidStage = fid => { const n = kidOk(fid); let s = 0; PFED.forEach((t, i) => { if (n >= t) s = i; }); return s; };
function kidScene(fid, small) {
  const k = kidOf(fid); if (!k) return "";
  const st = kidStage(fid), n = kidOk(fid), next = PFED[st + 1];
  const svg = ART.renderSvg(k, "x", { stg: st });
  if (small) return `<span class="kmini">${svg}</span>`;
  return `<section class="card"><div class="pscene">${ART.PATHO_DECOR(k.patho.decor)}<div class="pkid">${svg}</div></div>
    <p><b>${esc(k.name)}</b> ${k.patho.ico || ""} · ${esc((ART.HSTAGES || [])[st] || "")} ${k.patho.nouveau ? `<span class="tag">nouvel enfant</span>` : ""}<br><span class="small">${next !== undefined ? `Encore ${next - n} bonne${next - n > 1 ? "s" : ""} réponse${next - n > 1 ? "s" : ""} aux QCM de cette pathologie pour grandir.` : "Il a fini de grandir : bravo !"} (${n} bonnes réponses en tout)</span></p>${revBox(fid)}</section>`;
}

// ---------- Liens automatiques dans le texte ----------
// Chaque mention d'un test, d'une structure ou d'un terrain devient un lien (une fois par section).
const accRx = p => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/a/g, "[aàâä]").replace(/e/g, "[eéèêë]").replace(/i/g, "[iîï]").replace(/o/g, "[oôö]").replace(/u/g, "[uùûü]").replace(/c/g, "[cç]").replace(/oe/g, "(?:oe|œ)").replace(/'/g, "['’]");
const LINKERS = [];
function buildLinkers() {
  const add = (pats, href, cls, title) => pats.filter(p => p.length >= 4 || /^(lca|lcp|lli|lle|tfl)$/.test(p)).forEach(p => LINKERS.push({ p, href, cls, title }));
  for (const [k, t] of Object.entries(TESTS)) add(t.pats || [], "#/t/" + k, "lk-t", t.nom);
  for (const [k, s] of Object.entries(STR)) if (s.fiches.length) add([norm(s.nom)].concat(s.pats || []), "#/s/" + k, "lk-s", s.nom);
  for (const [k, t] of Object.entries(TERR)) add(t.pats.map(x => x.trim()), "#/terrain/" + k, "lk-r", t.nom);
  LINKERS.sort((a, b) => b.p.length - a.p.length);
}
let BIGRX = null;
function linkify(html, ids) {
  if (!LINKERS.length) buildLinkers();
  if (!BIGRX) BIGRX = new RegExp("(?<![\\p{L}\\d])(" + LINKERS.map(l => accRx(l.p)).join("|") + ")(?![\\p{L}\\d])", "giu");
  const done = new Set();
  // on ne touche qu'au texte hors balises et hors liens existants
  let inA = 0;
  return String(html).split(/(<[^>]+>)/).map(part => {
    if (part.startsWith("<")) { if (/^<a\b/i.test(part)) inA++; else if (/^<\/a>/i.test(part)) inA = Math.max(0, inA - 1); return part; }
    if (inA) return part;
    return part.replace(BIGRX, m => {
      const n = norm(m), l = LINKERS.find(x => x.p === n); if (!l || done.has(l.href)) return m;
      done.add(l.href); if (ids) ids.add(l.href);
      return `<a class="lk ${l.cls}" href="${l.href}" title="${esc(l.title)}">${m}</a>`;
    });
  }).join("");
}

// ---------- Images ----------
const PACKS = {};
function loadScript(p) { return PACKS[p] || (PACKS[p] = new Promise((res, rej) => { const s = document.createElement("script"); s.src = p; s.onload = res; s.onerror = () => { delete PACKS[p]; rej(new Error(p)); }; document.head.appendChild(s); })); }
const deckName = { cools: "Cours Papalia (épaule)", kobus: "Pack Kobus", kalt: "Cours Kaltenborn", genou: "Cas cliniques genou", tourne: "Tourné 2019", forestier: "Forestier 2015", hanmk: "Cours Papalia (hanche MK1)", sijmk: "Cours Papalia (SIJ MK1)" };
const capOf = k => { const [d, p] = k.split("-"); return `${deckName[d] || d}, p. ${p}`; };
const mimg = (k, cap) => `<figure class="mfig"><img class="mimg" data-mi="${esc(k)}" alt="${esc(cap || k)}"><figcaption>${esc(cap || "")}</figcaption></figure>`;
const aimg = (k, cap) => `<figure class="mfig"><img class="aimg" data-ai="${esc(k)}" alt="${esc(cap || k)}"><figcaption>${esc(cap || "")}</figcaption></figure>`;
function hydrate() {
  const els = [...document.querySelectorAll("img.mimg[data-mi]:not([src])")].filter(e => !e.closest("details:not([open])"));
  [...new Set(els.map(e => e.dataset.mi.split("-")[0]))].forEach(d => loadScript("msp-img-" + d + ".js").then(() => els.filter(e => e.dataset.mi.startsWith(d + "-")).forEach(e => { const s = (window.MSPIMG || {})[e.dataset.mi]; if (s) e.src = s; })).catch(() => {}));
  const ae = [...document.querySelectorAll("img.aimg[data-ai]:not([src])")].filter(e => !e.closest("details:not([open])"));
  [...new Set(ae.map(e => Q.imgs[e.dataset.ai]).filter(Boolean))].forEach(f => loadScript(f + ".js").then(() => ae.filter(e => Q.imgs[e.dataset.ai] === f).forEach(e => { const s = (window.IMGP || {})[e.dataset.ai]; if (s) e.src = s; })).catch(() => {}));
  if (window.pkHydrate) pkHydrate();
}
document.addEventListener("toggle", e => { if (e.target.open) hydrate(); }, true);
document.addEventListener("click", e => { const i = e.target.closest("img.mimg,img.aimg"); if (!i || !i.src) return; modal(`<img src="${i.src}" style="width:100%;border-radius:12px"><div class="actions center"><button data-act="closeM">Fermer</button></div>`); });

// ---------- Sources ----------
const srcTxtM = k => { const s = M.SRC[k]; if (!s) return ""; const ds = (L.srcDocs || {})[k] || [];
  return `<li><b>${esc(s.t)}</b>${s.k ? ` <span class="tag">${esc(s.k)}</span>` : ""}${s.f ? `<br><span class="small">📁 ${esc(s.f)}</span>` : ""}${ds.map(id => { const d = L.docs[id]; return `<br><a class="msrcdoc" href="#/mdoc/${id}">${d.type === "pdf" ? "📄" : "📝"} Ouvrir « ${esc(d.t)} »${d.type === "pdf" ? ` (${d.n} p.)` : ""}</a>`; }).join("")}</li>`; };
// éléments des applis ortho / MSP cités comme sources mais sans fiche dans l'appli (chapitres, questions, annales, techniques, cas ortho, fiches MSP neuro/respi)
function viewOx(kind, id) {
  const bk = back("javascript:history.back()", "Retour"), f = (L2, x) => (L2 || []).find(y => y.id === x), lk = h => linkify(fixOrtho(h || ""));
  const qa = (q, r) => `<section class="card"><h2>${esc(q)}</h2>${lk(r)}</section>`;
  if (kind === "ch") { const c = f(O.chapitres, id); if (c) return `${bk}<section class="card"><h2>📘 ${esc(c.titre)}</h2><p class="small">Chapitre de l'appli Kiné ortho</p>${lk(c.html)}${srcList(c.src, "ortho")}</section>`; }
  if (kind === "q") { const c = f(O.questions, id); if (c) return bk + qa("❓ " + c.q, c.r) + `<section class="card">${srcList(c.src, "ortho")}</section>`; }
  if (kind === "a") { const c = f(O.annales, id); if (c) return bk + qa("📝 Annale : " + c.q, c.r) + `<section class="card">${srcList(c.src, "ortho")}</section>`; }
  if (kind === "t") { const c = f(O.techniques, id); if (c) return `${bk}<section class="card"><h2>🛠️ ${esc(c.titre)}</h2>${c.cat ? `<p class="small">${esc(c.cat)}</p>` : ""}${lk(c.html || c.desc || c.r || "")}${srcList(c.src, "ortho")}</section>`; }
  if (kind === "cas") { const c = f(O.cas, id); if (c) return `${bk}<section class="card"><h2>🧑‍⚕️ ${esc(c.titre)}</h2>${lk(c.enonce)}</section>` + (c.questions || []).map(q => `<details class="card fold"><summary>${esc(q.q)}</summary>${lk(q.r)}</details>`).join(""); }
  if (kind === "mf") { const p = M.PATHOS[id]; if (p) return `${bk}<section class="card"><h2>📗 ${esc(p.titre)}</h2><p class="small">Fiche de l'appli Révisions MSP${p.statut ? " · " + esc(p.statut) : ""}</p><ul>${(p.resume || []).map(r => `<li>${linkify(r)}</li>`).join("")}</ul></section>` + (p.pro || []).map(c => `<details class="card fold"><summary>${esc(c.titre)}</summary>${linkify(c.html || "")}${srcList(c.src)}</details>`).join("") + ((p.cas || []).length ? `<details class="card fold"><summary>🧑‍⚕️ Cas cliniques (${p.cas.length})</summary>${p.cas.map(c => `<a class="mrow" href="#/cas/${p.id}/${c.id}">${esc(c.titre)}<span class="go">›</span></a>`).join("")}</details>` : ""); }
  return `${bk}<div class="card">Élément introuvable.</div>`;
}
// ---------- Cours fusionné de Mme Desmet (repris de l'appli ortho) : diapos 2026-27, sous chaque groupe la page de la synthèse
// qui en parle, puis la diapo 2024-25 correspondante (desmet-final.js = window.DSMF, images dans desmet-img-*.js = window.DSMI)
const DSL = {};
const dsLoad = f => DSL[f] || (DSL[f] = new Promise((ok, ko) => { const s = document.createElement("script"); s.src = f; s.onload = () => { DSL[f].done = 1; ok(); }; s.onerror = () => { delete DSL[f]; ko(); }; document.head.appendChild(s); }));
const DSZ = { cerv: ["cervical"], lomb: ["lombaire", "sacro-iliaque"], radc: ["cervical"], radl: ["lombaire"] };
function dsmfFor(p) { // cours Desmet qui concernent une pathologie (par zone ; radiculalgies seulement si la pathologie en est une)
  const z = qZones(p), rad = /radicul|nevralg|sciati|cruralg|hernie/.test(norm(p.nom + " " + (p.synonymes || []).join(" ")));
  return Object.entries(DSZ).filter(([k, zs]) => zs.some(x => z.has(x)) && (k.startsWith("rad") ? rad : true)).map(([k]) => k);
}
const DSMT = { cerv: "Cervicalgie", lomb: "Lombalgie (et généralités)", radc: "Radiculalgies cervicales", radl: "Radiculalgies du membre inférieur" };
function viewFinal(id) {
  if (!window.DSMF) { dsLoad("desmet-final.js").then(render, () => { window.DSMF = []; render(); }); return `<section class="card">⏳ Chargement…</section>`; }
  if (!DSMF.length) return `${back("#/", "Accueil")}<div class="card">Le fichier desmet-final.js est introuvable à côté de l'appli.</div>`;
  if (!id) return `${back("#/", "Accueil")}<section class="card"><h2>📚 Cours fusionné de Mme Desmet</h2><p class="small">Pour chaque cours : les diapos 2026-27 (les plus récentes), avec, sous chaque groupe de diapos, la page de la synthèse qui en parle, puis la diapo 2024-25 qui lui correspond, pour comparer d'un coup d'œil sans chercher dans chaque support. Chaque page indique sa provenance.</p></section>${DSMF.map(c => `<a class="card mtile" href="#/final/${c.id}"><span>📚</span><b>${esc(c.titre)}</b><span class="small">${c.blocs.map(b => esc(b.lab.split(" · ")[0])).filter((x, i, L) => L.indexOf(x) === i).join(" + ")}</span></a>`).join("")}`;
  const c = DSMF.find(x => x.id === id); if (!c) return `<div class="card">Cours introuvable.</div>`;
  const packs = [...c.blocs.flatMap(b => [b.pack, b.twin]).filter(Boolean), "syn1", "syn2"].map(k => `desmet-img-${k}.js`);
  if (packs.some(f => !DSL[f] || !DSL[f].done)) { Promise.all(packs.map(dsLoad)).then(render, () => { DSL.err = 1; render(); }); if (!DSL.err) return `${back("#/final", "Cours fusionné")}<section class="card">⏳ Chargement des diapos (quelques Mo)…</section>`; }
  const I = window.DSMI || {}, oc = (d, p) => `oc-${d}-p${String(p).padStart(3, "0")}.webp`, pad = n => String(n).padStart(3, "0");
  const fig = (src, cap, cls) => `<figure class="mfig ${cls || ""}"><img loading="lazy" src="${src}" alt="${esc(cap)}"><figcaption>${cap}</figcaption></figure>`;
  const used = new Set(); let h = `${back("#/final", "Cours fusionné")}<section class="card"><h2>📚 ${esc(c.titre)}</h2><p class="small">🟣 = 2026-27 · 📝 = synthèse · 🟠 = 2024-25. Touche une diapo 2024-25 pour l'ouvrir dans son cours.</p></section>`;
  for (const b of c.blocs) {
    if (b.k === "n") { h += `<details class="card fold" open><summary>🟣 ${esc(b.lab)} (${b.n} diapos)</summary><div class="mdoc">`;
      for (let i = 1; i <= b.n; i++) { h += fig(I[`${b.pack}-p${pad(i)}`] || "", `🟣 ${esc(b.lab)} · diapo ${i}`);
        if (b.twin && I[`${b.twin}-p${pad(i)}`]) h += `<details class="sub"><summary>✏️ ${esc(b.twinLab)} · diapo ${i}</summary>${fig(I[`${b.twin}-p${pad(i)}`], esc(b.twinLab) + " · diapo " + i)}</details>`;
        const sp = b.syn && b.syn[i - 1]; if (sp && (i === b.n || b.syn[i] !== sp)) { let a0 = i; while (a0 > 1 && b.syn[a0 - 2] === sp) a0--; h += fig(I[`syn-p${pad(sp)}`] || "", `📝 Synthèse de kiné orthopédique Desmet · page ${sp} · correspond ${a0 === i ? "à la diapo " + i : `aux diapos ${a0} à ${i}`}`, "syn"); }
        const j = b.align && b.align[i - 1]; if (j) { used.add(b.alignDoc + ":" + j); h += `<a href="#/doc/${b.alignDoc}/${j}">${fig(oc(b.alignDoc, j), `🟠 même diapo en 2024-25 · page ${j}`, "old")}</a>`; } }
      h += `</div></details>`; }
    else if (b.k === "o") { const D = (window.ORTHOCOURS && ORTHOCOURS.docs || {})[b.doc] || {}, n = D.n || 0, rest = Array.from({ length: n }, (_, i) => i + 1).filter(p => !used.has(b.doc + ":" + p));
      h += `<details class="card fold" ${used.size ? "" : "open"}><summary>🟠 ${esc(b.lab)} (${used.size ? `${rest.length} diapos sans équivalent 2026-27` : n + " diapos"})</summary>${used.size ? `<p class="small">Les autres diapos 2024-25 sont déjà affichées sous leur équivalent 2026-27.</p>` : ""}${rest.map(p => `<a href="#/doc/${b.doc}/${p}">${fig(oc(b.doc, p), `🟠 ${esc(b.lab)} · page ${p}`, "old")}</a>`).join("")}</details>`; }
    else if (b.k === "si" && b.rest.length) h += `<details class="card fold"><summary>📝 ${esc(b.lab)} : ${b.rest.length} autres pages sur ce cours</summary><p class="small">Pages de la synthèse qui parlent de ce cours sans correspondre à une diapo précise (${b.used} autres pages sont déjà placées sous leurs diapos).</p>${b.rest.map(p => fig(I[`syn-p${pad(p)}`] || "", `📝 Synthèse · page ${p}`, "syn")).join("")}</details>`;
    else if (b.k === "s" && (b.pages || []).length) h += `<details class="card fold"><summary>📝 ${esc(b.lab)} : ${b.pages.length} pages qui en parlent</summary>${b.pages.map(([p, t]) => `<div class="mtxt"><p class="small"><b>📝 Synthèse · page ${p}</b></p><p>${esc(t)}</p></div>`).join("")}</details>`;
  }
  return h + PGNAV;
}
// ---------- Onglet « Priorité » : cours fusionné de Mme Desmet 2026-27 + QCM sur chaque élément des diapos 2026-27 ----------
// desmet-qcm.js (window.DQCM) : [{id, pack, dia:[n…], q, a, d:[…], expl, theme}] ; réponses gardées dans « prio-qcm-v1 »
const K_PQ = "prio-qcm-v1", PQR = load(K_PQ, {}) || {};
const DQP = [["cerv", "Cervicalgie", "cerv"], ["lomb", "Lombalgie et généralités", "lomb"], ["doul", "Douleurs", "lomb"], ["disc", "Douleurs discogéniques", "lomb"], ["radc", "Radiculalgies cervicales", "radc"], ["radl", "Radiculalgies du membre inférieur", "radl"]];
let PQ = null; // { title, items, i, ok, back }
const pqSt = L => { let vu = 0, ok = 0, ko = 0; L.forEach(q => { const r = PQR[q.id]; if (r) { vu++; if (r.r) ok++; else ko++; } }); return { n: L.length, vu, ok, ko }; };
const pqBar = s => `<div class="pqbar" title="${s.ok} justes, ${s.ko} fausses, ${s.n - s.vu} jamais vues"><i class="ok" style="width:${s.n ? 100 * s.ok / s.n : 0}%"></i><i class="ko" style="width:${s.n ? 100 * s.ko / s.n : 0}%"></i></div><p class="small">${s.vu} / ${s.n} vues · ✔ ${s.ok} justes · ✘ ${s.ko} à refaire · ${s.n - s.vu} jamais vues</p>`;
function viewPrioTab() {
  if (!window.DQCM) { dsLoad("desmet-qcm.js").then(render, () => { window.DQCM = []; render(); }); return `<section class="card">⏳ Chargement…</section>`; }
  const all = pqSt(DQCM), btn = (mode, pk, lab, n) => n ? `<button class="sm" data-act="pq" data-id="${mode}|${pk}">${lab} (${n})</button>` : "";
  const blk = ([pk, t, f]) => { const L = DQCM.filter(q => q.pack === pk), s = pqSt(L); if (!L.length) return "";
    return `<section class="card"><h3>📘 ${esc(t)}</h3>${pqBar(s)}<div class="actions">${btn("new", pk, "▶ Nouvelles", s.n - s.vu)}${btn("ko", pk, "🔁 Mes erreurs", s.ko)}${btn("all", pk, "🎲 Tout", s.n)}<a class="btn sm" href="#/final/${f}">📚 Cours fusionné</a></div></section>`; };
  const rank = window.ATLASV ? ATLASV.view(["prio"]).html.replace(/^[\s\S]*?<\/div>/, "") : "";
  return `<section class="card"><h2>🎯 Priorité : cours de Mme Desmet 2026-27</h2><p class="small">Des QCM avec des pièges sur chaque élément des diapos 2026-27, et seulement sur elles (rien sur la synthèse ni sur les diapos 2024-25). Après chaque réponse, la ou les diapos concernées s'affichent. Les questions fausses restent dans « Mes erreurs » jusqu'à ce que tu y répondes juste.</p>${pqBar(all)}<div class="actions">${btn("new", "", "▶ Nouvelles questions", all.n - all.vu)}${btn("ko", "", "🔁 Toutes mes erreurs", all.ko)}${btn("all", "", "🎲 Tout au hasard", all.n)}<a class="btn sm" href="#/final">📚 Cours fusionné Desmet</a></div></section>
    ${DQP.map(blk).join("")}
    <details class="card fold"><summary>🗺️ Toutes les pathologies par importance (étoiles, temps de révision) et tests les plus cités</summary>${rank}</details>`;
}
function pqStart(mode, pk) {
  let L = DQCM.filter(q => !pk || q.pack === pk);
  if (mode === "new") L = L.filter(q => !PQR[q.id]); else if (mode === "ko") L = L.filter(q => PQR[q.id] && !PQR[q.id].r);
  if (!L.length) return toast("Plus de questions ici 🎉");
  const t = (DQP.find(x => x[0] === pk) || [0, "Desmet 2026-27"])[1];
  PQ = { title: `${t} · ${{ new: "nouvelles", ko: "mes erreurs", all: "tout" }[mode]}`, items: shuffle(L.slice()).slice(0, 20).map(q => ({ q, opts: shuffle([[q.a, 1], ...q.d.map(x => [x, 0])]), ans: null })), i: 0, ok: 0, mode, pk };
  location.hash = "#/pq"; render();
}
function viewPQ() {
  if (!PQ) return `${back("#/prio", "Priorité")}<div class="card">Aucune série en cours.</div>`;
  if (PQ.i >= PQ.items.length) { const ko = PQ.items.filter(x => x.ans !== null && !x.opts[x.ans][1]).length;
    return `<section class="card"><h2>${esc(PQ.title)}</h2><p class="big">${PQ.ok} / ${PQ.items.length}</p><div class="actions">${ko ? `<button data-act="pqredo">🔁 Refaire les ${ko} fausses</button>` : ""}<button data-act="pq" data-id="${PQ.mode}|${PQ.pk}">▶ Série suivante</button><a class="btn" href="#/prio">Retour à Priorité</a></div></section>`; }
  const it = PQ.items[PQ.i], q = it.q, pad = n => String(n).padStart(3, "0");
  let fb = "";
  if (it.ans !== null) {
    const f = `desmet-img-${q.pack}.js`; if (!DSL[f] || !DSL[f].done) { dsLoad(f).then(render, () => {}); }
    const I = window.DSMI || {}, F = (DQP.find(x => x[0] === q.pack) || [])[2] || "";
    fb = `<div class="pqfb"><p class="${it.opts[it.ans][1] ? "okt" : "kot"}">${it.opts[it.ans][1] ? "✔ Juste" : "✘ Faux"}</p>${q.expl ? `<p>${esc(q.expl)}</p>` : ""}
      ${(q.dia || []).map(n => I[`${q.pack}-p${pad(n)}`] ? `<figure class="mfig"><img src="${I[`${q.pack}-p${pad(n)}`]}" alt="Diapo ${n}"><figcaption>🟣 ${esc((DQP.find(x => x[0] === q.pack) || [])[1] || "")} 2026-27 · diapo ${n}</figcaption></figure>` : `<p class="small">⏳ Diapo ${n} en chargement…</p>`).join("")}
      <div class="actions"><button class="primary" data-act="pqnext">Suivante ›</button>${F ? `<a class="btn sm" href="#/final/${F}">📚 Voir dans le cours fusionné</a>` : ""}</div></div>`;
  }
  return `<section class="card"><p class="small">${esc(PQ.title)} · question ${PQ.i + 1} / ${PQ.items.length} · ✔ ${PQ.ok}${q.theme ? " · " + esc(q.theme) : ""}</p><h3>${esc(q.q)}</h3><div class="qopts">${it.opts.map(([t, good], j) => `<button class="qopt${it.ans === null ? "" : good ? " ok" : j === it.ans ? " ko" : ""}" data-act="pqans" data-j="${j}"${it.ans === null ? "" : " disabled"}>${esc(t)}</button>`).join("")}</div>${fb}</section><p class="small"><a href="#/prio">‹ Quitter la série</a></p>`;
}
function pqAnswer(j) { const it = PQ.items[PQ.i]; if (it.ans !== null) return; it.ans = +j; const ok = !!it.opts[it.ans][1]; if (ok) PQ.ok++;
  const r = PQR[it.q.id] || { n: 0, k: 0 }; r.n++; if (!ok) r.k++; r.r = ok ? 1 : 0; r.t = Date.now(); PQR[it.q.id] = r; save(K_PQ, PQR);
  if (window.KJ) KJ.qcm("patho", "desmet/" + it.q.pack, "Desmet · " + ((DQP.find(x => x[0] === it.q.pack) || [])[1] || "QCM"), ok, "otr"); // journal commun (planning)
  render(); }
// barre fixe « page précédente / suivante » des cours affichés page par page (.mdoc > .mfig)
const PGNAV = `<div class="pgnav"><button data-act="pgnav" data-d="-1" aria-label="Page précédente">‹</button><span id="pgcur"></span><button data-act="pgnav" data-d="1" aria-label="Page suivante">›</button></div>`;
const pgFigs = () => [...document.querySelectorAll(".mdoc > .mfig")];
const pgCur = F => { const i = F.findIndex(f => f.getBoundingClientRect().bottom > 90); return i < 0 ? F.length - 1 : i; };
function pgGo(d) { const F = pgFigs(); if (!F.length) return; const i = pgCur(F); let j = d > 0 ? i + 1 : (F[i].getBoundingClientRect().top < -10 ? i : i - 1); j = Math.max(0, Math.min(F.length - 1, j)); F[j].scrollIntoView({ behavior: "smooth" }); }
let PGRAF = 0; addEventListener("scroll", () => { if (PGRAF) return; PGRAF = requestAnimationFrame(() => { PGRAF = 0; const c = document.getElementById("pgcur"); if (!c) return; const F = pgFigs(); if (F.length) c.textContent = (pgCur(F) + 1) + " / " + F.length; }); }, { passive: true });
// flèches du clavier et glisser du doigt : page précédente / suivante
function navStep(d) { const r = route(); if (r[0] === "vues") { const k = (+r[2] || 1) + d, n = vuesOf(r[1]).length; if (k >= 1 && k <= n) location.replace(`#/vues/${r[1]}/${k}`); } else if (document.querySelector(".pgnav")) pgGo(d); }
addEventListener("keydown", e => { if (e.target.closest && e.target.closest("input,textarea,select")) return; if (e.key === "ArrowRight") navStep(1); else if (e.key === "ArrowLeft") navStep(-1); });
let SWX = null; addEventListener("touchstart", e => { SWX = e.touches.length === 1 && route()[0] === "vues" ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
addEventListener("touchend", e => { if (!SWX) return; const t = e.changedTouches[0], dx = t.clientX - SWX[0], dy = t.clientY - SWX[1]; SWX = null; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) navStep(dx < 0 ? 1 : -1); }, { passive: true });
// un document de la bibliothèque MSP (rangé dans cours/pack-XX.bin, lu par cours-pack.js)
function viewMDoc(id, page) {
  const d = (L.docs || {})[id] || (PG.md || {})[id]; if (!d) return `<div class="card">Document introuvable.</div>`;
  const head = `${back("javascript:history.back()", "Retour")}<section class="card"><h2>${esc(d.t)}</h2><p class="small">📁 Bibliothèque MSP › ${esc(d.f.split("/").join(" › "))}</p></section>`;
  if (d.type === "pdf") { if (page) setTimeout(() => document.getElementById("pg" + page)?.scrollIntoView(), 120);
    return head + `<section class="card mdoc">${Array.from({ length: d.n }, (_, i) => `<figure class="mfig" id="pg${i + 1}"><img loading="lazy" src="cours/${id}/p${String(i + 1).padStart(3, "0")}.webp" alt="Page ${i + 1}"><figcaption>Page ${i + 1} / ${d.n}</figcaption></figure>`).join("")}</section>` + (d.n > 1 ? PGNAV : ""); }
  const H = (window.MSPDOCHTML || {})[id];
  if (H === undefined) { if (window.pkLoad) pkLoad("cours/" + id + "/doc").then(render).catch(() => { (window.MSPDOCHTML = window.MSPDOCHTML || {})[id] = "<p class='warn'>Document introuvable : le dossier cours/ (pack-XX.bin) n'est pas à côté de l'appli.</p>"; render(); }); return head + `<div class="card">Chargement du document…</div>`; }
  return head + `<section class="card mdoc mtxt">${linkify(H)}</section>`;
}
const srcTxtO = k => { const s = O.src[k]; return s ? `<li><b>${esc(s.t)}</b>${s.doc ? ` · <a href="#/doc/${s.doc}/${s.p || 1}">ouvrir le cours</a>` : ""}</li>` : ""; };
const srcList = (ks, app) => { ks = [...new Set([].concat(ks || []))]; const f = app === "ortho" ? srcTxtO : srcTxtM; const L2 = ks.map(f).filter(Boolean); return L2.length ? `<details class="msrc"><summary>📚 Sources (${L2.length})</summary><ul>${L2.join("")}</ul></details>` : ""; };
// les liens « diapo » des fiches ortho pointent vers #/ortho/doc/… : on les redirige
const fixOrtho = h => String(h || "").replace(/#\/ortho\/doc\//g, "#/doc/");

// ---------- Remarques (contradictions) ----------
const REM = [...(M.REMARQUES || []).map(r => ({ ...r, app: "msp" })), ...(O.remarques || []).map(r => ({ ...r, app: "ortho" }))];
function remarquesOf(fid) {
  const f = FBYID[fid]; if (!f) return [];
  let srcs = new Set();
  if (f.app === "msp") { const p = M.PATHOS[f.ref]; p.pro.forEach(c => (c.src || []).forEach(s => srcs.add(s))); p.qcm.forEach(q => q.src && srcs.add(q.src)); }
  else if (f.app === "ortho") { const p = O.pathos.find(x => x.id === f.ref); (p.src || []).forEach(s => srcs.add(s)); }
  const t = norm(f.court || f.titre).split(/\W+/).filter(w => w.length > 5).slice(0, 4);
  return REM.filter(r => (r.app === f.app || r.app === (f.app === "msp" ? "msp" : "ortho")) && (srcs.has(r.s) || t.some(w => norm(r.t + " " + r.txt).includes(w))));
}
const remHtml = L2 => L2.length ? `<details class="card fold"><summary>⚠️ Remarques : contradictions et erreurs repérées (${L2.length})</summary>${L2.map(r => `<div class="rem"><b>${esc(r.t)}</b> <span class="tag">${esc(r.g || "")}</span><p>${esc(r.txt)}</p></div>`).join("")}</details>` : "";

// ---------- QCM ----------
let QZ = null; // { title, items:[{id,q,a,d,expl,src}], i, ok, back }
function startQuiz(title, items, back) { if (!items.length) return toast("Pas de QCM ici pour l'instant."); QZ = { title, items: shuffle(items).slice(0, 20), i: 0, ok: 0, back }; location.hash = "#/qcm"; render(); }
function viewQuiz() {
  if (!QZ) return `<div class="card">Aucun QCM en cours. <a href="#/">Accueil</a></div>`;
  if (QZ.i >= QZ.items.length) return `<section class="card"><h2>${esc(QZ.title)}</h2><p class="big">${QZ.ok} / ${QZ.items.length}</p><div class="actions"><a class="btn" href="${QZ.back}">Retour</a><button data-act="qagain">Recommencer</button></div></section>`;
  const it = QZ.items[QZ.i]; if (!it.d) it.d = voisins(it.dp, 3).map(q => esc(q.nom)); if (!it._opts) it._opts = shuffle([...it.a.map(x => [x, 1]), ...it.d.map(x => [x, 0])]);
  return `<section class="card"><p class="small">${esc(QZ.title)} · question ${QZ.i + 1} / ${QZ.items.length}</p><h3>${it.q}</h3><div class="qopts">${it._opts.map(([t], j) => `<button class="qopt" data-act="qans" data-j="${j}">${t}</button>`).join("")}</div><div id="qfb"></div></section>`;
}
function answer(j) {
  const it = QZ.items[QZ.i]; if (it._done) return; it._done = 1; const ok = !!it._opts[j][1]; if (ok) QZ.ok++; qcmRes(it.id, ok, it.fid);
  document.querySelectorAll(".qopt").forEach((b, k) => { b.disabled = true; if (it._opts[k][1]) b.classList.add("ok"); else if (k === +j) b.classList.add("ko"); });
  $("#qfb").innerHTML = `<p class="${ok ? "okt" : "kot"}">${ok ? "✔ Juste" : "✘ Faux"}</p>${it.expl ? `<p>${it.expl}</p>` : ""}${it.srcTxt ? `<p class="small">📚 ${esc(it.srcTxt)}</p>` : ""}${it.from ? `<p class="small">Tiré de : ${it.from}</p>` : ""}<div class="actions"><button data-act="qnext">Suivante ›</button></div>`;
}
function qcmOfFiche(fid) {
  const f = FBYID[fid]; if (!f) return [];
  if (f.app === "msp") { const p = M.PATHOS[f.ref]; return p.qcm.map(q => ({ id: `msp:${q._p || p.id}:${q._q || q.id}`, q: esc(q.q), a: q.a.map(esc), d: q.d.map(esc), expl: q.expl ? esc(q.expl) : "", srcTxt: (M.SRC[q.src] || {}).t, from: fLink(fid), fid })); }
  if (f.app === "ortho") return O.qcm.filter(q => q.patho === f.ref || (q.chap && (O.pathos.find(p => p.id === f.ref) || {}).chap === q.chap)).map(q => ({ id: "ortho:" + q.id, q: esc(q.q), a: q.a.map(esc), d: q.d.map(esc), expl: esc(q.expl || ""), srcTxt: (O.src[q.src] || {}).t, from: fLink(fid), fid }));
  return [];
}
function qcmOfTest(k) {
  const T = TESTS[k], v = T.variantes.find(x => x.app === "msp"); const out = [];
  const pool = Object.values(M.TESTS);
  if (v) { const t = M.TESTS[v.ref]; const pick = fld => shuffle(pool.map(o => o[fld]).filter(x => x && x !== t[fld] && x !== "—")).slice(0, 3);
    if (t.deroul) out.push({ id: "t:" + k + ":deroul", q: `Comment réalise-t-on : <b>${esc(t.nom)}</b> ?`, a: [esc(t.deroul)], d: (t.faux && t.faux.length ? t.faux : pick("deroul")).map(esc), srcTxt: (M.SRC[[].concat(t.src)[0]] || {}).t });
    if (t.positif && t.positif !== "—") out.push({ id: "t:" + k + ":pos", q: `<b>${esc(t.nom)}</b> : quand est-il positif ?`, a: [esc(t.positif)], d: pick("positif").map(esc) });
    if (t.diag) out.push({ id: "t:" + k + ":diag", q: `Que recherche-t-on avec <b>${esc(t.nom)}</b> ?`, a: [esc(t.diag)], d: pick("diag").map(esc) });
    if (t.but) out.push({ id: "t:" + k + ":nom", q: `Quel test a pour but : « ${esc(t.but)} » ?`, a: [esc(t.nom)], d: pick("nom").map(esc) }); }
  // QCM existants qui parlent de ce test
  const rx = new RegExp("(" + (T.pats || []).map(accRx).join("|") + ")", "i");
  for (const p of Object.values(M.PATHOS)) if (L.fiches["msp:" + p.id]) p.qcm.forEach(q => { if ((T.pats || []).length && rx.test(norm(q.q + " " + q.a.join(" ")))) out.push({ id: `msp:${q._p || p.id}:${q._q || q.id}`, q: esc(q.q), a: q.a.map(esc), d: q.d.map(esc), expl: esc(q.expl || ""), from: fLink("msp:" + p.id) }); });
  for (const q of O.qcm) if ((T.pats || []).length && rx.test(norm(q.q + " " + q.a.join(" ")))) out.push({ id: "ortho:" + q.id, q: esc(q.q), a: q.a.map(esc), d: q.d.map(esc), expl: esc(q.expl || "") });
  return out;
}
function qcmOfStructure(k) {
  const S = STR[k]; const qs = (Q.questions || []).filter(q => q.s === S.nom);
  return qs.map(q => ({ id: "anat:" + q.id, q: esc(q.q), a: [esc(q.a)], d: (q.d || []).slice(0, 3).map(esc), srcTxt: (Q.sources[(q.src || [])[0]] || "") + (q.src ? " p. " + q.src[1] : "") }));
}


// ---------- Pathologies de l'atlas : enfant, QCM, pages de cours où elles sont citées ----------
const AP = A ? A.pathologies : [], APB = {}; AP.forEach(p => APB[p.id] = p);
const AFAM = { cervical: "cou", tete: "cou", thoracique: "dos", lombaire: "dos", sacro_iliaque: "hanche", bassin: "hanche", hanche: "hanche", cuisse: "muscle", genou: "genou", jambe: "muscle", cheville: "pied", pied: "pied", epaule: "epaule", bras: "epaule", coude: "epaule", poignet: "epaule", main: "epaule" };
const ALIAS = {}; // atlas:id -> fiche qui a déjà son enfant
if (ART && window.KIDS_NEW && AP.length) {
  const neu = [];
  for (const p of AP) {
    const key = "atlas:" + p.id, f0 = (p.fiches || []).find(f => kidOf(f) && FBYID[f] && norm(FBYID[f].titre).includes(norm(p.nom).slice(0, 12)));
    if (p.statut === "fiche" && f0) { ALIAS[key] = f0; continue; }
    if (!ART.PATHO_BY[key]) neu.push({ key, titre: p.nom, fam: p.fam || AFAM[((p.zones || [])[0] || {}).zone] || "os", old: !!p.old });
  }
  if (neu.length) KIDS_NEW(neu);
  for (const [k, f] of Object.entries(ALIAS)) if (!ART.PATHO_BY[k]) ART.PATHO_BY[k] = ART.PATHO_BY[f];
}
const PG = (window.PPAGES || { p: {}, docs: {} });
const maskName = (t, p) => { let x = t; [p.nom, ...(p.synonymes || [])].filter(n => n && n.length > 3).forEach(n => { x = x.replace(new RegExp(accRx(norm(n)), "gi"), "…"); }); return x; };
const AQF = [["definition", "Définition"], ["epidemiologie", "Épidémiologie"], ["causes_facteurs_risque", "Causes / facteurs de risque"], ["mecanisme", "Mécanisme"], ["symptomes", "Symptômes"], ["aggravants", "Ce qui aggrave"], ["soulageants", "Ce qui soulage"], ["drapeaux", "Drapeaux"], ["examens_complementaires", "Examens complémentaires"], ["complications", "Complications"], ["diagnostic_differentiel", "Diagnostic différentiel"], ["horaire_evolution", "Horaire / évolution"], ["bilan", "Bilan kiné"], ["objectifs", "Objectifs de prise en charge"], ["traitement_kine", "Traitement kiné"], ["exercices", "Exercices et dosage"], ["protocole_delais", "Protocole et délais"], ["criteres_progression", "Critères de progression / reprise"], ["precautions_ci", "Précautions / contre-indications"], ["education", "Éducation du patient"], ["traitement_medical", "Traitement médical"], ["pronostic", "Pronostic"]];
function voisins(p, n) {
  const z = new Set((p.zones || []).map(x => x.zone)), fam = p.parent_id;
  const sc = q => (q.parent_id === fam ? 3 : 0) + (q.zones || []).filter(x => z.has(x.zone)).length;
  return shuffle(AP.filter(q => q.id !== p.id && !norm(q.nom).includes(norm(p.nom)) && !norm(p.nom).includes(norm(q.nom)))).sort((a, b) => sc(b) - sc(a)).slice(0, n);
}
// ---- QCM d'une pathologie : des questions SUR la pathologie (symptômes, causes, traitement, tests…), jamais « quelle est la pathologie ? »
// bonne réponse = une info de tes cours pour cette pathologie ; mauvaises réponses = la même sorte d'info pour des pathologies
// d'une autre région du corps, d'une autre famille, non proches, et sans ressemblance avec ce qui est dit de la pathologie
const qTxt = l => (l && (l.t || l.texte)) || (typeof l === "string" ? l : "");
const QW = new Map(), qWords = s => { let w = QW.get(s); if (!w) { w = new Set(norm(s).split(/[^a-z0-9]+/).filter(x => x.length > 3)); QW.set(s, w); } return w; };
// infos trop liées à un cas, à des notes ou incomplètes : pas de QCM avec
const qJunk = t => /\b(Lise|Théo|Célia|notes? de|J\d+\b|texte partiel|diapo p\.|cas \d|patiente?\b|M\. [A-Z]|Mme|exemple)/i.test(t) || /^[a-zà-ü…(]/.test(t.trim()) && t.length < 40;
const qSim = (a, b) => { const x = qWords(a), y = qWords(b); if (!x.size || !y.size) return 0; let n = 0; x.forEach(w => { if (y.has(w)) n++; }); return n / Math.min(x.size, y.size); };
const qZones = p => new Set((p.zones || []).map(x => x.zone));
const qRef = l => { const r = (l && (l.r || l.ref)) || ""; const d = r.replace(/ p\d+$/, ""); return ((A && A.docsCours) || {})[d] || ""; };
const FQ = [["symptomes", "un symptôme ou signe"], ["causes_facteurs_risque", "une cause ou un facteur de risque"], ["aggravants", "un facteur qui aggrave"], ["soulageants", "un facteur qui soulage"], ["drapeaux", "un drapeau (signe d'alerte)"], ["examens_complementaires", "un examen complémentaire"], ["complications", "une complication possible"], ["epidemiologie", "une donnée d'épidémiologie (qui, quel âge, fréquence)"], ["mecanisme", "un élément du mécanisme"], ["horaire_evolution", "une caractéristique d'horaire ou d'évolution"], ["bilan", "un élément du bilan kiné"], ["objectifs", "un objectif de prise en charge"], ["traitement_kine", "un élément du traitement kiné"], ["exercices", "un exercice proposé"], ["criteres_progression", "un critère de progression ou de reprise"], ["precautions_ci", "une précaution ou contre-indication"], ["education", "un conseil d'éducation"], ["traitement_medical", "un traitement médical ou chirurgical"], ["pronostic", "un élément de pronostic"]];
const QPOOL = {}, QMEMO = {};
const qPool = k => QPOOL[k] || (QPOOL[k] = AP.flatMap(q => (q[k] || []).map(l => ({ p: q, t: qTxt(l) })).filter(x => x.t.length >= 20 && x.t.length <= 170 && !qJunk(x.t))));
// noms de pathologies (atlas + fiches) : sert à reconnaître les QCM dont la réponse est un nom de pathologie
let QNAMES = null; const qIsName = s => { if (!QNAMES) { QNAMES = new Set(); AP.forEach(p => [p.nom, ...(p.synonymes || [])].forEach(n => n && QNAMES.add(norm(n)))); FICHES.forEach(f => { QNAMES.add(norm(f.titre)); if (f.court) QNAMES.add(norm(f.court)); }); } return QNAMES.has(norm(String(s).replace(/<[^>]+>/g, "")).trim()); };
function qDistr(p, pool, good, ok) { // 3 mauvaises réponses tirées au hasard (essais limités : rapide même pour 600 pathologies)
  const z = qZones(p), sp = new Set(p.specialites || []), prox = new Set((p.proches || []).map(o => o.id)), d = [], seen = new Set([norm(good)]);
  for (let n = 0; n < 300 && d.length < 3 && pool.length; n++) { const x = pool[Math.floor(Math.random() * pool.length)], nx = norm(x.t);
    if (seen.has(nx) || (n < 150 && sp.size && !(x.p.specialites || []).some(s => sp.has(s))) || x.p.id === p.id || (p.parent_id && x.p.parent_id === p.parent_id) || prox.has(x.p.id) || [...qZones(x.p)].some(y => z.has(y)) || !ok(x) || d.some(y => qSim(y.t, x.t) >= 0.5)) continue;
    seen.add(nx); d.push(x); }
  return d.length === 3 ? d : null;
}
function qcmOfAtlas(id) {
  if (QMEMO[id]) return QMEMO[id];
  const p = APB[id]; if (!p) return []; const out = [], fid = "atlas:" + id;
  const dit = AQF.flatMap(([f]) => (p[f] || []).map(qTxt)).concat((p.tests || []).map(t => t.nom || ""));
  for (const [k, lab] of FQ) (p[k] || []).slice(0, 3).forEach((l, i) => {
    const t = qTxt(l); if (t.length < 20 || t.length > 170 || qJunk(t)) return;
    const d = qDistr(p, qPool(k), t, x => dit.every(a => qSim(a, x.t) < 0.4) && Math.abs(x.t.length - t.length) < Math.max(45, t.length * 0.8)); if (!d) return;
    out.push({ id: `atlasq:${id}:${k}:${i}`, q: `<b>${esc(p.nom)}</b> : lequel de ces éléments tes cours citent-ils comme ${esc(lab)} ?`, a: [esc(maskName(t, p))], d: d.map(x => esc(maskName(x.t, x.p))), expl: `Les autres propositions viennent d'autres pathologies : ${d.map(x => esc(x.p.nom)).join(", ")}.`, srcTxt: qRef(l), fid });
  });
  // tests cités pour la pathologie (mauvaises réponses : tests d'autres régions)
  const tests = (p.tests || []).filter(t => t.nom && t.nom.length < 90), tp = QPOOL._tests || (QPOOL._tests =AP.flatMap(q => (q.tests || []).filter(t => t.nom && t.nom.length < 90).map(t => ({ p: q, t: t.nom }))));
  tests.slice(0, 4).forEach((t, i) => { const d = qDistr(p, tp, t.nom, x => !tests.some(y => qSim(y.nom, x.t) >= 0.5)); if (d) out.push({ id: `atlasq:${id}:test:${i}`, q: `Quel test tes cours citent-ils pour <b>${esc(p.nom)}</b> ?`, a: [esc(t.nom)], d: d.map(x => esc(x.t)), expl: t.res ? esc(t.res) : "", srcTxt: qRef(t), fid }); });
  // pathologie proche / à distinguer (la réponse est une AUTRE pathologie)
  const pro = (p.proches || []).filter(o => o.id && APB[o.id]);
  pro.slice(0, 2).forEach((o, i) => { const d = qDistr(p, AP.map(q => ({ p: q, t: q.nom })), o.nom, x => !pro.some(y => y.id === x.p.id)); if (d) out.push({ id: `atlasq:${id}:proche:${i}`, q: `Quelle pathologie tes cours rapprochent-ils de <b>${esc(p.nom)}</b> (à connaître ou à distinguer) ?`, a: [esc(o.nom)], d: d.map(x => esc(x.t)), expl: o.lien ? "Lien : " + esc(o.lien) : "", fid }); });
  if (p.parent_id && A.familles) { const fam = A.familles.find(f => f.id === p.parent_id), others = shuffle(A.familles.filter(f => f.id !== p.parent_id)).slice(0, 3);
    if (fam) out.push({ id: `atlas:${id}:fam`, q: `Dans quelle famille ranges-tu <b>${esc(p.nom)}</b> ?`, a: [esc(fam.nom)], d: others.map(f => esc(f.nom)), fid }); }
  // QCM des fiches qui parlent de la pathologie, sauf ceux dont la réponse est un nom de pathologie (ils vont dans « Devine la pathologie »)
  (p.fiches || []).forEach(f => { if (FBYID[f] && !ALIAS["atlas:" + id]) qcmOfFiche(f).filter(q => norm(q.q + " " + q.a.join(" ")).includes(norm(p.nom)) && !q.a.some(qIsName)).forEach(q => out.push({ ...q, fid })); });
  return (QMEMO[id] = out);
}
// ---- « Devine la pathologie » : questions dont la réponse est un nom de pathologie, rangées par région du corps
function qcmDevine(zone) {
  const out = [];
  for (const p of AP) { if (zone && !qZones(p).has(zone)) continue;
    for (const [k, lab] of AQF) (p[k] || []).forEach((l, i) => {
      const t = qTxt(l); if (t.length < 45) return; const m = maskName(t, p); if (m === t && norm(t).includes(norm(p.nom))) return;
      out.push({ id: `atlas:${p.id}:${k}:${i}`, q: `<span class="small">${esc(lab)}</span><br>De quelle pathologie parle-t-on ?<br>« ${esc(m)} »`, a: [esc(p.nom)], d: null, dp: p, srcTxt: qRef(l), fid: "atlas:" + p.id }); }); }
  return out;
}
function qcmDevineFiches(zone) { // QCM des fiches MSP / ortho dont la réponse est un nom de pathologie
  return FICHES.filter(f => !zone || (f.atlas || []).some(id => APB[id] && qZones(APB[id]).has(zone))).flatMap(f => qcmOfFiche(f.id).filter(q => q.a.some(qIsName)));
}
function viewDevine() {
  const Z = {}; AP.forEach(p => qZones(p).forEach(z => { Z[z] = (Z[z] || 0) + 1; }));
  const AZ = (A && A.zones) || [], zl = z => (AZ.find(x => x.id === z) || {}).nom || ZONES[z] || z;
  const zs = [...AZ.map(x => x.id).filter(z => Z[z]), ...Object.keys(Z).filter(z => !AZ.some(x => x.id === z))]; // ordre du corps, de la tête aux pieds
  return `${back("#/", "Accueil")}<section class="card"><h2>🕵️ Devine la pathologie</h2><p class="small">Questions dont la réponse est le nom d'une pathologie : une description tirée de tes cours (le nom est masqué) et les QCM des fiches qui demandent « de quelle pathologie s'agit-il ? ». Les mauvaises réponses sont des pathologies de la même région, pour que ce ne soit pas trop facile.</p><div class="actions"><button data-act="qdev" data-id="">🎲 Toutes les régions (${qcmDevine("").length + qcmDevineFiches("").length})</button></div></section><section class="card"><h3>Par région du corps</h3><div class="actions">${zs.map(z => `<button class="sm" data-act="qdev" data-id="${esc(z)}">${esc(zl(z))} (${qcmDevine(z).length + qcmDevineFiches(z).length})</button>`).join("")}</div></section>`;
}
// toutes les pages / diapos de cours où la pathologie est citée : cours ortho (o), bibliothèque MSP (m), autres fichiers de cours (c)
function vuesOf(id) {
  const p = APB[id]; if (!p) return [];
  const L2 = PG.p[id] || [], seen = new Set(), out = [], pad = n => String(n).padStart(3, "0"), CI = window.CCIDX || {};
  const cdn = d => { const f = ((CI[d] || [])[1] || d).split("/"); return f[f.length - 1].replace(/\.[a-z]+$/i, ""); };
  const lab = d => /\.pp[st]x$/i.test((CI[d] || [])[1] || "") ? "diapo" : "page";
  const addO = (d, pg, x) => { if (!d || !pg || seen.has("o" + d + "/" + pg)) return; seen.add("o" + d + "/" + pg); const D = (window.ORTHOCOURS && ORTHOCOURS.docs || {})[d] || {};
    out.push({ img: `<img loading="lazy" src="oc-${d}-p${pad(pg)}.webp" alt="Diapo ${pg}">`, t: `📘 ${D.t || "Cours ortho"} · diapo ${pg}`, x: x || "", full: `#/doc/${d}/${pg}` }); };
  for (const k in p) if (Array.isArray(p[k])) p[k].forEach(l => { if (l && l.pg) addO(l.pg[0], l.pg[1], l.t || l.texte); });
  (p.mentions || []).forEach(m => addO(m.doc, m.p, m.x));
  L2.forEach(([d, pg, x]) => out.push({ img: `<img loading="lazy" src="cours/${d}/p${pad(pg)}.webp" alt="Page ${pg}">`, t: `📗 ${PG.docs[d] || "Cours MSP"} · page ${pg}`, x, full: `#/mdoc/${d}/${pg}` }));
  ((PG.c || {})[id] || []).forEach(([d, pg, x, im]) => out.push({ img: im ? `<img alt="Page ${pg}" data-pk="cc/${d}/p${pad(pg)}.webp">` : "", t: `📄 ${cdn(d)}${im || (CI[d] || [])[2] > 1 ? ` · ${lab(d)} ${pg}` : ""}`, x, full: `#/cdoc/${d}/${pg}/${encodeURIComponent(x.split(" ").slice(1, 9).join(" "))}` }));
  return out;
}
function pagesHtml(id) {
  const V = vuesOf(id); if (!V.length) return "";
  return `<details class="card fold"><summary>🖼️ Pages de tes cours où on en parle (${V.length})</summary><div class="actions"><a class="btn" href="#/vues/${id}/1">▶ Les parcourir une par une (‹ ›)</a></div><p class="small">Touche une page pour l'agrandir ; de là, « Ouvrir le cours complet » montre tout le cours avec les boutons page précédente / suivante.</p>${V.map((v, i) => `<figure class="mfig"><a href="#/vues/${id}/${i + 1}">${v.img || `<div class="mtxt small">${esc(v.x)}</div>`}</a><figcaption>${esc(v.t)}${v.x && v.img ? `<br><span class="small">« ${esc(v.x)} »</span>` : ""}</figcaption></figure>`).join("")}</details>`;
}
// une page à la fois, avec précédente / suivante (boutons, flèches du clavier, glisser du doigt)
function viewVues(id, k) {
  const p = APB[id], V = vuesOf(id), bk = back("#/atlas/p/" + id, p ? p.nom : "Atlas");
  if (!V.length) return `${bk}<div class="card">Aucune page de cours trouvée pour cette pathologie.</div>`;
  k = Math.min(Math.max(1, +k || 1), V.length); const v = V[k - 1];
  const nav = `<div class="actions vnav">${k > 1 ? `<a class="btn" href="#/vues/${id}/${k - 1}">‹ Précédente</a>` : `<span class="btn off">‹ Précédente</span>`}<b>${k} / ${V.length}</b>${k < V.length ? `<a class="btn" href="#/vues/${id}/${k + 1}">Suivante ›</a>` : `<span class="btn off">Suivante ›</span>`}</div>`;
  const nm = p ? [p.nom, ...(p.synonymes || [])].filter(n => n && n.length > 3) : [];
  let q = esc(v.x || ""); nm.forEach(n => { q = q.replace(new RegExp(accRx(norm(n)), "gi"), m => `<mark>${m}</mark>`); });
  return `${bk}<section class="card"><h2>🖼️ ${esc(p ? p.nom : "")} dans tes cours</h2>${nav}<p class="small"><b>${esc(v.t)}</b></p>${v.img ? `<div class="vimg">${v.img}</div>` : ""}${q ? `<p class="small">« ${q} »</p>` : ""}<div class="actions"><a class="btn" href="${v.full}">📖 Ouvrir le cours complet à cette page</a></div>${nav}</section>`;
}
function atlasExtras(id) {
  const p = APB[id]; if (!p) return { top: "", bottom: "" };
  const key = "atlas:" + id, nq = qcmOfAtlas(id).length, nv = vuesOf(id).length; vu(key);
  const top = kidScene(key) + `<section class="card"><div class="actions">${nq ? `<button data-act="qatlas" data-id="${esc(id)}">✅ QCM de cette pathologie (${nq})</button>` : ""}${nv ? `<a class="btn" href="#/vues/${esc(id)}/1">🖼️ Pages de cours où on en parle (${nv})</a>` : ""}${dsmfFor(p).map(k => `<a class="btn" href="#/final/${k}">📚 Cours fusionné Desmet : ${esc(DSMT[k])}</a>`).join("")}${(p.fiches || []).filter(f => FBYID[f]).slice(0, 3).map(f => `<a class="btn" href="${fHref(f)}">${ICO[FBYID[f].app] || "📄"} ${esc(FBYID[f].titre)}</a>`).join("")}</div></section>`;
  return { top, bottom: pagesHtml(id) };
}

// ---------- Tests cités dans l'atlas : chaque test devient cliquable ----------
// soit il mène à la fiche test existante (appli MSP / ortho), soit à une fiche test construite à partir de tes cours (#/t/x-…)
const tN = s => norm(s).replace(/[^a-z0-9]+/g, " ").trim();
const slugT = s => "x-" + tN(s).replace(/ /g, "-").slice(0, 70);
const TIDX = []; for (const [k, t] of Object.entries(TESTS)) [t.nom, ...(t.pats || [])].forEach(x => { const n = tN(x); if (n.length >= 3) TIDX.push([n, k]); });
TIDX.sort((a, b) => b[0].length - a[0].length);
const tFind = s => { const n = " " + tN(s) + " "; const h = TIDX.find(([x]) => n.includes(" " + x + " ")); return h ? h[1] : null; };
const tParts = s => String(s).replace(/\(.*?\)/g, " ").split(/\s*(?:[\/,;+]|\bet\b|→)\s*/).map(x => x.trim()).filter(x => x.length >= 2);
const XT = {};
function xtAdd(nom, ref) {
  const parts = tParts(nom), one = parts.length <= 1 ? tFind(nom) : null;
  if (one) return one;
  const k = slugT(nom), X = XT[k] = XT[k] || { id: k, nom, refs: [], comp: [] };
  if (!X.comp.length) X.comp = [...new Set(parts.map(tFind).filter(Boolean))];
  if (X.nom === X.nom.toUpperCase() && nom !== nom.toUpperCase()) X.nom = nom;
  if (ref) X.refs.push(ref);
  return k;
}
for (const p of AP) (p.tests || []).forEach(t => { if (!t.nom) return; if (t.tid && TESTS[t.tid]) return; t.tid = xtAdd(t.nom, { p: p.id, res: t.res || "", r: t.r || "", pg: t.pg }); });
if (A && A.clusters) for (const c of A.clusters) { c.testIds = c.testIds || []; (c.tests || []).forEach((t, i) => { if (!c.testIds[i] || !TESTS[c.testIds[i]]) c.testIds[i] = xtAdd(t, { c: c.id, res: c.nom }); }); }
const XTL = Object.values(XT).sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
const xtRef = r => { if (!r) return ""; const mc = /^(mdoc|cours):(\S+)(?:\s+p(\d+))?$/.exec(r);
  if (mc) { const nm = ((A && A.docsCours) || {})[mc[1] + ":" + mc[2]] || ((L.docs || {})[mc[2]] || {}).t || mc[2], pn = mc[3] || 1;
    return `<a href="#/${mc[1] === "mdoc" ? "mdoc" : "cdoc"}/${esc(mc[2])}/${pn}">📄 ${esc(String(nm).split("/").pop().replace(/\.[a-z]+$/i, ""))}${mc[3] ? " · p. " + pn : ""}</a>`; } const m = /^(msp|ortho|ortho-ch|msp-cas|ortho-cas):([^#§]+)(?:[#§](.*))?$/.exec(r); if (!m) return esc(r);
  const id = m[1] === "ortho-ch" ? "orthoch:" + m[2] : m[1] === "ortho-cas" ? "orthocas:" + m[2] : m[1] + ":" + m[2];
  if (m[1] === "msp-cas") { for (const p of AP) { const c = (p.casL || []).find(x => x[2] === m[2]); if (c) return `<a href="#/cas/${esc(c[1])}/${esc(m[2])}">cas clinique MSP</a>`; } }
  return FBYID[id] ? `<a href="${fHref(id)}">${ICO[FBYID[id].app] || ""} ${esc(FBYID[id].titre)}</a>${m[3] ? " › " + esc(m[3]) : ""}` : esc(r); };
function qcmOfXT(k) {
  const X = XT[k], out = [], pats = X.refs.filter((r, i, L) => r.p && APB[r.p] && L.findIndex(z => z.p === r.p) === i);
  pats.forEach((r, i) => { const p = APB[r.p], d = voisins(p, 6).filter(q => !pats.some(z => z.p === q.id)).slice(0, 3);
    if (d.length === 3) out.push({ id: `xt:${k}:p:${i}`, q: `Dans tes cours, le test <b>${esc(X.nom)}</b> est cité pour quelle pathologie ?`, a: [esc(p.nom)], d: d.map(q => esc(q.nom)), expl: r.res ? esc(r.res) : "", fid: "atlas:" + p.id }); });
  const others = shuffle(XTL.filter(o => o.id !== k && o.refs.some(r => r.res && r.p)));
  pats.filter(r => r.res && r.res.length > 15).forEach((r, i) => { const d = others.slice(i * 3, i * 3 + 3).map(o => esc(o.nom)); if (d.length === 3) out.push({ id: `xt:${k}:res:${i}`, q: `Quel test correspond à : « ${esc(maskName(r.res, { nom: X.nom, synonymes: [] }))} » ?`, a: [esc(X.nom)], d }); });
  X.comp.forEach(c => out.push(...qcmOfTest(c)));
  return out;
}
function viewXTest(k) {
  const X = XT[k]; vu("t:" + k);
  const pg = ((PG.x || {})[k] || []), od = [...new Set(X.refs.filter(r => r.pg).map(r => r.pg.join("/")))].map(s => s.split("/"));
  const nq = qcmOfXT(k).length, yt = "https://www.youtube.com/results?search_query=" + encodeURIComponent(X.nom.replace(/\(.*?\)/g, "") + " test kiné");
  let h = `${back("#/", "Accueil")}<section class="card"><h2>🧪 ${esc(X.nom)}</h2><p class="small">Fiche construite à partir de tes cours (ce test n'avait pas de fiche dans tes applis MSP / ortho). Chaque ligne garde sa source.</p>
    <div class="actions">${nq ? `<button data-act="qxt" data-id="${esc(k)}">✅ QCM sur ce test (${nq})</button>` : ""}<a class="btn" href="${yt}" target="_blank" rel="noopener">▶ Rechercher la vidéo</a></div></section>`;
  if (X.comp.length) h += `<section class="card"><h3>🔗 Fiches test de tes applis (avec dessins du cabinet, photos, vidéo)</h3>${X.comp.map(c => `<a class="mrow" href="#/t/${c}">🧪 ${esc(TESTS[c].nom)}<span class="go">›</span></a>`).join("")}</section>`;
  const byP = X.refs.filter(r => r.p && APB[r.p]);
  if (byP.length) h += `<section class="card"><h3>📝 Ce que disent tes cours (${byP.length})</h3><ul>${byP.map(r => `<li><a href="#/atlas/p/${esc(r.p)}"><b>${esc(APB[r.p].nom)}</b></a>${r.res ? " : " + esc(r.res) : ""}<div class="small">📚 ${xtRef(r.r)}${r.pg ? ` · <a href="#/doc/${esc(r.pg[0])}/${esc(r.pg[1])}">🖼️ diapo p. ${esc(r.pg[1])}</a>` : ""}</div></li>`).join("")}</ul></section>`;
  const cl = X.refs.filter(r => r.c); if (cl.length) h += `<section class="card"><h3>🧩 Clusters et algorithmes où il apparaît</h3>${cl.map(r => `<a class="mrow" href="#/atlas/clusters">${esc(r.res)}<span class="go">›</span></a>`).join("")}</section>`;
  if (pg.length || od.length) h += `<details class="card fold"><summary>🖼️ Pages de tes cours où il est cité (${pg.length + od.length})</summary><p class="small">Touche une page pour l'ouvrir dans le cours complet. Vérifie sur la page : la recherche se fait sur le nom du test.</p>
    ${od.map(([d, p]) => `<figure class="mfig"><a href="#/doc/${d}/${p}"><img loading="lazy" src="oc-${d}-p${String(p).padStart(3, "0")}.webp" alt="Diapo ${p}"></a><figcaption>📘 ${esc(((window.ORTHOCOURS || {}).docs || {})[d]?.t || "Cours ortho")} · diapo ${p}</figcaption></figure>`).join("")}
    ${pg.map(([d, p, x]) => `<figure class="mfig"><a href="#/mdoc/${d}/${p}"><img loading="lazy" src="cours/${d}/p${String(p).padStart(3, "0")}.webp" alt="Page ${p}"></a><figcaption>📗 ${esc(PG.docs[d] || "Cours MSP")} · page ${p}<br><span class="small">« ${esc(x)} »</span></figcaption></figure>`).join("")}</details>`;
  const ws = tParts(X.nom).map(tN).filter(w => w.length >= 4);
  const rem = ws.length ? REM.filter(r => ws.some(w => tN(r.t + " " + r.txt).includes(w))).slice(0, 10) : [];
  return h + remHtml(rem);
}

// ---------- Fichiers de cours hors bibliothèque MSP (synthèses, annales, notes…) : texte lisible dans l'appli ----------
const CCL = {}, CCTP = {}; let CCPKTRY = false;
const ccLoad = n => CCL[n] || (CCL[n] = new Promise((ok, ko) => { const sc = document.createElement("script"); sc.src = `cours-c-${String(n).padStart(2, "0")}.js`; sc.onload = ok; sc.onerror = () => { delete CCL[n]; ko(); }; document.head.appendChild(sc); }));
function viewCDoc(id, page, hl) {
  const I = (window.CCIDX || {})[id]; if (!I) return `${back("javascript:history.back()", "Retour")}<div class="card">Document introuvable (le fichier cours-c-index.js doit être à côté de index.html).</div>`;
  const path = I[1].split("/"), nom = path[path.length - 1].replace(/\.[a-z]+$/i, ""), ext = (I[1].split(".").pop() || "").toLowerCase();
  const lab = /^pp[st]x$/.test(ext) ? "Diapo" : "Page";
  const D = (window.CCT || {})[id];
  if (!D) { ccLoad(I[0]).then(render, () => { (window.CCT = window.CCT || {})[id] = { f: I[1], p: ["⚠ Le fichier cours-c-" + String(I[0]).padStart(2, "0") + ".js est introuvable à côté de l'appli."] }; render(); }); return `${back("javascript:history.back()", "Retour")}<div class="card">Chargement du document…</div>`; }
  // pages en images (cc-pack-index.js + cc-pack-NN.bin, lus par cours-pack.js)
  if (window.ccHas && !window.CCPK && !CCPKTRY) { CCPKTRY = true; ccHas(id).finally(render); return `${back("javascript:history.back()", "Retour")}<div class="card">Chargement du document…</div>`; }
  const PK = window.CCPK && CCPK.d[id];
  let rx = null; if (hl) { const w = String(hl).split(/\s+/).filter(Boolean).map(x => esc(x).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")); if (w.length) rx = new RegExp(w.join("(?:\\s|<br>)+")); }
  if (PK) {
    const n = PK[0].length;
    let T = D.p;
    if (PK[1]) { T = CCTP[id]; if (!T) { ccText(id).then(t => { CCTP[id] = t; render(); }, () => { CCTP[id] = D.p; render(); }); return `${back("javascript:history.back()", "Retour")}<div class="card">Chargement du document…</div>`; } }
    const head = `${back("javascript:history.back()", "Retour")}<section class="card"><h2>📄 ${esc(nom)}</h2><p class="small">📁 ${esc(path.slice(0, -1).join(" › "))} · ${esc(ext.toUpperCase())} · ${n} ${lab.toLowerCase()}${n > 1 ? "s" : ""}</p><p class="small">Sous chaque ${lab.toLowerCase()}, « Texte » ouvre son texte (recherche, passage cité surligné).</p></section>`;
    const H = T.map(t => esc(t || "").replace(/\n/g, "<br>"));
    let hp = 0;
    if (rx) { const order = [...(page && page <= n ? [page - 1] : []), ...H.keys()]; for (const k of order) { const m = k < n ? rx.exec(H[k]) : null; if (m) { hp = k + 1; H[k] = H[k].slice(0, m.index) + `<mark id="cphl">` + m[0] + "</mark>" + H[k].slice(m.index + m[0].length); break; } } }
    const tgt = hp || (page && page <= n ? +page : 0);
    // les images au-dessus se chargent et changent la hauteur : on recale la page visée quelques fois
    if (tgt > 1 || hp) { let moved = false; const stop = () => { moved = true; }; ["touchstart", "wheel", "click", "keydown"].forEach(ev => addEventListener(ev, stop, { once: true }));
      [150, 700, 1500, 3000].forEach(t => setTimeout(() => { if (!moved) document.getElementById("cp" + tgt)?.scrollIntoView(); }, t)); }
    const body = Array.from({ length: n }, (_, i) => `<figure class="mfig" id="cp${i + 1}"><img alt="${lab} ${i + 1}" data-pk="cc/${id}/p${String(i + 1).padStart(3, "0")}.webp"><figcaption>${lab} ${i + 1} / ${n}${tgt === i + 1 ? " 👈" : ""}</figcaption>${H[i] && H[i].replace(/<br>|\s/g, "") ? `<details class="cptxt"${hp === i + 1 ? " open" : ""}><summary>Texte</summary><div class="mtxt">${H[i]}</div></details>` : ""}</figure>`).join("")
      + (H.length > n ? `<details class="card cptxt"><summary>Texte restant</summary><div class="mtxt">${H.slice(n).join("<br><br>")}</div></details>` : "");
    return head + (hl ? `<p class="small card">${hp ? `Le passage cité est surligné sous la ${lab.toLowerCase()} ${hp}.` : "Passage non retrouvé tel quel : cherche-le dans les textes des pages."}</p>` : "") + `<section class="card mdoc">${body}</section>` + (n > 1 ? PGNAV : "");
  }
  const head = `${back("javascript:history.back()", "Retour")}<section class="card"><h2>📄 ${esc(nom)}</h2><p class="small">📁 ${esc(path.slice(0, -1).join(" › "))} · ${esc(ext.toUpperCase())}${I[2] > 1 ? ` · ${I[2]} ${ext === "pdf" ? "pages" : "diapos"}` : ""}</p></section>`;
  if (page && page > 1) setTimeout(() => document.getElementById("cp" + page)?.scrollIntoView(), 150);
  let done = false;
  const body = D.p.map((t, i) => { let h = esc(t).replace(/\n/g, "<br>"); if (rx && !done && (!page || i + 1 === +page)) { const m = rx.exec(h); if (m) { done = true; h = h.slice(0, m.index) + `<mark id="cphl">` + m[0] + "</mark>" + h.slice(m.index + m[0].length); } }
    return `<section class="card mtxt" id="cp${i + 1}">${D.p.length > 1 ? `<h4>${lab} ${i + 1}${+page === i + 1 ? " 👈" : ""}</h4>` : ""}<div>${h}</div></section>`; }).join("");
  if (done) setTimeout(() => document.getElementById("cphl")?.scrollIntoView({ block: "center" }), 200);
  return head + (hl ? `<p class="small card">${done ? "Le passage cité est surligné ci-dessous." : "Passage non retrouvé tel quel : cherche-le dans la page."}</p>` : "") + body;
}

// ---------- Liste unique des pathologies : fiches MSP / ortho + toutes les pathologies de l'atlas ----------
const SPG = { orthopedie: "otr", rhumatologie: "otr", traumatologie: "otr", sport: "sport", geriatrie: "geria", pediatrie: "pedia" };
const ATF = AP.filter(p => !ALIAS["atlas:" + p.id]).map(p => {
  const id = "atlas:" + p.id, z = (p.zonesApp || []).filter(x => ZONES[x]);
  (p.tests || []).forEach(t => t.tid && TESTS[t.tid] && bf(id).tests.add(t.tid));
  return { id, app: "atlas", titre: p.nom, zones: z.length ? z : ["general"], groupes: [...new Set((p.specialites || []).map(x => SPG[x]).filter(Boolean))], taille: p.taille || 0, nCas: p.nCas || (p.casL || []).length || 0, mention: p.statut === "mentionnee", nouveau: !!p.nouveau, nQcm: AQF.reduce((n, [k]) => n + (p[k] || []).filter(l => (l.t || l.texte || (typeof l === "string" ? l : "")).length >= 25).length, 0) + Math.min(4, (p.tests || []).length) + (p.parent_id ? 1 : 0) };
});
const ALLP = [...FICHES, ...ATF];

// ---------- Révisions des enfants : méthode des J ----------
// Une révision = le bouton « Je l'ai revue aujourd'hui » (une par jour au plus). Prochaine révision : J+1, J+3, J+7, J+14, J+30, J+45, J+60.
const K_REV = "appli-patho-revisions"; const REV = load(K_REV, {});
const JINT = [0, 1, 3, 7, 14, 30, 45, 60], OBJ = 8, DAY = 864e5;
const revKey = fid => (typeof ALIAS !== "undefined" && ALIAS[fid]) || fid;
const revL = fid => REV[revKey(fid)] || [];
const dFr = t => new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
const dayStart = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const revNext = fid => { const L2 = revL(fid); return L2.length ? dayStart(L2[L2.length - 1]) + JINT[Math.min(L2.length, JINT.length - 1)] * DAY : 0; };
function revDo(fid) { const k = revKey(fid), L2 = REV[k] = REV[k] || []; if (L2.length && dayStart(L2[L2.length - 1]) === dayStart(Date.now())) L2.pop(); else L2.push(Date.now()); save(K_REV, REV); }
const revBox = fid => { const L2 = revL(fid), n = L2.length, today = n && dayStart(L2[n - 1]) === dayStart(Date.now()), nx = revNext(fid);
  return `<div class="revbox"><button class="${today ? "on" : "primary"}" data-act="rev" data-id="${esc(fid)}">${today ? "✅ Revue aujourd'hui (toucher pour annuler)" : "📅 Je l'ai revue aujourd'hui"}</button>
    <span class="small">Revue <b>${n}</b> fois sur ${OBJ}${n ? ` · dernière : ${dFr(L2[n - 1])}` : ""}${n && n < OBJ ? ` · prochaine (méthode des J) : ${nx <= Date.now() ? "<b>à revoir</b>" : dFr(nx)}` : n >= OBJ ? " · objectif atteint 🎉" : ""}</span></div>`; };
// origine : cours d'ortho 4e (Desmet, Papal), MSP, ou les deux
let O4C = null;
const o4docs = () => O4C || (O4C = new Set(Object.entries(window.CCIDX || {}).filter(([, v]) => /ORTHO 4e/i.test(v[1])).map(([k]) => k)));
function origine(f) {
  if (f.app === "ortho") return { o4: 1, msp: 0 };
  if (f.app === "msp") return { o4: 0, msp: 1 };
  const p = APB[f.id.slice(6)]; if (!p) return { o4: 0, msp: 0 };
  if (p._or) return p._or;
  const s = JSON.stringify(p); let o4 = /"(ortho|ortho-ch|ortho-cas|ortho-q|ortho-a|ortho-t):|"pg":\[|"doc":"/.test(s) || (p.fiches || []).some(x => /^ortho/.test(x));
  if (!o4) { const D = o4docs(); o4 = (s.match(/cours:c\d+/g) || []).some(c => D.has(c.slice(6))); }
  return (p._or = { o4: o4 ? 1 : 0, msp: /"(msp|msp-cas|mdoc):/.test(s) || (p.fiches || []).some(x => /^msp/.test(x)) ? 1 : 0 });
}
function viewKids() {
  const all = [...FICHES.filter(f => kidOf(f.id)), ...ATF.filter(f => kidOf(f.id))];
  const cours = SET.kcours ?? "o4", exam = new Date((SET.exam || "2027-05-15") + "T12:00:00").getTime();
  const L2 = all.filter(f => cours === "" || (cours === "o4" ? origine(f).o4 : cours === "msp" ? origine(f).msp : !origine(f).o4 && !origine(f).msp));
  const now = Date.now(), days = Math.max(1, Math.ceil((exam - now) / DAY));
  const it = L2.map(f => ({ f, n: revL(f.id).length, nx: revNext(f.id), st: kidStage(f.id) }));
  const done = it.reduce((s, x) => s + Math.min(OBJ, x.n), 0), need = it.length * OBJ - done, perDay = Math.ceil(need / days);
  const due = it.filter(x => x.n > 0 && x.n < OBJ && x.nx <= now).sort((a, b) => a.nx - b.nx);
  const neu = it.filter(x => x.n === 0).sort((a, b) => a.f.titre.localeCompare(b.f.titre, "fr"));
  const todayN = it.filter(x => x.n && dayStart(revL(x.f.id).slice(-1)[0]) === dayStart(now)).length;
  const row = x => { const k = kidOf(x.f.id), last = revL(x.f.id).slice(-1)[0];
    return `<a class="krow" href="${fHref(x.f.id)}">${kidScene(x.f.id, true)}<span><b>${esc(k.name)}</b> · ${esc((ART.HSTAGES || [])[x.st] || "")}<br>${ICO[x.f.app] || ""} ${esc(x.f.titre)}<br><span class="small">revue ${x.n}/${OBJ}${last ? " · dernière : " + dFr(last) : " · jamais revue"}${x.n && x.n < OBJ ? " · prochaine : " + (x.nx <= now ? "<b>aujourd'hui</b>" : dFr(x.nx)) : ""}</span></span></a>`; };
  const sel = (id, opts, cur) => `<select data-set="${id}">${opts.map(([v, t]) => `<option value="${v}"${v === cur ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
  const groups = []; for (let n = 0; n <= OBJ; n++) { const g = it.filter(x => n < OBJ ? x.n === n : x.n >= OBJ).sort((a, b) => (revL(a.f.id).slice(-1)[0] || 0) - (revL(b.f.id).slice(-1)[0] || 0) || a.f.titre.localeCompare(b.f.titre, "fr"));
    groups.push(`<details class="card fold"><summary>${n === 0 ? "🆕 Jamais revus" : n < OBJ ? `🔁 Revus ${n} fois` : `🏆 Revus ${OBJ} fois ou plus`} (${g.length})</summary><p class="small">Du plus anciennement revu au plus récent.</p><div class="kgal2">${g.map(row).join("")}</div></details>`); }
  return `${back("#/", "Accueil")}<section class="card"><h2>👶 Les enfants des pathologies</h2>
    <p class="small">Méthode des J : touche « 📅 Je l'ai revue aujourd'hui » sur la page d'une pathologie quand tu l'as revue. Prochaine révision à J+1, J+3, J+7, J+14, J+30, J+45 puis J+60. Objectif : ${OBJ} révisions de chaque avant l'examen. L'enfant grandit toujours avec les bonnes réponses aux QCM.</p>
    <div class="filters">Cours : ${sel("kcours", [["o4", "Ortho 4e (Desmet, Papal)"], ["msp", "MSP"], ["autre", "Autres cours seulement"], ["", "Tous"]], cours)} Examen le <input type="date" data-set="exam" value="${esc(SET.exam || "2027-05-15")}"></div>
    <p><b>${it.length}</b> enfants · <b>${done}</b> révisions faites sur ${it.length * OBJ} (${it.length ? Math.round(100 * done / (it.length * OBJ)) : 0} %) · encore <b>${days}</b> jours · il faut environ <b>${perDay}</b> révisions par jour · aujourd'hui : <b>${todayN}</b></p>
    <div class="kbar"><span style="width:${it.length ? Math.round(100 * done / (it.length * OBJ)) : 0}%"></span></div></section>
  <section class="card"><h3>📅 À revoir aujourd'hui (${due.length})</h3>${due.length ? `<div class="kgal2">${due.map(row).join("")}</div>` : `<p class="small">Rien en retard ✨</p>`}
    ${neu.length ? `<h3>🆕 À découvrir (${Math.max(0, Math.min(neu.length, perDay - due.length - todayN))} proposés aujourd'hui sur ${neu.length})</h3><div class="kgal2">${neu.slice(0, Math.max(0, perDay - due.length - todayN)).map(row).join("")}</div>` : ""}</section>
  ${groups.join("")}`;
}

// structures citées dans les pathologies de l'atlas (calculé une fois, à la demande)
let STRA = null;
function strAtlas() {
  if (STRA) return STRA; if (PG.s) return (STRA = PG.s); STRA = {};
  const TX = AP.map(p => [p.id, " " + tN(JSON.stringify(p)) + " "]);
  for (const [k, S] of Object.entries(STR)) { const n = tN(S.nom); if (n.length < 5) continue; const L2 = TX.filter(([, t]) => t.includes(" " + n + " ")).map(([id]) => id); if (L2.length) STRA[k] = L2; }
  return STRA;
}
const caseCours = () => AP.flatMap(p => (p.casCours || []).map(c => ({ p, c })));

// ---------- Vues ----------
const back = (h, l) => `<a class="mback" href="${h}">‹ ${esc(l)}</a>`;
const chips = (L2, cls = "") => L2.map(x => `<span class="tag ${cls}">${esc(x)}</span>`).join(" ");
function sortFiches(L2) {
  const k = SET.tri, by = {
    alpha: (a, b) => a.titre.localeCompare(b.titre, "fr"), taille: (a, b) => b.taille - a.taille, vues: (a, b) => ((VUES[b.id] || {}).n || 0) - ((VUES[a.id] || {}).n || 0),
    cas: (a, b) => (b.nCas || 0) - (a.nCas || 0), qcm: (a, b) => (b.nQcm || 0) - (a.nQcm || 0), tests: (a, b) => (bf(b.id).tests.size) - (bf(a.id).tests.size), enfant: (a, b) => kidOk(b.id) - kidOk(a.id) };
  return L2.slice().sort(by[k] || by.alpha);
}
function rowF(f) {
  const v = (VUES[f.id] || {}).n || 0, B = bf(f.id), kd = kidOf(f.id);
  return `<a class="mrow" href="${fHref(f.id)}">${ICO[f.app] || ""} ${esc(f.titre)} <span class="small">· ${f.zones.map(z => ZONES[z] || z).join(", ")} · ${B.tests.size} tests${f.nCas ? " · " + f.nCas + " cas" : ""}${v ? " · vu " + v + "×" : ""}${kd ? " · " + kd.patho.ico + " " + esc(kd.name) : ""}${f.mention ? " · seulement mentionnée" : ""}</span><span class="go">›</span></a>`;
}
function viewHome() {
  const fl = ALLP.filter(f => (!SET.groupe || f.groupes.includes(SET.groupe)) && (!SET.zone || f.zones.includes(SET.zone)) && (!SET.nz || (SET.nz === "3" ? f.zones.length >= 3 : f.zones.length === +SET.nz)));
  const sel = (id, opts, cur) => `<select data-set="${id}">${opts.map(([v, t]) => `<option value="${v}"${v === cur ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
  const grouped = (key, label) => { const G = {}; sortFiches(fl).forEach(f => (f[key] || []).forEach(g => (G[g] = G[g] || []).push(f))); return Object.entries(G).sort().map(([g, L2]) => `<details class="sub"><summary>${esc(label(g))} <span class="small">(${L2.length})</span></summary>${L2.map(rowF).join("")}</details>`).join(""); };
  const tl = Object.values(TESTS).filter(t => !t.id.startsWith("tech-"));
  const nRev = Object.values(VUES).reduce((s, v) => s + v.n, 0);
  return `<section class="card"><h2>🩺 Pathologies : tout relié</h2><p class="small">${ALLP.length} pathologies (${FICHES.length} fiches MSP + ortho et ${ATF.length} de l'atlas tirées de tes cours), ${tl.length + XTL.length} tests, ${Object.values(STR).filter(s => s.fiches.length).length} structures reliées, ${Object.keys(TERR).length} terrains, ${REM.length + ((A && A.remarques) || []).length} remarques. Neurologie et respiratoire exclues. Tu as ouvert des fiches ${nRev} fois.</p>
    <input id="q" class="search" placeholder="🔎 Chercher une pathologie, un test, une structure, un symptôme…" value=""></section><div id="qres"></div>
  ${A && window.ATLASV ? ATLASV.homeBlock() : ""}
  <section class="card"><div class="actions"><a class="btn" href="#/prio">🎯 Priorité</a><a class="btn" href="#/final">📚 Cours fusionné Desmet</a><a class="btn" href="#/devine">🕵️ Devine la pathologie</a></div></section>
  <details class="card fold"><summary>🗂️ Pathologies (${fl.length})</summary>
    <div class="filters">Trier : ${sel("tri", [["alpha", "A → Z"], ["taille", "Quantité d'informations"], ["vues", "Les plus revues"], ["cas", "Nombre de cas cliniques"], ["qcm", "Nombre de QCM"], ["tests", "Nombre de tests"], ["enfant", "Enfants les plus grands"]], SET.tri)}
    Groupe : ${sel("groupe", [["", "Tous"], ...Object.entries(GROUPES)], SET.groupe)} Zone : ${sel("zone", [["", "Toutes"], ...Object.entries(ZONES)], SET.zone)} Nombre de zones : ${sel("nz", [["", "Peu importe"], ["1", "1 seule zone"], ["2", "Exactement 2"], ["3", "3 ou plus"]], SET.nz)}</div>
    <details class="sub"><summary>Liste (${fl.length})</summary>${sortFiches(fl).map(rowF).join("")}</details>
    <details class="sub"><summary>Par groupe</summary>${grouped("groupes", g => GROUPES[g] || g)}</details>
    <details class="sub"><summary>Par zone du corps</summary>${grouped("zones", z => ZONES[z] || z)}</details>
  </details>
  <details class="card fold"><summary>🧪 Tests et bilans (${tl.length + XTL.length})</summary>${testGroups(tl)}${XTL.length ? `<details class="sub"><summary>Autres tests cités dans tes cours <span class="small">(${XTL.length})</span></summary>${XTL.map(t => `<a class="mrow" href="#/t/${t.id}">${esc(t.nom)} <span class="small">· ${t.refs.filter(r => r.p).length} pathologie(s)</span><span class="go">›</span></a>`).join("")}</details>` : ""}</details>
  <details class="card fold"><summary>🛠️ Techniques de traitement (${Object.values(TESTS).length - tl.length})</summary>${Object.values(TESTS).filter(t => t.id.startsWith("tech-")).sort((a, b) => a.nom.localeCompare(b.nom, "fr")).map(t => `<a class="mrow" href="#/t/${t.id}">${esc(t.nom)}<span class="go">›</span></a>`).join("")}</details>
  <details class="card fold"><summary>🦴 Structures anatomiques reliées (${Object.entries(STR).filter(([k, s]) => s.fiches.length || s.tests.length || strAtlas()[k]).length})</summary>${strGroups()}</details>
  <details class="card fold"><summary>🌱 Terrains, facteurs et symptômes (${Object.keys(TERR).length + ((A && A.facteurs) || []).length + ((A && A.symptomes) || []).length})</summary>${Object.values(TERR).sort((a, b) => a.nom.localeCompare(b.nom, "fr")).map(t => `<a class="mrow" href="#/terrain/${t.id}">${esc(t.nom)} <span class="small">· ${t.fiches.length} fiches</span><span class="go">›</span></a>`).join("")}${A && A.facteurs ? `<details class="sub"><summary>🪑 Facteurs de l'atlas : positions, mouvements, moments (${A.facteurs.length})</summary>${A.facteurs.slice().sort((a, b) => a.libelle.localeCompare(b.libelle, "fr")).map(f => `<a class="mrow" href="#/atlas/fac/${encodeURIComponent(f.id)}">${esc(f.libelle)} <span class="small">· ${f.n || 0} pathologies</span><span class="go">›</span></a>`).join("")}</details>` : ""}${A && A.symptomes ? `<details class="sub"><summary>🔎 Symptômes de l'atlas (${A.symptomes.length})</summary>${A.symptomes.slice().sort((a, b) => a.libelle.localeCompare(b.libelle, "fr")).map(f => `<a class="mrow" href="#/atlas/sym/${encodeURIComponent(f.id)}">${esc(f.libelle)} <span class="small">· ${f.n || 0} pathologies</span><span class="go">›</span></a>`).join("")}</details>` : ""}</details>
  <details class="card fold"><summary>🧑‍⚕️ Cas cliniques</summary>${casList()}</details>
  <details class="card fold"><summary>👶 Les enfants des pathologies</summary><a class="mrow" href="#/enfants">📅 Révisions du jour (méthode des J) et tous les enfants<span class="go">›</span></a></details>
  <details class="card fold"><summary>⚠️ Remarques et contradictions (${REM.length + ((A && A.remarques) || []).length})</summary>${A ? `<a class="mrow" href="#/atlas/rem">⚠️ Erreurs et contradictions de l'atlas<span class="go">›</span></a><a class="mrow" href="#/atlas/rem/tout">Toutes les remarques de l'atlas (${A.remarques.length})<span class="go">›</span></a>` : ""}<a class="mrow" href="#/remarques">Remarques des applis MSP et ortho (${REM.length})<span class="go">›</span></a></details>
  <details class="card fold"><summary>✅ QCM</summary><div class="actions"><button data-act="qmix">20 QCM au hasard (toutes fiches)</button><button data-act="qfail">Mes erreurs</button><a class="btn" href="#/devine">🕵️ Devine la pathologie</a></div></details>`;
}
function testGroups(tl) {
  const G = {}; tl.forEach(t => { const c = (t.variantes[0] || {}).cat || "Autres"; (G[c] = G[c] || []).push(t); });
  return Object.entries(G).sort().map(([c, L2]) => `<details class="sub"><summary>${esc(c)} <span class="small">(${L2.length})</span></summary>${L2.sort((a, b) => a.nom.localeCompare(b.nom, "fr")).map(t => `<a class="mrow" href="#/t/${t.id}">${(t.variantes.some(v => v.app === "msp" && window.KINE_MSP && KINE_MSP(v.ref))) ? "🎨 " : ""}${esc(t.nom)} <span class="small">· ${t.fiches.length} fiches</span><span class="go">›</span></a>`).join("")}</details>`).join("");
}
const CATN = { os: "Os", muscle: "Muscles", ligament: "Ligaments", nerf: "Nerfs", artic: "Articulations", palpa: "Palpation", autre: "Autres" };
function strGroups() {
  const G = {}, SA = strAtlas(); Object.values(STR).filter(s => s.fiches.length || s.tests.length || SA[s.id]).forEach(s => (G[s.cat] = G[s.cat] || []).push(s));
  return Object.entries(G).map(([c, L2]) => `<details class="sub"><summary>${esc(CATN[c] || c)} <span class="small">(${L2.length})</span></summary>${L2.sort((a, b) => a.nom.localeCompare(b.nom, "fr")).map(s => `<a class="mrow" href="#/s/${s.id}">${esc(s.nom)} <span class="small">· ${s.fiches.length} fiches · ${(SA[s.id] || []).length} pathologies de l'atlas · ${s.tests.length} tests</span><span class="go">›</span></a>`).join("")}</details>`).join("");
}
function casList() {
  const out = [];
  for (const f of FICHES) if (f.app === "msp") M.PATHOS[f.ref].cas.forEach(c => out.push(`<a class="mrow" href="#/cas/${f.ref}/${c.id}">${c.origine === "invente" ? "🧪 " : ""}${esc(c.titre)} <span class="small">· ${esc(f.titre)}</span><span class="go">›</span></a>`));
  O.cas.forEach(c => out.push(`<a class="mrow" href="#/f/${encodeURIComponent("orthocas:" + c.id)}">${esc(c.titre)} <span class="small">· ortho ${esc(c.zone)}</span><span class="go">›</span></a>`));
  const cc = caseCours().map(({ p, c }) => `<a class="mrow" href="#/atlas/p/${encodeURIComponent(p.id)}">${esc(c.t.length > 140 ? c.t.slice(0, 140) + "…" : c.t)} <span class="small">· ${esc(p.nom)}</span><span class="go">›</span></a>`);
  return `<details class="sub"><summary>Cas des applis MSP et ortho (${out.length})</summary>${out.join("")}</details>${cc.length ? `<details class="sub"><summary>Cas tirés de tes cours, rapports et comptes rendus (${cc.length})</summary>${cc.join("")}</details>` : ""}`;
}

function relatedFiches(fid) {
  const B = bf(fid), sc = {};
  for (const f of FICHES) { if (f.id === fid) continue; const b = bf(f.id); let s = 0; b.tests.forEach(t => B.tests.has(t) && (s += 2)); b.str.forEach(t => B.str.has(t) && (s += 1)); if (s >= 4) sc[f.id] = s; }
  return Object.entries(sc).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([id]) => id);
}
function linksPanel(fid) {
  const B = bf(fid); const rel = relatedFiches(fid);
  const tl = [...B.tests].map(k => TESTS[k]).filter(Boolean).sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
  const sl = [...B.str].map(k => STR[k]).filter(Boolean);
  const rl = [...B.terr].map(k => TERR[k]).filter(Boolean);
  return `<details class="card fold"><summary>🔗 Tout ce qui est relié</summary>
   ${tl.length ? `<h4>🧪 Tests cités (${tl.length})</h4><div class="chips">${tl.map(t => `<a class="chip" href="#/t/${t.id}">${esc(t.nom)}</a>`).join("")}</div>` : ""}
   ${sl.length ? `<h4>🦴 Structures (${sl.length})</h4><div class="chips">${sl.map(s => `<a class="chip" href="#/s/${s.id}">${esc(s.nom)}</a>`).join("")}</div>` : ""}
   ${rl.length ? `<h4>🌱 Terrains (${rl.length})</h4><div class="chips">${rl.map(t => `<a class="chip" href="#/terrain/${t.id}">${esc(t.nom)}</a>`).join("")}</div>` : ""}
   ${rel.length ? `<h4>🧩 Fiches proches (mêmes tests et structures)</h4>${rel.map(id => `<a class="mrow" href="${fHref(id)}">${ICO[(FBYID[id] || {}).app] || ""} ${esc(fTitle(id))}<span class="go">›</span></a>`).join("")}` : ""}
  </details>`;
}

function viewFiche(fid) {
  const f = FBYID[fid]; if (!f) return `<div class="card">Fiche inconnue. <a href="#/">Accueil</a></div>`;
  vu(fid);
  let head = `${back("#/", "Accueil")}<section class="card"><h2>${ICO[f.app] || ""} ${esc(f.titre)}</h2><p>${chips((f.groupes || []).map(g => GROUPES[g] || g))} ${chips((f.zones || []).map(z => ZONES[z] || z), "z")}</p>${f.court ? `<p class="small">${esc(f.court)}</p>` : ""}<p class="small">Vue ${(VUES[fid] || {}).n || 0} fois · source : ${f.app === "msp" ? "appli Révisions MSP" : f.app.startsWith("ortho") ? "appli Kiné ortho" : "Fullphysio"}</p>
   <div class="actions">${qcmOfFiche(fid).length ? `<button data-act="qfiche" data-id="${esc(fid)}">✅ QCM de la fiche (${qcmOfFiche(fid).length})</button>` : ""}${FP_OF(fid) ? `<a class="btn" href="${fHref(FP_OF(fid))}">✨ Le + de Fullphysio</a>` : ""}</div></section>`;
  let body = kidScene(fid);
  if (f.app === "msp") {
    const p = M.PATHOS[f.ref];
    if (p.statut) body += `<section class="card tip"><p class="small">${esc(p.statut)}</p></section>`;
    body += `<section class="card"><h3>⚡ L'essentiel</h3><ul>${p.resume.map(r => `<li>${linkify(r)}</li>`).join("")}</ul></section>`;
    body += p.pro.map(c => `<details class="card fold"><summary>${esc(c.titre)}</summary>${linkify(c.html || "")}${srcList(c.src)}</details>`).join("");
    if (p.cas.length) body += `<details class="card fold"><summary>🧑‍⚕️ Cas cliniques (${p.cas.length})</summary>${p.cas.map(c => `<a class="mrow" href="#/cas/${p.id}/${c.id}">${c.origine === "invente" ? "🧪 " : ""}${esc(c.titre)}<span class="go">›</span></a>`).join("")}</details>`;
  } else if (f.app === "ortho") {
    const p = O.pathos.find(x => x.id === f.ref);
    body += `<section class="card"><h3>⚡ L'essentiel</h3><ul>${(p.resume || []).map(r => `<li>${linkify(fixOrtho(r))}</li>`).join("")}</ul></section>`;
    body += (p.sections || []).map(s => `<details class="card fold"><summary>${esc(s.titre)}</summary>${linkify(fixOrtho(s.html))}</details>`).join("") + `<section class="card">${srcList(p.src, "ortho")}</section>`;
    const tech = O.techniques.filter(t => (t.pathos || []).includes(p.id));
    if (tech.length) body += `<details class="card fold"><summary>🛠️ Techniques et tests de l'appli ortho (${tech.length})</summary>${tech.map(t => { const k = Object.keys(TESTS).find(k => TESTS[k].variantes.some(v => v.app === "ortho" && v.ref === t.id)); return `<a class="mrow" href="#/t/${k}">${esc(t.titre)} <span class="small">${esc(t.cat || "")}</span><span class="go">›</span></a>`; }).join("")}</details>`;
  } else if (f.app === "ortho-chap") {
    const c = O.chapitres.find(x => x.id === f.ref); body += `<section class="card">${linkify(fixOrtho(c.html))}${srcList(c.src, "ortho")}</section>`;
  } else if (f.app === "ortho-cas") {
    const c = O.cas.find(x => x.id === f.ref); body += `<section class="card">${linkify(fixOrtho(c.enonce || ""))}</section>` + (c.questions || []).map(q => `<details class="card fold"><summary>${esc(q.q)}</summary>${linkify(fixOrtho(q.r || ""))}</details>`).join("");
  } else if (f.app === "fullphysio") {
    const F = FP.fiches[f.ref];
    body += `<section class="card"><p>${F.intro || ""}</p>${(F.modules || []).map(m => `<p class="small">📘 <a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.t)}</a> (mis à jour le ${esc(m.maj || "")})</p>`).join("")}<p class="small">Contenu reformulé depuis Fullphysio, lu le ${esc(FP.maj || "")}. Ne remplace pas les fiches de cours.</p></section>`;
    body += (F.blocs || []).map(b => `<details class="card fold"><summary>${esc(b.titre)}</summary>${linkify(b.html || "")}</details>`).join("");
    for (const [k, v] of Object.entries(F)) if (!["modules", "intro", "blocs"].includes(k) && v && typeof v === "object") body += `<details class="card fold"><summary>${esc(k)}</summary><pre class="small">${esc(JSON.stringify(v, null, 1)).slice(0, 20000)}</pre></details>`;
  }
  return head + body + remHtml(remarquesOf(fid)) + linksPanel(fid);
}

// « Au cabinet » : repris à l'identique de l'appli MSP (vues, résultats, « Que conclus-tu ? »)
const KQ = {};
function cabinet(k) {
  const S = window.KINE_MSP && KINE_MSP(k); if (!S) return "";
  const st = KQ[k] || { sel: [], done: false }, fig = ([svg, cap]) => `<figure class="kfig">${svg}<figcaption>${esc(cap)}</figcaption></figure>`;
  return `<section class="card kcab"><h3>🎨 Au cabinet : comment on le fait</h3><div class="kgrid">${S.views.map(fig).join("")}</div>
    ${S.res && S.res.length ? `<h3>🔍 Ce que tu peux observer</h3><div class="kgrid">${S.res.map(([l, svg]) => fig([svg, "Résultat " + l])).join("")}</div>` : ""}
    ${S.q ? `<h3>🤔 ${esc(S.q.t)}</h3><p class="small">Plusieurs réponses possibles : coche, puis vérifie.</p><div class="kq">${S.q.o.map((o, j) => { const on = st.sel.includes(j), ok = S.q.ok.includes(j); return `<button class="kopt ${on ? "on" : ""} ${st.done ? (ok ? "good" : on ? "bad" : "") : ""}" data-act="kSel" data-t="${k}" data-j="${j}">${st.done ? (ok ? "✅ " : on ? "❌ " : "") : on ? "☑️ " : "⬜ "}${esc(o)}</button>`; }).join("")}</div>
      <div class="actions">${st.done ? `<button class="sm" data-act="kReset" data-t="${k}">Recommencer</button>` : `<button class="primary" data-act="kOk" data-t="${k}" ${st.sel.length ? "" : "disabled"}>Vérifier</button>`}</div>` : ""}
    ${S.tip ? `<p class="ktip">💡 ${esc(S.tip)}</p>` : ""}<p class="small">Dessins faits d'après tes cours ; la fiche complète et ses sources sont juste en dessous.</p></section>`;
}
function viewTest(k) {
  if (!TESTS[k] && XT[k]) return viewXTest(k);
  const T = TESTS[k]; if (!T) return `<div class="card">Test inconnu. <a href="#/">Accueil</a></div>`;
  vu("t:" + k);
  let h = `${back("#/", "Accueil")}<section class="card"><h2>🧪 ${esc(T.nom)}</h2><p class="small">${T.variantes.length > 1 ? `Ce test est décrit dans ${T.variantes.length} sources : elles sont toutes affichées ci-dessous (compare-les, une remarque signale les contradictions connues).` : ""}</p><div class="actions"><button data-act="qtest" data-id="${k}">✅ QCM sur ce test</button></div></section>`;
  for (const v of T.variantes) {
    if (v.app === "msp") {
      const t = M.TESTS[v.ref]; const cab = window.KINE_MSP && KINE_MSP(v.ref);
      if (cab) h += cabinet(v.ref);
      const pics = [...(t.img || []).map(x => mimg(x, "📷 " + capOf(x))), ...(t.ctx || []).map(x => mimg(x, "📑 Contexte : " + capOf(x)))];
      const dv = window.KINE_VIDEO_MSP && KINE_VIDEO_MSP(v.ref);
      h += `<section class="card"><h3>📗 Fiche du test (appli MSP · ${esc(t.cat)})</h3>${pics.length ? `<div class="mslides">${pics.join("")}</div>` : ""}
        <p><b>But</b> : ${linkify(esc(t.but))}</p><p><b>Déroulement</b> : ${linkify(esc(t.deroul))}</p><p><b>Cotation</b> : ${esc(t.cot)}</p><p><b>Positif / interprétation</b> : ${linkify(esc(t.positif))}</p><p><b>Ce qu'il évalue</b> : ${linkify(esc(t.diag))}</p>
        ${t.se || t.sp ? `<p class="tip"><b>Sensibilité</b> : ${esc(t.se || "n.c.")} · <b>Spécificité</b> : ${esc(t.sp || "n.c.")}</p>` : ""}<p><b>Inclure / exclure</b> : ${esc(t.incl)}</p>
        ${t.faux && t.faux.length ? `<details class="sub"><summary>❌ Erreurs fréquentes (à ne pas confondre)</summary><ul>${t.faux.map(x => `<li>${esc(x)}</li>`).join("")}</ul></details>` : ""}
        <p>${dv ? `<a href="${dv}" target="_blank" rel="noopener">▶ Vidéo du test (Physiotutors)</a> · ` : ""}${t.video ? `<a href="${esc(t.video)}" target="_blank" rel="noopener">▶ Rechercher d'autres vidéos</a>` : ""}</p>${srcList(t.src)}</section>`;
    } else if (v.app === "texte") {
      // test cité dans tes fiches mais sans fiche de test dans les applis : fiche construite à partir des passages qui le décrivent
      const by = {}; (T.extraits || []).forEach(e => (by[e.f] = by[e.f] || []).push(e));
      h += `<section class="card"><h3>📝 Ce que disent tes supports (${(T.extraits || []).length} passages)</h3><p class="small">Ce test n'avait pas de fiche dans tes applis : cette fiche rassemble mot pour mot les passages de tes cours qui le citent, avec leur fiche d'origine (et donc leur source).</p>
        ${Object.entries(by).map(([f, L2]) => `<h4>${ICO[(FBYID[f] || {}).app] || ""} <a href="${fHref(f)}">${esc(fTitle(f))}</a></h4><ul>${L2.map(e => `<li>${linkify(esc(e.x))} <span class="small">· ${esc(e.t)}</span></li>`).join("")}</ul>`).join("")}
        <p><a href="${esc(T.video)}" target="_blank" rel="noopener">▶ Rechercher la vidéo (YouTube, Physiotutors…)</a> <span class="small">· lien de recherche : choisis une vidéo d'une source fiable.</span></p></section>`;
    } else {
      const t = O.techniques.find(x => x.id === v.ref);
      const vq = "https://www.youtube.com/results?search_query=" + encodeURIComponent(t.titre.replace(/\(.*?\)/g, "") + " physiotutors");
      const dv = window.KINE_VIDEO && KINE_VIDEO(t.id);
      h += `<section class="card"><h3>📘 ${esc(t.titre)} (appli ortho · ${esc(t.cat || "")})</h3>${window.KINE_SCHEMAS && KINE_SCHEMAS[t.id] ? "" : ""}${linkify(fixOrtho(t.html || ""))}<p>${dv ? `<a href="${dv}" target="_blank" rel="noopener">▶ Vidéo du test</a> · ` : ""}<a href="${vq}" target="_blank" rel="noopener">▶ Rechercher la vidéo (YouTube, Physiotutors…)</a></p>${srcList(t.src, "ortho")}</section>`;
    }
  }
  const strs = Object.values(STR).filter(s => s.tests.includes(k));
  h += `<details class="card fold" open><summary>🔗 Relié à</summary>
    <h4>🩺 Fiches qui citent ce test (${T.fiches.length})</h4>${T.fiches.map(id => `<a class="mrow" href="${fHref(id)}">${ICO[(FBYID[id] || {}).app] || ""} ${esc(fTitle(id))}<span class="go">›</span></a>`).join("") || "<p class='small'>Aucune.</p>"}
    ${strs.length ? `<h4>🦴 Structures testées</h4><div class="chips">${strs.map(s => `<a class="chip" href="#/s/${s.id}">${esc(s.nom)}</a>`).join("")}</div>` : ""}
    ${(() => { const c = casOfSections(T.sections); const extra = casWithTest(k, c); return (c.length ? `<h4>🧑‍⚕️ Cas cliniques où il apparaît (${c.length})</h4>${c.map(casRow).join("")}` : "") + extra; })()}</details>`;
  const rem = REM.filter(r => (T.pats || []).some(p => norm(r.t + " " + r.txt).includes(p)));
  return h + remHtml(rem);
}
function casWithTest(k, have) {
  have = new Set(have || []);
  const refs = TESTS[k].variantes.filter(v => v.app === "msp").map(v => v.ref), out = [];
  for (const p of Object.values(M.PATHOS)) { if (!L.fiches["msp:" + p.id]) continue; p.cas.forEach(c => { const s = JSON.stringify(c); if (!have.has(p.id + "/" + c.id) && refs.some(r => s.includes(`"${r}"`))) out.push(`<a class="mrow" href="#/cas/${p.id}/${c.id}">${esc(c.titre)}<span class="go">›</span></a>`); }); }
  return out.length ? `<h4>🧑‍⚕️ Cas où ce test est proposé dans les bilans (${out.length})</h4>${out.join("")}` : "";
}

// ---------- Fiches anatomiques : reprises SANS modification de l'appli d'anat (même rendu), + liens ajoutés ----------
const cap = s => { s = String(s ?? ""); return s.charAt(0).toUpperCase() + s.slice(1); };
const isWeb = k => String(k).startsWith("web-");
const imgTags = keys => (keys || []).filter(k => Q.imgs && Q.imgs[k]).map(k => `<span class="picw ${isWeb(k) ? "out" : "in"}"><em>${isWeb(k) ? "🌐 Hors cours · Wikimedia Commons" : "📑 Ton cours"}</em><img class="aimg pic" data-ai="${esc(k)}" alt="${isWeb(k) ? "Image ajoutée, hors cours" : "Image du cours"}"></span>`).join("");
const webCredit = k => `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent((Q.imgCap[k] || "").split(" – ")[0])}" target="_blank" rel="noopener">${esc(Q.imgCap[k] || "")}</a>`;
const webImg = f => { if (!f || !f.web || !Q.imgs[f.web[0]]) return ""; const L2 = [f.web[0], ...(f.webx || [])].filter(k => Q.imgs[k]);
  return `<figure class="web"><div class="pics">${imgTags(L2)}</div><figcaption class="small"><b>⚠ Cette image ne vient pas de ton cours.</b> ${f.web[1] ? "Planche d'ensemble de la région : la structure n'y est pas toujours légendée. " : ""}Origine : Wikimedia Commons, ${L2.map(webCredit).join(" ; ")}</figcaption></figure>`; };
const sHref = n => { const s = STRBYNAME[n]; return s ? "#/s/" + s.id : "#/fiche/" + encodeURIComponent(n); };
const galImg = f => !f || !f.gal ? "" : `<div class="mgal">${f.gal.filter(n => Q.fiches[n]).map(n => `<a href="${sHref(n)}">${Q.fiches[n].web ? imgTags([Q.fiches[n].web[0]]).replace('class="aimg pic"', 'class="aimg pic nozoom"') : ""}<span>${esc(cap(n))}</span></a>`).join("")}</div><p class="small">⚠ Images des muscles : hors cours (origine et auteur dans la fiche de chaque muscle).</p>`;
const srcText = src => src ? `${Q.sources[src[0]] || src[0]}, page ${src[1]} du PDF` : "";
// la source d'une fiche anat devient cliquable : elle ouvre la page du cours (images-XX.js)
const srcClick = src => { if (!src) return ""; const k = src[0] + "-" + src[1]; return Q.imgs[k] ? `<a href="#/apage/${encodeURIComponent(k)}">${esc(srcText(src))}</a>` : esc(srcText(src)); };
const ficheList = f => `<ul class="facts">${f.facts.map(([k, v]) => `<li><b>${esc(k)}</b>${linkStruct(esc(v))}</li>`).join("")}</ul><div class="small" style="margin-top:6px">📄 ${(f.src || []).map(srcClick).join(" · ")}</div>`;
const palpaBlocks = f => (f.palpa || []).map(b => `<div class="palpa"><b>🖐 Palpation${b.titre && norm(b.titre) !== norm(f._name || "") ? " – " + esc(b.titre) : ""}</b><div>${esc(b.how)}</div><div class="small">📄 ${srcClick(b.src)}</div>${b.imgs && b.imgs.length ? `<div class="pics">${imgTags(b.imgs)}</div>` : ""}</div>`).join("");
const bare = s => norm(s.replace(/\s*\(.*?\)/g, ""));
function trajets(name) {
  const want = [name, ...((Q.partOf || {})[name] || [])].map(bare), out = [];
  for (const n of Object.values(Q.nerfs || {})) for (const m of n.muscles || []) if (want.includes(bare(m.n))) {
    let cur = n, src = n.rac ? n : null, txt = cap(n.nom);
    while (cur.parent) { txt += " → " + (cur.kind || "branche") + " de : "; cur = Q.nerfs[cur.parent]; txt += cur.nom; if (!src && cur.rac) src = cur; }
    txt += src ? " → vient de " + src.rac + (src === n ? "" : " (racines de : " + src.nom + ")") : " → racines non précisées dans le cours";
    out.push([m.n, txt]);
  }
  return out.length ? `<ul class="facts">${out.map(([m, x]) => `<li><b>Trajet nerveux – ${esc(m)}</b>${esc(x)}</li>`).join("")}</ul>` : "";
}
// dans les faits d'anatomie, les noms d'autres structures deviennent cliquables (texte inchangé)
function linkStruct(t) { return t; }
const CAT_LABEL = { muscle: "Muscle", nerf: "Nerf", ligament: "Ligament", artic: "Articulation", os: "Os", palpa: "Palpation", autre: "Autre" };
const REG_LABEL = { ms: "Membre supérieur", mi: "Membre inférieur", ax: "Tête, cou et tronc" };
const casOfSections = secs => { const out = new Map(); (secs || []).forEach(x => { const [f, s] = x.split("|"); if (s && s.startsWith("cas:") && f.startsWith("msp:")) out.set(f.slice(4) + "/" + s.slice(4), f); if (f.startsWith("orthocas:")) out.set("o/" + f, f); }); return [...out.keys()]; };
const casRow = key => { if (key.startsWith("o/")) { const id = key.slice(2); return `<a class="mrow" href="${fHref(id)}">🧑‍⚕️ ${esc(fTitle(id))} <span class="small">· cas ortho</span><span class="go">›</span></a>`; }
  const [pid, cid] = key.split("/"), p = M.PATHOS[pid], c = p && p.cas.find(x => x.id === cid); return c ? `<a class="mrow" href="#/cas/${pid}/${cid}">🧑‍⚕️ ${c.origine === "invente" ? "🧪 " : ""}${esc(c.titre)} <span class="small">· ${esc(p.court)}</span><span class="go">›</span></a>` : ""; };
function viewStructure(k) {
  const S = STR[k]; if (!S) return `<div class="card">Structure inconnue. <a href="#/">Accueil</a></div>`;
  vu("s:" + k);
  const name = S.nom, f = Q.fiches[name] || { facts: [], src: [] }; f._name = name;
  const qs = qcmOfStructure(k);
  // ---- la fiche de l'appli d'anat, à l'identique ----
  let h = `${back("javascript:history.back()", "Retour")}<section class="card"><span class="tag">${CAT_LABEL[f.cat] || ""} · ${REG_LABEL[f.reg] || ""}</span>
    <h2 style="margin-top:8px">${esc(cap(name))}</h2>${webImg(f)}${galImg(f)}${trajets(name)}${f.facts && f.facts.length ? ficheList(f) : ""}${palpaBlocks(f)}
    ${f.imgs && f.imgs.length ? `<details ${f.cat === "nerf" ? "" : "open"}><summary>📑 Pages de tes cours (${f.imgs.length})</summary><div class="pics big">${imgTags(f.imgs)}</div></details>` : ""}
    ${qs.length ? `<div class="actions"><button class="primary" data-act="qstr" data-id="${k}">M'interroger sur cette structure (${qs.length})</button></div>` : ""}</section>`;
  const parts = (Q.partOf || {})[name]; if (parts) h += `<section class="card"><p class="small">Se compose de / fait partie de : ${parts.map(n => `<a href="${sHref(n)}">${esc(n)}</a>`).join(", ")}</p></section>`;
  // ---- ajouté : tout ce qui est relié ----
  const tl = S.tests.map(t => TESTS[t]).filter(Boolean).sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
  const pf = S.fiches.filter(id => FBYID[id] && (FBYID[id].app === "msp" || FBYID[id].app === "ortho"));
  const other = S.fiches.filter(id => !pf.includes(id) && !(FBYID[id] || {}).app?.endsWith("cas"));
  const cas = casOfSections(S.sections);
  const sp = [norm(name), ...(S.pats || [])].filter(p => p.length >= 3);
  const own = pf.filter(id => sp.some(p => new RegExp("(^|[^a-z])" + p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z]|$)").test(norm(fTitle(id)))));
  const tl2 = [...new Set(own.flatMap(id => [...bf(id).tests]))].filter(t => !S.tests.includes(t) && TESTS[t]).map(t => TESTS[t]).sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
  h += `<section class="card"><h3>🔗 Relié à « ${esc(name)} »</h3>
    <h4>🧪 Tests qui la concernent (${tl.length})</h4>${tl.length ? `<div class="chips">${tl.map(t => `<a class="chip" href="#/t/${t.id}">${t.variantes.some(v => v.app === "msp" && window.KINE_MSP && KINE_MSP(v.ref)) ? "🎨 " : ""}${esc(t.nom)}</a>`).join("")}</div>` : "<p class='small'>Aucun test de tes cours ne la cite.</p>"}
    ${tl2.length ? `<h4>🧪 Tests utilisés dans ses pathologies (${tl2.length})</h4><p class="small">Cités dans : ${own.map(id => `<a href="${fHref(id)}">${esc(fTitle(id))}</a>`).join(", ")}</p><div class="chips">${tl2.map(t => `<a class="chip" href="#/t/${t.id}">${esc(t.nom)}</a>`).join("")}</div>` : ""}
    <h4>🩺 Pathologies qui l'impliquent (${pf.length})</h4>${pf.map(id => `<a class="mrow" href="${fHref(id)}">${ICO[FBYID[id].app]} ${esc(fTitle(id))}${A && FBYID[id].atlas ? "" : ""}<span class="go">›</span></a>`).join("") || "<p class='small'>Aucune pour l'instant.</p>"}
    ${(() => { const L3 = (strAtlas()[k] || []).filter(id => APB[id]); return L3.length ? `<details class="sub"><summary>🗺️ Pathologies de l'atlas qui la citent (${L3.length})</summary>${L3.map(id => `<a class="mrow" href="#/atlas/p/${encodeURIComponent(id)}">🗺️ ${esc(APB[id].nom)}<span class="go">›</span></a>`).join("")}</details>` : ""; })()}
    ${cas.length ? `<h4>🧑‍⚕️ Cas cliniques (${cas.length})</h4>${cas.map(casRow).join("")}` : ""}
    ${other.length ? `<details class="sub"><summary>📑 Chapitres et Fullphysio qui en parlent (${other.length})</summary>${other.map(id => `<a class="mrow" href="${fHref(id)}">${ICO[(FBYID[id] || {}).app] || ""} ${esc(fTitle(id))}<span class="go">›</span></a>`).join("")}</details>` : ""}</section>`;
  return h;
}
function viewAPage(k) { // une page de cours d'anat (images-XX.js)
  const [s, p] = [k.replace(/-\d+$/, ""), k.split("-").pop()];
  return `${back("javascript:history.back()", "Retour")}<section class="card"><h2>📄 ${esc(Q.sources[s] || s)} · page ${esc(p)}</h2><div class="pics big">${imgTags([k])}</div><div class="actions">${Q.imgs[s + "-" + (+p - 1)] ? `<a class="btn" href="#/apage/${s}-${+p - 1}">‹ Page précédente</a>` : ""}${Q.imgs[s + "-" + (+p + 1)] ? `<a class="btn" href="#/apage/${s}-${+p + 1}">Page suivante ›</a>` : ""}</div></section>`;
}

function viewTerrain(k) {
  const T = TERR[k]; if (!T) return `<div class="card">Terrain inconnu.</div>`;
  vu("r:" + k);
  const by = {}; T.extraits.forEach(e => (by[e.f] = by[e.f] || []).push(e));
  const pf = T.fiches.filter(id => FBYID[id] && (FBYID[id].app === "msp" || FBYID[id].app === "ortho"));
  const cas = [];
  for (const f of FICHES) if (f.app === "msp") M.PATHOS[f.ref].cas.forEach(c => { if (T.pats.some(p => norm(JSON.stringify(c)).includes(p))) cas.push(`<a class="mrow" href="#/cas/${f.ref}/${c.id}">${esc(c.titre)}<span class="go">›</span></a>`); });
  return `${back("#/", "Accueil")}<section class="card"><h2>🌱 ${esc(T.nom)}</h2><p class="small">Fiche construite en rassemblant TOUT ce que disent tes supports sur ce terrain : ${T.extraits.length} passages dans ${T.fiches.length} fiches. Chaque passage renvoie à sa fiche (et donc à ses sources).</p></section>
   <details class="card fold"><summary>🩺 Pathologies concernées (${pf.length})</summary>${pf.map(id => `<a class="mrow" href="${fHref(id)}">${ICO[FBYID[id].app]} ${esc(fTitle(id))}<span class="go">›</span></a>`).join("")}</details>
   ${cas.length ? `<details class="card fold"><summary>🧑‍⚕️ Cas cliniques MSP avec ce terrain (${cas.length})</summary>${cas.join("")}</details>` : ""}
   <details class="card fold"><summary>📖 Ce que disent tes supports (${T.extraits.length} passages)</summary>${Object.entries(by).map(([f, L2]) => `<details class="sub"><summary>${ICO[(FBYID[f] || {}).app] || ""} ${esc(fTitle(f))} <span class="small">(${L2.length})</span></summary><ul>${L2.map(e => `<li>${linkify(esc(e.x))} <span class="small">· <a href="${fHref(f)}">${esc(e.t)}</a></span></li>`).join("")}</ul></details>`).join("")}</details>`;
}

function viewCas(pid, cid) {
  const p = M.PATHOS[pid]; const c = p && p.cas.find(x => x.id === cid); if (!c) return `<div class="card">Cas inconnu.</div>`;
  vu("c:" + cid);
  const step = e => `<details class="card fold"><summary>${esc(e.titre || e.type)}</summary>${e.consigne ? `<p class="small">${esc(e.consigne)}</p>` : ""}<ul>${(e.items || []).map(it => `<li>${it.ok === false ? "❌ " : it.ok ? "✔ " : ""}${linkify(esc(it.q || it.t || it.b || ""))}${it.r ? ` → ${linkify(esc(it.r))}` : ""}${it.why ? ` <span class="small">(${esc(it.why)})</span>` : ""}${(it.tests || []).map(t => { const k = Object.keys(TESTS).find(k => TESTS[k].variantes.some(v => v.app === "msp" && v.ref === t)); return k ? ` <a class="chip" href="#/t/${k}">🧪 ${esc(TESTS[k].nom)}</a>` : ""; }).join("")}</li>`).join("")}</ul></details>`;
  return `${back(fHref("msp:" + pid), p.court)}<section class="card"><h2>🧑‍⚕️ ${c.origine === "invente" ? "🧪 " : ""}${esc(c.titre)}</h2><p>${linkify(esc(c.fiche || ""))}</p><p class="small">Fiche : ${fLink("msp:" + pid)} · pour le faire « pas à pas » en écrivant tes réponses, ouvre-le dans l'appli Révisions MSP.</p>${srcList(c.src)}</section>${(c.etapes || []).map(step).join("")}`;
}

function viewRemarques() {
  const G = {}; REM.forEach(r => (G[r.g || "Autres"] = G[r.g || "Autres"] || []).push(r));
  return `${back("#/", "Accueil")}<section class="card"><h2>⚠️ Remarques : contradictions et erreurs (${REM.length})</h2><p class="small">Repérées dans tes supports par les applis MSP et ortho. Règle des applis : CR MSP de l'année > cours des profs > synthèses d'étudiants > références externes.</p></section>${Object.entries(G).map(([g, L2]) => `<details class="card fold"><summary>${esc(g)} (${L2.length})</summary>${L2.map(r => `<div class="rem"><b>${esc(r.t)}</b> <span class="tag">${r.app}</span><p>${linkify(esc(r.txt))}</p></div>`).join("")}</details>`).join("")}`;
}

function viewDoc(doc, p) {
  // cours ortho : pages PDF dans img-<doc>.bin (oc-<doc>-pNNN.webp), documents Word dans oc-<doc>-doc.js (MSPDOCHTML)
  const C = window.ORTHOCOURS && ORTHOCOURS.docs && ORTHOCOURS.docs[doc];
  if (C && C.type === "html") {
    const H = (window.MSPDOCHTML || {})[doc];
    if (!H) { loadScript("oc-" + doc + "-doc.js").then(render).catch(() => {}); return `<div class="card">Chargement du document…</div>`; }
    return `${back("javascript:history.back()", "Retour")}<section class="card"><h2>📝 ${esc(C.t)}</h2><p class="small">📁 ${esc(C.f || "")}</p>${H}</section>`;
  }
  const n = C ? C.n || 0 : 0; p = Math.max(1, +p || 1);
  return `${back("javascript:history.back()", "Retour")}<section class="card"><h2>📄 ${esc(C ? C.t : "Cours " + doc)} · page ${p}${n ? " / " + n : ""}</h2>${C ? `<p class="small">📁 ${esc(C.g || "")} › ${esc(C.f || "")}</p>` : ""}<img src="oc-${doc}-p${String(p).padStart(3, "0")}.webp" alt="page ${p}" style="width:100%"><div class="actions">${p > 1 ? `<a class="btn" href="#/doc/${doc}/${p - 1}">‹ Page précédente</a>` : ""}${!n || p < n ? `<a class="btn" href="#/doc/${doc}/${p + 1}">Page suivante ›</a>` : ""}</div></section>`;
}

// ---------- Recherche ----------
function search(q) {
  q = norm(q).trim(); if (q.length < 2) return "";
  const words = q.split(/\s+/);
  const hit = s => { const n = norm(s); return words.every(w => n.includes(w)); };
  const fl = FICHES.filter(f => hit(f.titre + " " + (f.court || ""))).slice(0, 15);
  const tl = [...Object.values(TESTS), ...XTL].filter(t => hit(t.nom)).slice(0, 15);
  const sl = Object.values(STR).filter(s => hit(s.nom)).slice(0, 15);
  const rl = Object.values(TERR).filter(t => hit(t.nom));
  const atl = A && window.ATLASV ? ATLASV.search(q) : "";
  return `<section class="card">${atl}${fl.length ? `<h4>🩺 Fiches</h4>${fl.map(rowF).join("")}` : ""}${tl.length ? `<h4>🧪 Tests</h4>${tl.map(t => `<a class="mrow" href="#/t/${t.id}">${esc(t.nom)}<span class="go">›</span></a>`).join("")}` : ""}${sl.length ? `<h4>🦴 Structures</h4>${sl.map(s => `<a class="mrow" href="#/s/${s.id}">${esc(s.nom)}<span class="go">›</span></a>`).join("")}` : ""}${rl.length ? `<h4>🌱 Terrains</h4>${rl.map(t => `<a class="mrow" href="#/terrain/${t.id}">${esc(t.nom)}<span class="go">›</span></a>`).join("")}` : ""}${!(fl.length || tl.length || sl.length || rl.length || atl) ? "<p>Rien trouvé.</p>" : ""}</section>`;
}

// ---------- Routeur ----------
function toast(html) { document.querySelectorAll(".toast").forEach(x => x.remove()); const t = document.createElement("div"); t.className = "toast"; t.innerHTML = html; document.body.appendChild(t); setTimeout(() => t.remove(), 3000); }
function modal(html) { document.querySelector(".modal")?.remove(); const m = document.createElement("div"); m.className = "modal"; m.innerHTML = `<div class="mbox">${html}</div>`; m.addEventListener("click", e => { if (e.target === m || e.target.dataset.act === "closeM") m.remove(); }); document.body.appendChild(m); }
const route = () => (location.hash || "#/").replace(/^#\/?/, "").split("/").map(x => { try { return decodeURIComponent(x); } catch { return x; } });
let LAST = "";
function render() {
  const r = route(); let html, title = "Pathologies";
  try {
    if (!window.LIENS) html = `<div class="card">Données manquantes : le fichier liens.js doit être à côté de index.html.</div>`;
    else if (r[0] === "f") { html = viewFiche(r.slice(1).join("/")); title = fTitle(r.slice(1).join("/")); }
    else if (r[0] === "t") { html = viewTest(r[1]); title = (TESTS[r[1]] || XT[r[1]] || {}).nom || "Test"; }
    else if (r[0] === "fiche") { const x = STRBYNAME[r[1]]; html = x ? viewStructure(x.id) : `<div class="card">Fiche introuvable.</div>`; title = r[1]; }
    else if (r[0] === "apage") { html = viewAPage(r[1]); title = "Cours d'anatomie"; }
    else if (r[0] === "devine") { html = viewDevine(); title = "Devine la pathologie"; }
    else if (r[0] === "prio") { html = viewPrioTab(); title = "Priorité"; }
    else if (r[0] === "pq") { html = viewPQ(); title = "QCM Desmet 2026-27"; }
    else if (r[0] === "final") { html = viewFinal(r[1]); title = "Cours fusionné Desmet"; }
    else if (r[0] === "ox") { html = viewOx(r[1], r[2]); title = "Cours"; }
    else if (r[0] === "vues") { html = viewVues(r[1], r[2]); title = "Pages de cours"; }
    else if (r[0] === "cdoc") { html = viewCDoc(r[1], +r[2] || 1, r[3]); title = "Cours"; }
    else if (r[0] === "mdoc") { html = viewMDoc(r[1], r[2]); title = "Cours MSP"; }
    else if (r[0] === "s") { html = viewStructure(r[1]); title = (STR[r[1]] || {}).nom || "Structure"; }
    else if (r[0] === "terrain") { html = viewTerrain(r[1]); title = (TERR[r[1]] || {}).nom || "Terrain"; }
    else if (r[0] === "cas") { html = viewCas(r[1], r[2]); title = "Cas clinique"; }
    else if (r[0] === "qcm") { html = viewQuiz(); title = "QCM"; }
    else if (r[0] === "enfants") { html = viewKids(); title = "Les enfants"; }
    else if (r[0] === "remarques") { html = viewRemarques(); title = "Remarques"; }
    else if (r[0] === "doc") { html = viewDoc(r[1], r[2]); title = "Cours"; }
    else if (r[0] === "atlas" && window.ATLASV) { const v = ATLASV.view(r.slice(1)); html = v.html; title = v.title || "Atlas"; if (r[1] === "p" && APB[r[2]]) { const x = atlasExtras(r[2]), i = html.indexOf("</section>"); html = i > 0 ? html.slice(0, i + 10) + x.top + html.slice(i + 10) + x.bottom : x.top + html + x.bottom; } }
    else html = viewHome();
  } catch (e) { console.error(e); html = `<div class="card">Erreur : ${esc(e.message)} <a href="#/">Accueil</a></div>`; }
  $("#app").innerHTML = window.pkFix ? pkFix(html) : html; $("#title").textContent = title; document.title = title + " · Pathologies";
  if (location.hash !== LAST) window.scrollTo(0, 0); LAST = location.hash; hydrate(); dispatchEvent(new Event("scroll"));
  if (window.KIDS_PATHO) KIDS_PATHO.decorate && KIDS_PATHO.decorate(r);
}
window.addEventListener("hashchange", render);
document.addEventListener("change", e => { const k = e.target.dataset.set; if (k) { SET[k] = e.target.value; save(K_SET, SET); render(); document.querySelector("details.fold")?.setAttribute("open", ""); } });
document.addEventListener("input", e => { if (e.target.id === "q") $("#qres").innerHTML = search(e.target.value); });
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return; const a = b.dataset.act, id = b.dataset.id;
  if (a === "qans") answer(b.dataset.j);
  else if (a === "kSel") { const t = b.dataset.t, st = KQ[t] = KQ[t] || { sel: [], done: false }; if (st.done) return; const j = +b.dataset.j; st.sel = st.sel.includes(j) ? st.sel.filter(x => x !== j) : [...st.sel, j]; render(); }
  else if (a === "kOk") { const t = b.dataset.t; KQ[t].done = true; const S = KINE_MSP(t); qcmRes("cab:" + t, S.q.ok.length === KQ[t].sel.length && S.q.ok.every(j => KQ[t].sel.includes(j))); render(); }
  else if (a === "kReset") { delete KQ[b.dataset.t]; render(); }
  else if (a === "pgnav") pgGo(+b.dataset.d);
  else if (a === "pq") { const [m, pk] = (id || "").split("|"); pqStart(m, pk); }
  else if (a === "pqans") pqAnswer(b.dataset.j);
  else if (a === "pqnext") { PQ.i++; render(); window.scrollTo(0, 0); }
  else if (a === "pqredo") { PQ.items = PQ.items.filter(x => x.ans !== null && !x.opts[x.ans][1]).map(x => ({ q: x.q, opts: shuffle(x.opts.slice()), ans: null })); PQ.i = 0; PQ.ok = 0; render(); }
  else if (a === "qnext") { QZ.i++; render(); }
  else if (a === "qagain") { QZ.items.forEach(x => { delete x._done; delete x._opts; }); QZ.i = 0; QZ.ok = 0; render(); }
  else if (a === "qatlas") startQuiz("QCM : " + APB[id].nom, qcmOfAtlas(id), location.hash);
  else if (a === "qfiche") startQuiz("QCM : " + fTitle(id), qcmOfFiche(id), location.hash);
  else if (a === "rev") { revDo(id); render(); }
  else if (a === "qxt") startQuiz("QCM : " + XT[id].nom, qcmOfXT(id), location.hash);
  else if (a === "qtest") startQuiz("QCM : " + TESTS[id].nom, qcmOfTest(id), location.hash);
  else if (a === "qstr") startQuiz("QCM : " + STR[id].nom, qcmOfStructure(id), location.hash);
  else if (a === "qdev") startQuiz("Devine la pathologie" + (id ? " · " + b.textContent.replace(/\s*\(\d+\)$/, "") : ""), [...qcmDevine(id), ...qcmDevineFiches(id)], "#/devine");
  else if (a === "qmix") startQuiz("QCM au hasard", [...FICHES.flatMap(f => qcmOfFiche(f.id)), ...shuffle(AP).slice(0, 30).flatMap(p => qcmOfAtlas(p.id))], "#/");
  else if (a === "qfail") startQuiz("Mes erreurs", [...FICHES.flatMap(f => qcmOfFiche(f.id)), ...[...new Set(Object.keys(QR).filter(k => /^atlasq:/.test(k) && !QR[k].r).map(k => k.split(":")[1]))].flatMap(qcmOfAtlas), ...qcmDevine("")].filter(q => QR[q.id] && !QR[q.id].r), "#/");
});
window.APPLI = { M, O, Q, FP, L, FICHES, FBYID, TESTS, STR, TERR, linkify, fHref, fTitle, rowF, render, VUES, ZONES, GROUPES };
render();
