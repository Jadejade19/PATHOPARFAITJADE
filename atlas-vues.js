"use strict";
// ============================================================================
//  ATLAS DES PATHOLOGIES (fil « atlas ») : vues lues par app.js
//  window.ATLASV = { homeBlock(), search(q), view(parts) }
//  Données : window.ATLAS (data/atlas.js, généré par build_atlas.py).
//  Hors neurologie et respiratoire (choix de Jade, 11/12/2026).
//  Tout le texte affiché est recopié des fiches sources : chaque ligne garde
//  sa référence (fiche, chapitre, cas) et ses documents sources.
// ============================================================================
(function () {
  const A = window.ATLAS; if (!A) return;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/œ/g, "oe");
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const AP = () => window.APPLI || {};

  // ---------- index ----------
  const P = A.pathologies, PB = Object.fromEntries(P.map(p => [p.id, p]));
  const FAM = Object.fromEntries(A.familles.map(f => [f.id, f]));
  const NODE = id => FAM[id] || PB[id];
  const KIDS = {}; // parent -> enfants (familles + pathologies)
  for (const f of A.familles) if (f.parent_id) (KIDS[f.parent_id] = KIDS[f.parent_id] || []).push(f.id);
  for (const p of P) if (p.parent_id) (KIDS[p.parent_id] = KIDS[p.parent_id] || []).push(p.id);
  const GRP = {}; for (const p of P) for (const g of p.groupes || []) (GRP[g] = GRP[g] || []).push(p.id);
  const SYM = Object.fromEntries(A.symptomes.map(s => [s.id, s])), FAC = Object.fromEntries(A.facteurs.map(s => [s.id, s]));
  const SKIDS = {}; for (const s of A.symptomes) if (s.parent_id) (SKIDS[s.parent_id] = SKIDS[s.parent_id] || []).push(s.id);
  const FKIDS = {}; for (const s of A.facteurs) if (s.parent_id) (FKIDS[s.parent_id] = FKIDS[s.parent_id] || []).push(s.id);
  const desc = (id, K) => { const out = new Set([id]); const st = [id]; while (st.length) for (const k of K[st.pop()] || []) if (!out.has(k)) { out.add(k); st.push(k); } return out; };
  const ZN = Object.fromEntries(A.zones.map(z => [z.id, z.nom])), SPN = Object.fromEntries(A.specialites.map(z => [z.id, z.nom]));
  const CLU = Object.fromEntries(A.clusters.map(c => [c.id, c]));
  const TF = ["definition", "epidemiologie", "causes_facteurs_risque", "mecanisme", "symptomes", "aggravants", "soulageants", "horaire_evolution", "drapeaux", "examens_complementaires", "diagnostic_differentiel", "complications"];
  const MG = ["bilan", "objectifs", "traitement_kine", "exercices", "protocole_delais", "criteres_progression", "precautions_ci", "education", "traitement_medical", "pronostic"];
  const RQ = Object.fromEntries((A.remarques || []).map(r => [r.id, r]));
  const RQT = { contradiction: "🔀 Contradiction entre sources", a_verifier: "❓ À vérifier", remarque_appli: "⚠️ Erreur ou contradiction signalée dans tes applis", remarque_info: "📝 Remarque de tes applis" };
  const RQO = { cours: "Repéré en lisant tes fichiers de cours (13/12/2026)" };
  const isErr = r => r && (r.type !== "remarque_appli" || r.err);
  const rqType = r => r.type === "remarque_appli" && !r.err ? "remarque_info" : r.type;
  function remCard(r, showP) {
    if (!r) return "";
    return `<div class="atl-rq atl-rq-${r.type}"><b>${RQT[rqType(r)] || "⚠️"}</b>${showP ? ` · <a href="${pH(r.pid)}">${esc((PB[r.pid] || {}).nom || r.pid)}</a>` : ""}<br><b>${esc(r.titre)}</b>
      ${(r.citations || []).map(c => `<blockquote class="atl-cit">« ${esc(c.texte)} »<div class="atl-ref">📚 ${refLink(c.ref, c.texte)}</div></blockquote>`).join("")}
      ${r.commentaire ? `<p>${esc(r.commentaire)}</p>` : ""}${r.src ? `<div class="atl-ref">📚 ${srcLine([(r.origine === "ortho" ? "ortho:" : "msp:") + r.src])}${r.groupe ? " · " + esc(r.groupe) : ""}</div>` : ""}
      ${r.origine === "cours" ? `<div class="atl-ref">${RQO.cours}${r.type === "a_verifier" ? " ; avis à confirmer avec ton prof ou une référence" : ""}.</div>` : ""}${r.origine === "atlas" ? `<div class="atl-ref">Repéré en croisant tes fiches pour l'atlas (12/12/2026)${r.type === "a_verifier" ? " ; avis à confirmer avec ton prof ou une référence" : ""}.</div>` : ""}</div>`;
  }
  function viewRem(mode) {
    const ALL = A.remarques || [], tout = mode === "tout";
    const L = tout ? ALL : ALL.filter(isErr); const by = t => L.filter(r => r.type === t);
    const grp = list => { const G = {}; for (const r of list) (G[r.pid] = G[r.pid] || []).push(r); return Object.keys(G).sort((a, b) => norm(PB[a].nom).localeCompare(norm(PB[b].nom))).map(pid => fold(esc(PB[pid].nom), G[pid].map(r => remCard(r, false)).join(""), G[pid].length)).join(""); };
    const nE = ALL.filter(isErr).length;
    const ap = by("remarque_appli"), apE = ap.filter(r => r.err), apI = ap.filter(r => !r.err);
    return `${tabs("rem")}<section class="card"><h2>⚠️ Remarques</h2>
      <div class="atl-chips"><a class="atl-chip ${tout ? "" : "on"}" href="#/atlas/rem">Erreurs et contradictions (${nE})</a><a class="atl-chip ${tout ? "on" : ""}" href="#/atlas/rem/tout">Toutes les remarques (${ALL.length})</a></div>
      <p class="small">${tout ? "Toutes les remarques de tes applis et de l'atlas, y compris les conseils et précisions." : "Seulement quand une info se contredit d'un support à l'autre, semble fausse ou est à vérifier."} Rangées par pathologie ; chaque citation renvoie à sa fiche.</p></section>
      ${fold(`🔀 Contradictions entre sources (${by("contradiction").length})`, grp(by("contradiction")), null)}
      ${fold(`❓ À vérifier (${by("a_verifier").length})`, grp(by("a_verifier")), null)}
      ${fold(`⚠️ Erreurs ou contradictions déjà signalées dans tes applis (${apE.length})`, grp(apE), null)}
      ${tout ? fold(`📝 Autres remarques de tes applis (${apI.length})`, grp(apI), null) : ""}`;
  }
  // symptômes et facteurs de chaque pathologie (avec fréquence)
  for (const p of P) {
    p._s = {}; for (const o of p.symptomes || []) for (const i of o.ids || []) { const cur = p._s[i]; if (!cur || cur === "absent") p._s[i] = o.freq || "oui"; }
    p._f = {}; for (const k of ["aggravants", "soulageants", "horaire_evolution"]) for (const o of p[k] || []) for (const i of o.ids || []) { p._f[i] = p._f[i] || { plus: false, k }; if (o.plus) p._f[i].plus = true; }
    p._z = (p.zones || []); p._n = norm(p.nom + " " + (p.synonymes || []).join(" "));
  }
  // famille : tous les descendants (pour « toutes les fractures »)
  const inFam = (p, fid) => p.lignee.includes(fid) || (p.groupes || []).some(g => g === fid || (FAM[g] && lineageF(g).includes(fid)));
  const lineageF = fid => { const o = []; let c = fid, s = new Set(); while (c && !s.has(c)) { s.add(c); o.unshift(c); c = (FAM[c] || {}).parent_id; } return o; };

  // ---------- état ----------
  const K = "appli-patho-atlas";
  const ST = Object.assign({ zones: [], zmode: "any", zposs: false, zirr: false, nz: "", spec: [], fam: "", statut: "", fac: "", facPlus: false, q: "", tri: "imp", grp: "", sym: [], symDesc: true, symFacs: [], av: {} }, load(K, {}));
  ST.sym = (ST.sym || []).filter(i => SYM[i]); ST.symFacs = (ST.symFacs || []).filter(i => FAC[i]); if (ST.fac && !FAC[ST.fac]) ST.fac = ""; if (ST.fam && !FAM[ST.fam]) ST.fam = ""; ST.av = ST.av || {};
  const persist = () => save(K, ST);
  const rerender = () => { persist(); (AP().render || (() => { }))(); };
  const revs = p => { let n = (ST.av[p.id] || {}).n || 0; const V = AP().VUES || {}; for (const f of p.fiches || []) n += (V[f] || {}).n || 0; return n; };
  function vu(id) { const v = ST.av[id] = ST.av[id] || { n: 0, last: 0 }; if (Date.now() - v.last > 30 * 60e3) v.n++; v.last = Date.now(); persist(); }

  // ---------- petites briques ----------
  const fT = id => (AP().fTitle ? AP().fTitle(id) : id);
  const fH = id => "#/f/" + encodeURIComponent(id);
  const pH = id => "#/atlas/p/" + encodeURIComponent(id);
  const tag = (t, c = "") => `<span class="tag ${c}">${esc(t)}</span>`;
  const zchips = p => p._z.map(z => tag((z.niveau === "irradiation" ? "↯ " : z.niveau === "possible" ? "~ " : "") + (ZN[z.zone] || z.zone), "z atl-" + z.niveau)).join(" ");
  function refLink(r, tx) {
    if (!r) return "";
    const mc = /^(mdoc|cours):([A-Za-z0-9]+)(?: p(\d+))?$/.exec(r);
    if (mc) { const nm = (A.docsCours || {})[mc[1] + ":" + mc[2]] || mc[2]; const pg = mc[3] && !(mc[3] === "1" && /\.docx?$/i.test(nm)) ? ` p. ${mc[3]}` : "";
      return mc[1] === "mdoc" ? `<a href="#/mdoc/${esc(mc[2])}/${esc(mc[3] || 1)}">📗 ${esc(nm)}${pg}</a>` : `<a href="#/cdoc/${esc(mc[2])}/${esc(mc[3] || 1)}${tx ? "/" + encodeURIComponent(String(tx).replace(/[«»"]/g, " ").split(/\s+/).filter(Boolean).slice(0, 6).join(" ")) : ""}">📄 ${esc(nm)}${pg}</a>`; }
    let m = /^(msp|ortho|ortho-ch|fp|msp-cas|ortho-cas|ortho-q|ortho-a|ortho-t):([^#§]+)(?:[#§](.*))?$/.exec(r);
    if (!m) return esc(r);
    let [, k, i, a] = m; const F = AP().FBYID || {};
    // « hanche-p-boiterieRÉSUMÉ » : ancre collée sans « # »
    const mx = /^([a-z0-9-]+?)([A-ZÀ-Ý][A-ZÀ-Ý ]+)$/.exec(i); if (mx && !a) { i = mx[1]; a = mx[2]; }
    const id = k === "ortho-ch" ? "orthoch:" + i : k === "ortho-cas" ? "orthocas:" + i : k + ":" + i;
    if (k === "msp-cas") { for (const p of P) { const c = (p.casL || []).find(x => x[2] === i); if (c) return `<a href="#/cas/${esc(c[1])}/${esc(i)}">cas ${esc(casTitle(c))}</a>`; }
      for (const q of Object.values(AP().M.PATHOS || {})) { const c = (q.cas || []).find(x => x.id === i); if (c) return `<a href="#/cas/${esc(q.id)}/${esc(i)}">cas ${esc(c.titre)}</a>`; } return "cas " + esc(i); }
    if (F[id]) return `<a href="${fH(id)}">${esc(fT(id))}</a>${a ? ` › ${esc(a)}` : ""}`;
    if (F["fp:" + i]) return `<a href="${fH("fp:" + i)}">✨ ${esc(fT("fp:" + i))}</a>${a ? ` › ${esc(a)}` : ""}`;
    const lab = { "ortho-q": "question d'examen ortho", "ortho-a": "annale ortho", "ortho-t": "technique ortho", msp: "fiche MSP (neuro/respi, non reprise)" }[k] || k;
    // éléments des applis ortho / MSP sans fiche dans l'appli : ouverts par #/ox/<type>/<id>
    const AO = AP().O || {}, AM = AP().M || {}, fnd = (L, x) => (L || []).find(y => y.id === x);
    if (k === "ortho" || k === "ortho-t") { const T = (AP().TESTS) || {}, tk = Object.keys(T).find(x => (T[x].variantes || []).some(v => v.app === "ortho" && v.ref === i)); if (tk) return `<a href="#/t/${esc(tk)}">🧪 ${esc(T[tk].nom)}</a>${a ? " › " + esc(a) : ""}`; }
    const ox = k === "ortho" ? (fnd(AO.chapitres, i) ? ["ch", fnd(AO.chapitres, i).titre] : fnd(AO.techniques, i) ? ["t", fnd(AO.techniques, i).titre] : null) : k === "ortho-q" ? (fnd(AO.questions, i) ? ["q", fnd(AO.questions, i).q] : null)
      : k === "ortho-a" ? (fnd(AO.annales, i) ? ["a", fnd(AO.annales, i).q] : null) : k === "ortho-t" ? (fnd(AO.techniques, i) ? ["t", fnd(AO.techniques, i).titre] : null)
      : k === "ortho-cas" ? (fnd(AO.cas, i) ? ["cas", fnd(AO.cas, i).titre] : null) : k === "msp" ? ((AM.PATHOS || {})[i] ? ["mf", AM.PATHOS[i].court || AM.PATHOS[i].titre] : null) : null;
    if (ox) return `<a href="#/ox/${ox[0]}/${esc(i)}">${{ ch: "📘", q: "❓", a: "📝", t: "🛠️", cas: "🧑‍⚕️", mf: "📗" }[ox[0]]} ${esc(String(ox[1] || i).replace(/<[^>]+>/g, "").slice(0, 90))}</a>${a ? " › " + esc(a) : ""}`;
    if (k === "ortho" || k === "msp") { const sm = srcMiss(k + ":" + i); if (/<a /.test(sm)) return sm + (a ? " › " + esc(a) : ""); }
    return `${esc(lab)} ${esc(i)}${a ? " › " + esc(a) : ""}`;
  }
  // source absente de la table de l'atlas : on la cherche dans les sources des applis ortho (O.src) et MSP (M.SRC + LIENS.srcDocs)
  function srcMiss(k) {
    const m = /^(ortho|msp):(.+)$/.exec(k); if (!m) return esc(k);
    if (m[1] === "ortho") { const s = ((AP().O || {}).src || {})[m[2]]; if (s) return s.doc ? `<a href="#/doc/${esc(s.doc)}/${esc(s.p || 1)}">📘 ${esc(s.t || k)}</a>` : esc(s.t || k); return esc(k); }
    const s = ((AP().M || {}).SRC || {})[m[2]], md = (((AP().L || {}).srcDocs || {})[m[2]] || [])[0];
    if (md) return `<a href="#/mdoc/${esc(md)}">📗 ${esc((s && s.t) || k)}</a>`;
    return s ? esc(s.t) + (s.f ? ` <span class="atl-f">(${esc(s.f)})</span>` : "") : esc(k);
  }
  function srcLine(keys) {
    if (!keys || !keys.length) return "";
    return keys.map(k => { const s = A.sources[k]; if (!s) return srcMiss(k); const t = s.t || k;
      if (s.doc && s.p) return `<a href="#/doc/${esc(s.doc)}/${esc(s.p)}">${esc(t)}</a>`;
      // document de la bibliothèque MSP (LIENS.srcDocs) ou autre fichier de cours (même nom de fichier)
      const L = AP().L || {}, md = ((L.srcDocs || {})[k.replace(/^msp:/, "")] || [])[0], so = k.startsWith("ortho:") && ((AP().O || {}).src || {})[k.slice(6)];
      if (md) return `<a href="#/mdoc/${esc(md)}">📗 ${esc(t)}</a>`;
      if (so && so.doc) return `<a href="#/doc/${esc(so.doc)}/${esc(so.p || 1)}">📘 ${esc(t)}</a>`;
      const fn = String(s.f || "").split(/\s*›\s*|\//).pop().toLowerCase(), CI = window.CCIDX || {};
      const cc = fn && Object.keys(CI).find(c => (CI[c][1] || "").split("/").pop().toLowerCase() === fn);
      if (cc) return `<a href="#/cdoc/${cc}/1">📄 ${esc(t)}</a>`;
      return esc(t) + (s.f ? ` <span class="atl-f">(${esc(s.f)})</span>` : ""); }).join(" · ");
  }
  const casTitle = c => { try { if (c[0] === "msp") { const p = AP().M.PATHOS[c[1]]; const x = p && p.cas.find(y => y.id === c[2]); return x ? x.titre : c[2]; } return fT(c[1]); } catch { return c[2]; } };
  const casHref = c => c[0] === "msp" ? `#/cas/${encodeURIComponent(c[1])}/${encodeURIComponent(c[2])}` : fH(c[1]);
  const FREQ = { classique: "classique", souvent: "souvent", parfois: "parfois", rare: "rare", absent: "absent" };
  function items(list, opt = {}) {
    return `<ul class="atl-ul">${list.map(o => `<li>${opt.plus && o.plus ? "⭐ " : ""}${o.fo ? `<span class="tag atl-fo">${esc(o.fo)}</span> ` : ""}${esc(o.t)}${o.freq && FREQ[o.freq] ? ` ${tag(FREQ[o.freq], "atl-freq atl-" + o.freq)}` : ""}${o.ids && opt.ids ? ` <span class="atl-ids">${o.ids.map(i => { const s = (opt.ids === "f" ? FAC : SYM)[i]; return s ? `<a class="atl-mini" href="#/atlas/${opt.ids === "f" ? "fac" : "sym"}/${encodeURIComponent(i)}">${esc(s.libelle)}</a>` : ""; }).join(" ")}</span>` : ""}
      <div class="atl-ref">📚 ${refLink(o.r, o.t)}${(o.rs || []).map(x => " · " + refLink(x, o.t)).join("")}${o.pg ? ` · <a href="#/doc/${esc(o.pg[0])}/${esc(o.pg[1])}">🖼️ diapo p. ${esc(o.pg[1])}</a>` : ""}${o.s ? " · " + srcLine(o.s) : ""}</div></li>`).join("")}</ul>`;
  }
  const fold = (title, html, n, open) => html ? `<details class="card fold atl-fold"${open ? " open" : ""}><summary>${title}${n != null ? ` <span class="small">(${n})</span>` : ""}</summary>${html}</details>` : "";
  const pathRow = (p, extra = "") => `<a class="mrow atl-row" href="${pH(p.id)}">${stars(p)} <b>${esc(p.nom)}</b> <span class="small">⏱ ${tmin(p._min)}</span> ${p.statut === "mentionnee" ? tag("mentionnée", "atl-ment") : ""}<span class="small"> ${zchips(p)} · ${p.specialites.map(s => SPN[s]).join(", ")} · 📏 ${Math.round(p.taille / 100) / 10} k · 👁 ${revs(p)} · 🧑‍⚕️ ${p.nCas}${extra}</span><span class="go">›</span></a>`;
  const breadcrumb = ids => ids.map(i => `<a href="#/atlas/arbre/${encodeURIComponent(i)}">${esc((NODE(i) || {}).nom || i)}</a>`).join(" › ");
  const tabs = cur => `<div class="atl-tabs">${[["", "🗺️ Explorer"], ["prio", "🎯 Priorités"], ["sym", "🔎 Symptômes"], ["fac", "🪑 Facteurs"], ["arbre", "🌳 Arbre"], ["clusters", "🧩 Clusters"], ["rem", "⚠️ Remarques"]].map(([k, l]) => `<a class="${cur === k ? "on" : ""}" href="#/atlas${k ? "/" + k : ""}">${l}</a>`).join("")}</div>`;

  // ---------- importance de chaque pathologie dans tes cours (pour réviser par priorité) ----------
  // score = quantité d'infos + fiches + cas + fichiers de cours + pages de cours citées + tests ; temps = estimation pour la maîtriser
  const PPG = window.PPAGES || { p: {}, c: {} };
  P.forEach(p => { const pg = ((PPG.p || {})[p.id] || []).length + ((PPG.c || {})[p.id] || []).length;
    p._sc = p.taille / 1000 + 4 * (p.nFiches || 0) + 1.5 * (p.nCas || 0) + 1.5 * (p.nCours || 0) + 0.15 * pg + 0.5 * (p.tests || []).length + (p.statut === "mentionnee" ? 0 : 3);
    p._min = Math.min(120, Math.max(5, Math.round((5 + p.taille / 1500 + 2 * (p.nFiches || 0) + 0.5 * (p.nCas || 0)) / 5) * 5)); });
  P.slice().sort((a, b) => b._sc - a._sc).forEach((p, i) => { const r = i / P.length; p._imp = r < 0.05 ? 5 : r < 0.2 ? 4 : r < 0.4 ? 3 : r < 0.7 ? 2 : 1; });
  const IMPL = ["", "peu présente", "secondaire", "importante", "très importante", "incontournable"];
  const stars = p => `<span class="atl-imp" title="Importance dans tes cours : ${IMPL[p._imp]}">${"★".repeat(p._imp)}${"☆".repeat(5 - p._imp)}</span>`;
  const tmin = m => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? String(m % 60).padStart(2, "0") : ""}` : `${m} min`;
  function viewPrio() {
    const G = [5, 4, 3, 2, 1].map(l => [l, P.filter(p => p._imp === l).sort((a, b) => b._sc - a._sc)]);
    const T = {}; for (const p of P) for (const t of p.tests || []) { if (!t.nom) continue; const k = t.tid || norm(t.nom).replace(/\s*\(.*?\)\s*/g, " ").trim(); const o = T[k] = T[k] || { nom: t.nom, tid: t.tid, n: 0, ps: [] }; if (!o.ps.includes(p.id)) { o.n++; o.ps.push(p.id); } }
    const TL = Object.values(T).filter(t => t.n >= 2).sort((a, b) => b.n - a.n || norm(a.nom).localeCompare(norm(b.nom)));
    return `${tabs("prio")}<section class="card"><h2>🎯 Réviser par priorité</h2><p class="small">Les pathologies sont classées selon la place qu'elles prennent dans tes cours : quantité d'infos, nombre de fiches, de cas cliniques, de fichiers de cours et de pages qui en parlent, tests cités. Celles qui reviennent le plus sont les plus susceptibles d'être interrogées. Le temps est une estimation pour la maîtriser (de 5 min à 2 h).</p></section>
      ${G.map(([l, L]) => fold(`${"★".repeat(l)}${"☆".repeat(5 - l)} ${IMPL[l]} : ${L.length} pathologies · ⏱ ${tmin(L.reduce((a, p) => a + p._min, 0))} au total`, L.map(p => pathRow(p)).join(""), null, l >= 4)).join("")}
      ${fold(`🧪 Tests les plus cités (${TL.length} tests cités pour au moins 2 pathologies)`, `<p class="small">Nombre de pathologies de l'atlas pour lesquelles tes cours citent le test.</p>${TL.slice(0, 150).map(t => `<a class="mrow" href="${t.tid ? "#/t/" + esc(t.tid) : pH(t.ps[0])}"><b>${esc(t.nom)}</b> <span class="small">· ${t.n} pathologies : ${t.ps.slice(0, 4).map(i => esc(PB[i].nom)).join(", ")}${t.n > 4 ? "…" : ""}</span><span class="go">›</span></a>`).join("")}`, null, true)}`;
  }

  // ---------- filtre de l'explorateur ----------
  function filtered() {
    let L = P.slice();
    const zl = (p) => p._z.filter(z => z.niveau === "principale" || (ST.zposs && z.niveau === "possible") || (ST.zirr && z.niveau === "irradiation")).map(z => z.zone);
    if (ST.zones.length) L = L.filter(p => { const z = zl(p); return ST.zmode === "all" ? ST.zones.every(x => z.includes(x)) : ST.zmode === "only" ? z.length && z.every(x => ST.zones.includes(x)) : ST.zones.some(x => z.includes(x)); });
    if (ST.nz) L = L.filter(p => { const n = new Set(zl(p)).size; return ST.nz === "3" ? n >= 3 : n === +ST.nz; });
    if (ST.spec.length) L = L.filter(p => ST.spec.some(s => p.specialites.includes(s)));
    if (ST.fam) L = L.filter(p => inFam(p, ST.fam) || p.id === ST.fam);
    if (ST.statut === "fiche") L = L.filter(p => p.statut !== "mentionnee"); else if (ST.statut === "ment") L = L.filter(p => p.statut === "mentionnee");
    if (ST.fac) { const D = desc(ST.fac, FKIDS); L = L.filter(p => Object.entries(p._f).some(([i, v]) => D.has(i) && (!ST.facPlus || v.plus))); }
    if (ST.q) { const w = norm(ST.q).split(/\s+/).filter(Boolean); L = L.filter(p => w.every(x => p._n.includes(x))); }
    const S = { imp: (a, b) => b._sc - a._sc, alpha: (a, b) => norm(a.nom).localeCompare(norm(b.nom)), taille: (a, b) => b.taille - a.taille, revs: (a, b) => revs(b) - revs(a), cas: (a, b) => b.nCas - a.nCas, fiches: (a, b) => b.nFiches - a.nFiches, cours: (a, b) => (b.nCours || 0) - (a.nCours || 0), zones: (a, b) => zl(b).length - zl(a).length, peu: (a, b) => revs(a) - revs(b) }[ST.tri];
    return L.sort(S || undefined);
  }
  const famOptions = () => { const out = []; const walk = (id, d) => { const f = FAM[id]; out.push(`<option value="${f.id}" ${ST.fam === f.id ? "selected" : ""}>${"  ".repeat(d)}${d ? "└ " : ""}${esc(f.nom)}</option>`); for (const k of KIDS[id] || []) if (FAM[k]) walk(k, d + 1); }; A.familles.filter(f => !f.parent_id).forEach(f => walk(f.id, 0)); return out.join(""); };
  const facOptions = () => A.facteurs.filter(f => f.n || (FKIDS[f.id] || []).length).sort((a, b) => a.categorie.localeCompare(b.categorie) || a.libelle.localeCompare(b.libelle)).map(f => `<option value="${f.id}" ${ST.fac === f.id ? "selected" : ""}>${esc(f.categorie)} · ${esc(f.libelle)} (${f.n})</option>`).join("");

  function viewExplore() {
    const L = filtered();
    const zbtn = A.zones.map(z => `<button class="atl-chip ${ST.zones.includes(z.id) ? "on" : ""}" data-atl="zone" data-v="${z.id}">${esc(z.nom)}</button>`).join("");
    const sbtn = A.specialites.map(z => `<button class="atl-chip ${ST.spec.includes(z.id) ? "on" : ""}" data-atl="spec" data-v="${z.id}">${esc(z.nom)}</button>`).join("");
    const sel = (k, opts) => `<select data-atls="${k}">${opts.map(([v, l]) => `<option value="${v}" ${String(ST[k]) === v ? "selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
    let list;
    if (ST.grp === "zone") { const G = {}; for (const p of L) for (const z of p._z.filter(z => z.niveau === "principale")) (G[z.zone] = G[z.zone] || []).push(p); list = A.zones.filter(z => G[z.id]).map(z => fold(`${esc(z.nom)}`, G[z.id].map(p => pathRow(p)).join(""), G[z.id].length)).join(""); }
    else if (ST.grp === "spec") { const G = {}; for (const p of L) for (const s of p.specialites.length ? p.specialites : ["?"]) (G[s] = G[s] || []).push(p); list = Object.keys(G).map(s => fold(esc(SPN[s] || "Sans spécialité"), G[s].map(p => pathRow(p)).join(""), G[s].length)).join(""); }
    else if (ST.grp === "fam") { const G = {}; for (const p of L) { const r = p.lignee[0] || "?"; (G[r] = G[r] || []).push(p); } list = Object.keys(G).map(r => fold(esc((FAM[r] || {}).nom || "Autres"), G[r].map(p => pathRow(p, ` · ${breadcrumb(p.lignee.slice(1))}`)).join(""), G[r].length)).join(""); }
    else list = `<section class="card">${L.map(p => pathRow(p)).join("") || "<p>Aucune pathologie ne correspond.</p>"}</section>`;
    return `${tabs("")}<section class="card atl-filters"><h2>🗺️ Atlas des pathologies</h2>
      <p class="small">${P.length} pathologies (orthopédie, rhumatologie, traumatologie, sport, gériatrie, pédiatrie ; sans neuro ni respiratoire), dont ${P.filter(p => p.statut === "mentionnee").length} seulement mentionnées dans tes cours. Tout vient de tes applis MSP, ortho et du + de Fullphysio, avec la source de chaque ligne.</p>
      <input class="atl-q" data-atls="q" placeholder="Filtrer par nom ou synonyme…" value="${esc(ST.q)}">
      <h4>Zones du corps</h4><div class="atl-chips">${zbtn}</div>
      <div class="atl-line">Mode : ${sel("zmode", [["any", "au moins une des zones choisies"], ["all", "toutes les zones choisies"], ["only", "uniquement ces zones"]])}
        <label><input type="checkbox" data-atlc="zposs" ${ST.zposs ? "checked" : ""}> compter les zones « possibles »</label>
        <label><input type="checkbox" data-atlc="zirr" ${ST.zirr ? "checked" : ""}> compter les irradiations</label></div>
      <div class="atl-line">Nombre de zones : ${sel("nz", [["", "peu importe"], ["1", "1 seule zone"], ["2", "exactement 2"], ["3", "3 ou plus"]])}</div>
      <h4>Spécialités</h4><div class="atl-chips">${sbtn}</div>
      <div class="atl-line">Famille : <select data-atls="fam"><option value="">Toutes</option>${famOptions()}</select></div>
      <div class="atl-line">Facteur : <select data-atls="fac"><option value="">Aucun</option>${facOptions()}</select>
        <label><input type="checkbox" data-atlc="facPlus" ${ST.facPlus ? "checked" : ""}> seulement « le plus douloureux / surtout »</label></div>
      <div class="atl-line">Contenu : ${sel("statut", [["", "toutes"], ["fiche", "avec fiche, chapitre ou section"], ["ment", "seulement mentionnées"]])}
        Tri : ${sel("tri", [["imp", "importance dans tes cours"], ["alpha", "alphabétique"], ["taille", "quantité d'infos"], ["revs", "les plus revues"], ["peu", "les moins revues"], ["cas", "nombre de cas cliniques"], ["fiches", "nombre de fiches"], ["cours", "nombre de fichiers de cours"], ["zones", "nombre de zones"]])}
        Regrouper : ${sel("grp", [["", "non"], ["zone", "par zone"], ["spec", "par spécialité"], ["fam", "par grande famille"]])}</div>
      <div class="actions"><button class="sm" data-atl="reset">Effacer les filtres</button></div>
      <p class="small">Légende des zones : sans signe = siège de la lésion · ~ = peut aussi toucher cette zone · ↯ = douleur irradiée. 📏 quantité d'infos (milliers de caractères) · 👁 nombre de fois revue (fiches + atlas) · 🧑‍⚕️ cas cliniques liés.</p></section>
      <p class="small atl-count"><b>${L.length}</b> pathologie${L.length > 1 ? "s" : ""}</p>${list}`;
  }

  // ---------- fiche pathologie ----------
  function viewPatho(id) {
    const p = PB[id]; if (!p) return { title: "Atlas", html: `<div class="card">Pathologie introuvable. <a href="#/atlas">Atlas</a></div>` };
    vu(id);
    const sib = (KIDS[p.parent_id] || []).filter(x => x !== id && PB[x]);
    const kids = (KIDS[id] || []).filter(x => PB[x]);
    const famHtml = `<p>${breadcrumb(p.lignee)} › <b>${esc(p.nom)}</b></p>
      ${PB[p.parent_id] ? `<p>👪 Parent : <a href="${pH(p.parent_id)}">${esc(PB[p.parent_id].nom)}</a></p>` : ""}
      ${sib.length ? `<p>👫 Frères et sœurs : ${sib.map(x => `<a href="${pH(x)}">${esc(PB[x].nom)}</a>`).join(" · ")}</p>` : ""}
      ${kids.length ? `<p>👶 Formes / enfants : ${kids.map(x => `<a href="${pH(x)}">${esc(PB[x].nom)}</a>`).join(" · ")}</p>` : ""}
      ${(p.groupes || []).length ? `<p>🔗 Appartient aussi à : ${p.groupes.map(g => `<a href="#/atlas/arbre/${g}">${esc((FAM[g] || {}).nom || g)}</a>`).join(" · ")}</p>` : ""}`;
    const fiches = (p.fiches || []).map(f => `<a class="mrow" href="${fH(f)}">${f.startsWith("fp:") ? "✨" : f.startsWith("msp:") ? "📗" : "📘"} ${esc(fT(f))}${(p.ancres || {})[f] ? ` <span class="small">› ${p.ancres[f].map(esc).join(", ")}</span>` : ""}<span class="go">›</span></a>`).join("");
    const tests = (p.tests || []).map(t => `<li>${t.fo ? `<span class="tag atl-fo">${esc(t.fo)}</span> ` : ""}${t.tid ? `<a href="#/t/${t.tid}"><b>${esc(t.nom)}</b></a>` : `<b>${esc(t.nom)}</b>`}${t.res ? " : " + esc(t.res) : ""}<div class="atl-ref">📚 ${refLink(t.r, t.nom)}</div></li>`).join("");
    const clus = (p.clusters || []).map(c => clusterCard(CLU[c])).join("");
    const pro = (p.proches || []).map(o => `<li>${o.id ? `<a href="${pH(o.id)}">${esc(o.nom)}</a>` : esc(o.nom)} ${o.lien ? tag(o.lien, "atl-lien") : ""}${o.r ? `<div class="atl-ref">📚 ${refLink(o.r)}</div>` : ""}</li>`).join("");
    const ment = (p.mentions || []).map(o => `<li>« ${esc(o.x || "…")} »<div class="atl-ref">📚 ${refLink(o.r, o.x)}${o.p ? ` · <a href="#/doc/${esc(o.doc)}/${esc(o.p)}">🖼️ diapo p. ${esc(o.p)}</a>` : ""}</div></li>`).join("");
    const rqE = (p.remarques || []).map(i => RQ[i]).filter(isErr), rqI = (p.remarques || []).map(i => RQ[i]).filter(r => r && !isErr(r));
    const rq = rqE.map(r => remCard(r, false)).join("") + (rqI.length ? fold(`📝 Autres remarques (${rqI.length})`, rqI.map(r => remCard(r, false)).join(""), null) : "");
    const cas = (p.casL || []).map(c => `<a class="mrow" href="${casHref(c)}">🧑‍⚕️ ${esc(casTitle(c))}<span class="go">›</span></a>`).join("");
    const other = [...(p.autresRefs || []).map(r => `<li>${refLink(r)}</li>`), ...(p.docs || []).map(k => `<li>${srcLine([k])}</li>`)].join("");
    const crs = {}; for (const k of MG.concat(TF)) for (const o of p[k] || []) for (const r of [o.r, ...(o.rs || [])]) { if (!r || !/^(mdoc|cours):/.test(r)) continue; const d = r.replace(/ p\d+$/, ""); (crs[d] = crs[d] || new Set()).add(r); }
    const coursL = Object.entries(crs).sort((a, b) => b[1].size - a[1].size).map(([d, s]) => `<li>${refLink(d)} <span class="small">· ${[...s].map(x => (/ p(\d+)$/.exec(x) || [])[1]).filter(Boolean).sort((a, b) => a - b).map(n => `<a href="#/${d.startsWith("mdoc:") ? "mdoc" : "cdoc"}/${esc(d.slice(d.indexOf(":") + 1))}/${n}">p. ${n}</a>`).join(", ")}</span></li>`).join("");
    const casC = (p.casCours || []).map(o => `<li>${esc(o.t)}<div class="atl-ref">📚 ${refLink(o.r, o.t)}</div></li>`).join("");
    const F = (k, t, o) => p[k] && p[k].length ? fold(t, items(p[k], o), p[k].length) : "";
    const html = `${tabs("p")}<a class="mback" href="#/atlas">‹ Atlas</a><section class="card"><h2>${esc(p.nom)}</h2>
      ${p.synonymes.length ? `<p class="small">Aussi appelé : ${p.synonymes.map(esc).join(" · ")}</p>` : ""}
      <p>${zchips(p)}</p><p>${p.specialites.map(s => tag(SPN[s])).join(" ")} ${p.statut === "mentionnee" ? tag("seulement mentionnée dans tes cours", "atl-ment") : ""}</p>
      <p>${stars(p)} <b>${IMPL[p._imp]}</b> dans tes cours · ⏱ environ ${tmin(p._min)} pour la maîtriser · <a href="#/atlas/prio">🎯 priorités</a></p>
      <p class="small">📏 ${p.taille} caractères d'infos · ⚠️ ${rqE.length} erreur(s)/contradiction(s) · 📝 ${rqI.length} autre(s) remarque(s) · 👁 revue ${revs(p)} fois · 🧑‍⚕️ ${p.nCas} cas · 📄 ${p.nFiches} fiche(s) · 📗 ${p.nCours || 0} fichier(s) de cours</p>
      ${famHtml}</section>
      ${fold("📄 Fiches où elle est traitée", fiches, (p.fiches || []).length, true)}
      ${F("definition", "📖 Définition")}${F("epidemiologie", "👥 Épidémiologie (qui, quel âge, quelle fréquence)")}
      ${F("causes_facteurs_risque", "⚠️ Causes et facteurs de risque")}${F("mecanisme", "⚙️ Mécanisme")}
      ${F("symptomes", "🤕 Symptômes et signes", { ids: "s" })}
      ${F("aggravants", "⬆️ Ce qui aggrave", { ids: "f", plus: 1 })}${F("soulageants", "⬇️ Ce qui soulage", { ids: "f", plus: 1 })}${F("horaire_evolution", "🕒 Horaire et évolution", { ids: "f", plus: 1 })}
      ${fold("⚠️ Remarques", rq, (p.remarques || []).length, !!rqE.length)}
      ${F("drapeaux", "🚩 Drapeaux")}
      ${fold("🧪 Tests", tests ? `<ul class="atl-ul">${tests}</ul>` : "", (p.tests || []).length)}
      ${fold("🧩 Clusters et algorithmes", clus, (p.clusters || []).length, !!clus)}
      ${F("bilan", "📋 Bilan kiné (échelles, questionnaires, points à évaluer)")}
      ${F("examens_complementaires", "🩻 Examens complémentaires")}${F("diagnostic_differentiel", "🔀 Diagnostic différentiel")}${F("complications", "💥 Complications")}
      ${MG.slice(1).some(k => (p[k] || []).length) ? `<h3 class="atl-h3">🎯 Prise en charge</h3>` : ""}
      ${F("objectifs", "🎯 Objectifs")}${F("traitement_kine", "🙌 Traitement kiné")}${F("exercices", "🏋️ Exercices et dosage")}
      ${F("protocole_delais", "📅 Protocole et délais")}${F("criteres_progression", "✅ Critères de progression et de reprise")}
      ${F("precautions_ci", "⛔ Précautions et contre-indications")}${F("education", "🗣️ Éducation et conseils")}
      ${F("traitement_medical", "💊 Traitement médical et chirurgical")}${F("pronostic", "🔮 Pronostic")}
      ${fold("🧭 Pathologies proches (liens)", pro ? `<ul class="atl-ul">${pro}</ul>` : "", (p.proches || []).length)}
      ${fold("💬 Où elle est mentionnée", ment ? `<ul class="atl-ul">${ment}</ul>` : "", (p.mentions || []).length)}
      ${fold("🧑‍⚕️ Cas cliniques", cas + (casC ? `<h4>Dans tes cours, rapports et comptes rendus</h4><ul class="atl-ul">${casC}</ul>` : ""), (p.casL || []).length + (p.casCours || []).length)}
      ${fold("📗 Fichiers de cours où on en parle", coursL ? `<ul class="atl-ul">${coursL}</ul>` : "", Object.keys(crs).length)}
      ${fold("📚 Autres sources à consulter", other ? `<ul class="atl-ul">${other}</ul>` : "", null)}`;
    return { title: p.nom, html };
  }

  // ---------- clusters ----------
  function clusterCard(c) {
    if (!c) return "";
    const tl = c.tests.map((t, i) => c.testIds && c.testIds[i] ? `<a href="#/t/${c.testIds[i]}">${esc(t)}</a>` : esc(t));
    return `<div class="atl-cluster"><h4>🧩 ${esc(c.nom)} ${tag(c.type, "atl-lien")} ${c.zone ? tag(ZN[c.zone] || c.zone, "z") : ""}</h4>
      ${c.objectif ? `<p><b>But</b> : ${esc(c.objectif)}</p>` : ""}
      ${tl.length ? `<p><b>Tests</b> : ${tl.join(" · ")}</p>` : ""}
      ${c.etapes && c.etapes.length ? `<ol>${c.etapes.map(e => `<li>${esc(e)}</li>`).join("")}</ol>` : ""}
      ${c.regles.map(r => `<p class="atl-regle">📐 ${esc(r)}</p>`).join("")}
      ${c.valeurs ? `<p class="small">📊 ${esc(c.valeurs)}</p>` : ""}
      ${c.pathoIds && c.pathoIds.length ? `<p class="small">Pathologies : ${c.pathoIds.map(i => `<a href="${pH(i)}">${esc(PB[i].nom)}</a>`).join(" · ")}</p>` : ""}
      ${c.remarques ? `<p class="small">⚠️ ${esc(c.remarques)}</p>` : ""}
      <div class="atl-ref">📚 ${c.refs.map(refLink).join(" · ")}</div></div>`;
  }
  function viewClusters() {
    const G = {}; for (const c of A.clusters) (G[c.zone || "?"] = G[c.zone || "?"] || []).push(c);
    const order = A.zones.map(z => z.id).concat(["?"]);
    return `${tabs("clusters")}<section class="card"><h2>🧩 Clusters, règles de décision et algorithmes</h2><p class="small">${A.clusters.length} trouvés dans tes cours, rangés par zone. La règle d'interprétation est recopiée telle quelle ; quand deux sources ne disent pas la même chose, c'est signalé ⚠️.</p></section>
      ${order.filter(z => G[z]).map(z => fold(esc(ZN[z] || "Autres"), G[z].map(clusterCard).join(""), G[z].length, true)).join("")}`;
  }

  // ---------- arbre ----------
  function treeNode(id, depth) {
    const n = NODE(id); if (!n) return "";
    const kids = KIDS[id] || [];
    const isP = !!PB[id];
    const count = [...desc(id, KIDS)].filter(x => PB[x]).length;
    const label = isP ? `<a href="${pH(id)}">${esc(n.nom)}</a>${PB[id].statut === "mentionnee" ? " " + tag("mentionnée", "atl-ment") : ""}` : `<b>${esc(n.nom)}</b> <span class="small">(${count})</span> <a class="atl-mini" href="#/atlas/arbre/${encodeURIComponent(id)}">ouvrir</a>`;
    if (!kids.length) return `<li>${isP ? "🩺 " : "📁 "}${label}</li>`;
    return `<li><details${depth < 1 ? " open" : ""}><summary>${isP ? "🩺 " : "📁 "}${label}</summary><ul class="atl-tree">${kids.sort((a, b) => (FAM[b] ? 1 : 0) - (FAM[a] ? 1 : 0) || norm(NODE(a).nom).localeCompare(norm(NODE(b).nom))).map(k => treeNode(k, depth + 1)).join("")}</ul></details></li>`;
  }
  function viewArbre(id) {
    if (id && NODE(id)) {
      const n = NODE(id), all = P.filter(p => inFam(p, id) || p.lignee.includes(id) || p.id === id);
      const extra = (GRP[id] || []).filter(x => !PB[x].lignee.includes(id));
      return { title: n.nom, html: `${tabs("arbre")}<a class="mback" href="#/atlas/arbre">‹ Arbre complet</a><section class="card"><h2>📁 ${esc(n.nom)}</h2><p>${breadcrumb(lineageF(n.parent_id || "")).replace(/^$/, "")}</p>
        <p class="small">${all.length} pathologies au total dans cette famille (avec les sous-familles${extra.length ? ` et ${extra.length} rattachées en plus` : ""}).</p>
        <div class="actions"><button class="sm" data-atl="famExplore" data-v="${esc(id)}">🗺️ Les voir dans l'explorateur (filtrer, trier)</button></div></section>
        <section class="card"><ul class="atl-tree">${treeNode(id, 0)}</ul></section>
        ${extra.length ? fold("🔗 Rattachées aussi à cette famille", extra.map(x => pathRow(PB[x])).join(""), extra.length, true) : ""}` };
    }
    const roots = A.familles.filter(f => !f.parent_id);
    return { title: "Arbre des pathologies", html: `${tabs("arbre")}<section class="card"><h2>🌳 Arbre généalogique des pathologies</h2><p class="small">Grands-parents (grandes familles) › parents (sous-familles) › frères et sœurs. Exemple : <a href="${pH("osteome-osteoide")}">ostéome ostéoïde</a> et <a href="${pH("osteoblastome")}">ostéoblastome</a> sont frères, enfants des tumeurs osseuses bénignes, petits-enfants des néoplasies. Les groupes « transversaux » réunissent des pathologies rangées ailleurs (ex. pathologies du sportif).</p></section>
      <section class="card"><ul class="atl-tree">${roots.map(r => treeNode(r.id, 0)).join("")}</ul></section>` };
  }

  // ---------- symptômes ----------
  const symMatch = (q, list) => { const w = norm(q).split(/\s+/).filter(Boolean); if (!w.length) return []; return list.filter(s => { const n = norm(s.libelle + " " + (s.synonymes || []).join(" ")); return w.every(x => n.includes(x)); }).sort((a, b) => b.n - a.n).slice(0, 25); };
  function symResults() {
    const sel = ST.sym, facs = ST.symFacs;
    if (!sel.length && !facs.length) return "";
    const D = sel.map(s => ST.symDesc ? desc(s, SKIDS) : new Set([s]));
    const FD = facs.map(f => desc(f, FKIDS));
    const score = P.map(p => {
      const hits = D.map(d => [...d].some(i => p._s[i] && p._s[i] !== "absent"));
      const fh = FD.map(d => [...d].some(i => p._f[i]));
      return { p, n: hits.filter(Boolean).length + fh.filter(Boolean).length, hits, fh };
    }).filter(x => x.n > 0);
    const tot = sel.length + facs.length;
    const full = score.filter(x => x.n === tot).sort((a, b) => b.p.taille - a.p.taille);
    const part = score.filter(x => x.n < tot && x.n >= Math.max(1, tot - 1)).sort((a, b) => b.n - a.n);
    const miss = x => [...sel.filter((s, i) => !x.hits[i]).map(s => SYM[s].libelle), ...facs.filter((s, i) => !x.fh[i]).map(s => FAC[s].libelle)];
    return `<section class="card"><h3>✅ Pathologies qui cumulent tout (${full.length})</h3>${full.map(x => pathRow(x.p)).join("") || "<p class='small'>Aucune dans tes cours.</p>"}</section>
      ${tot > 1 ? fold(`🟠 Il en manque un (${part.length})`, part.map(x => pathRow(x.p, ` · manque : ${miss(x).map(esc).join(", ")}`)).join(""), null, false) : ""}`;
  }
  function symTree(rootIds, K, kind, depth = 0) {
    return `<ul class="atl-tree">${rootIds.map(id => { const s = (kind === "s" ? SYM : FAC)[id]; const k = K[id] || []; const n = [...desc(id, K)].reduce((a, i) => a + ((kind === "s" ? SYM : FAC)[i].n || 0), 0); if (!n) return "";
      const btn = `<button class="atl-mini" data-atl="${kind === "s" ? "addSym" : "addFac"}" data-v="${id}">+ ${esc(s.libelle)}</button> <span class="small">(${n})</span>`;
      return k.length ? `<li><details><summary>${btn}</summary>${symTree(k, K, kind, depth + 1)}</details></li>` : `<li>${btn}</li>`; }).join("")}</ul>`;
  }
  function viewSym() {
    const chip = (id, kind) => { const s = (kind === "s" ? SYM : FAC)[id]; return `<span class="atl-chip on">${esc(s.libelle)} <button class="atl-x" data-atl="${kind === "s" ? "rmSym" : "rmFac"}" data-v="${id}">✕</button></span>`; };
    const cats = {}; for (const s of A.symptomes) if (!s.parent_id) (cats[s.categorie] = cats[s.categorie] || []).push(s.id);
    const fcats = {}; for (const s of A.facteurs) if (!s.parent_id) (fcats[s.categorie] = fcats[s.categorie] || []).push(s.id);
    return `${tabs("sym")}<section class="card"><h2>🔎 Chercher par symptômes</h2>
      <p class="small">Ajoute plusieurs symptômes (et si tu veux des facteurs : position assise, nuit…) : seules les pathologies de tes cours qui les cumulent apparaissent. Les synonymes sont compris (« maux de tête » = céphalées, « fourmillements » = paresthésies…).</p>
      <input class="atl-q" id="atlSymQ" placeholder="Taper un symptôme : maux de tête, faiblesse bras, fourmillements, nuit…" autocomplete="off"><div id="atlSymSug"></div>
      <p>${ST.sym.map(i => chip(i, "s")).join(" ")} ${ST.symFacs.map(i => chip(i, "f")).join(" ")}</p>
      <label><input type="checkbox" data-atlc="symDesc" ${ST.symDesc ? "checked" : ""}> inclure les symptômes plus précis (ex. « douleur » inclut « douleur lombaire »)</label>
      ${ST.sym.length || ST.symFacs.length ? `<div class="actions"><button class="sm" data-atl="symClear">Tout effacer</button></div>` : ""}</section>
      ${symResults()}
      ${fold("📚 Tous les symptômes (catégories et sous-catégories)", Object.keys(cats).sort().map(c => fold(esc(c), symTree(cats[c], SKIDS, "s"), null, false)).join(""), A.symptomes.length)}
      ${fold("🪑 Tous les facteurs (positions, mouvements, moments…)", Object.keys(fcats).sort().map(c => fold(esc(c), symTree(fcats[c], FKIDS, "f"), null, false)).join(""), A.facteurs.length)}`;
  }
  function viewOneSym(id, kind) {
    const s = (kind === "s" ? SYM : FAC)[id]; if (!s) return `<div class="card">Introuvable.</div>`;
    const D = desc(id, kind === "s" ? SKIDS : FKIDS);
    const L = P.filter(p => [...D].some(i => kind === "s" ? p._s[i] && p._s[i] !== "absent" : p._f[i]));
    const plus = kind === "f" ? L.filter(p => [...D].some(i => p._f[i] && p._f[i].plus)) : [];
    const absent = kind === "s" ? P.filter(p => [...D].some(i => p._s[i] === "absent")) : [];
    return `${tabs(kind === "s" ? "sym" : "fac")}<section class="card"><h2>${esc(s.libelle)}</h2><p class="small">${esc(s.categorie)}${s.sous_categorie ? " › " + esc(s.sous_categorie) : ""}${s.synonymes && s.synonymes.length ? " · synonymes : " + s.synonymes.map(esc).join(", ") : ""}</p>
      <div class="actions"><button class="sm" data-atl="${kind === "s" ? "addSym" : "addFac"}" data-v="${id}" data-go="1">➕ Combiner avec d'autres symptômes</button></div></section>
      ${plus.length ? `<section class="card"><h3>⭐ « Le plus douloureux » ou « surtout » (${plus.length})</h3>${plus.map(p => pathRow(p)).join("")}</section>` : ""}
      <section class="card"><h3>${L.length} pathologie(s)</h3>${L.map(p => pathRow(p)).join("") || "<p>Aucune.</p>"}</section>
      ${absent.length ? fold(`🚫 Où tes cours disent que c'est ABSENT (${absent.length})`, absent.map(p => pathRow(p)).join(""), null) : ""}`;
  }
  function viewFac() {
    const cats = {}; for (const s of A.facteurs) (cats[s.categorie] = cats[s.categorie] || []).push(s);
    return `${tabs("fac")}<section class="card"><h2>🪑 Par facteur : positions, mouvements, moments</h2><p class="small">Exemple : « Position assise — aggrave » liste toutes les pathologies où tes cours disent que la position assise est douloureuse ; ⭐ marque celles où c'est « le plus douloureux » ou « surtout ». Ne repose que sur les phrases de tes cours : une pathologie absente ici n'est pas forcément indolore assis.</p></section>
      ${Object.keys(cats).sort().map(c => fold(esc(c), cats[c].filter(f => f.n || [...desc(f.id, FKIDS)].some(i => FAC[i].n)).sort((a, b) => b.n - a.n).map(f => `<a class="mrow" href="#/atlas/fac/${encodeURIComponent(f.id)}">${esc(f.libelle)} <span class="small">· ${P.filter(p => [...desc(f.id, FKIDS)].some(i => p._f[i])).length} pathologies</span><span class="go">›</span></a>`).join(""), null, c === "Positions")).join("")}`;
  }

  // ---------- événements ----------
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-atl]"); if (!b) return; e.preventDefault();
    const a = b.dataset.atl, v = b.dataset.v;
    const tog = (arr, x) => arr.includes(x) ? arr.filter(y => y !== x) : [...arr, x];
    if (a === "zone") ST.zones = tog(ST.zones, v);
    else if (a === "spec") ST.spec = tog(ST.spec, v);
    else if (a === "reset") Object.assign(ST, { zones: [], zmode: "any", zposs: false, zirr: false, nz: "", spec: [], fam: "", statut: "", fac: "", facPlus: false, q: "" });
    else if (a === "famExplore") { Object.assign(ST, { fam: v }); persist(); location.hash = "#/atlas"; return; }
    else if (a === "addSym") { if (!ST.sym.includes(v)) ST.sym.push(v); if (b.dataset.go || !location.hash.startsWith("#/atlas/sym")) { persist(); location.hash = "#/atlas/sym"; return; } }
    else if (a === "addFac") { if (!ST.symFacs.includes(v)) ST.symFacs.push(v); if (b.dataset.go || !location.hash.startsWith("#/atlas/sym")) { persist(); location.hash = "#/atlas/sym"; return; } }
    else if (a === "rmSym") ST.sym = ST.sym.filter(x => x !== v);
    else if (a === "rmFac") ST.symFacs = ST.symFacs.filter(x => x !== v);
    else if (a === "symClear") { ST.sym = []; ST.symFacs = []; }
    rerender();
  });
  document.addEventListener("change", e => {
    const k = e.target.dataset.atls, c = e.target.dataset.atlc;
    if (k) { ST[k] = e.target.value; rerender(); } else if (c) { ST[c] = e.target.checked; rerender(); }
  });
  let qT = 0;
  document.addEventListener("input", e => {
    if (e.target.id === "atlSymQ") {
      const q = e.target.value, box = document.getElementById("atlSymSug");
      const s = symMatch(q, A.symptomes).filter(x => x.n || [...desc(x.id, SKIDS)].some(i => SYM[i].n)), f = symMatch(q, A.facteurs).filter(x => x.n).slice(0, 8);
      box.innerHTML = q.trim().length < 2 ? "" : [...s.map(x => `<button class="atl-mini" data-atl="addSym" data-v="${x.id}">🤕 ${esc(x.libelle)} <span class="small">${esc(x.categorie)} · ${x.n}</span></button>`), ...f.map(x => `<button class="atl-mini" data-atl="addFac" data-v="${x.id}">🪑 ${esc(x.libelle)} <span class="small">${x.n}</span></button>`)].join(" ") || "<span class='small'>Rien trouvé.</span>";
    } else if (e.target.dataset && e.target.dataset.atls === "q") {
      clearTimeout(qT); const v = e.target.value; qT = setTimeout(() => { ST.q = v; persist(); const pos = e.target.selectionStart; (AP().render || (() => { }))(); const i = document.querySelector('[data-atls="q"]'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch { } } }, 350);
    }
  });

  // ---------- style ----------
  const css = `.atl-h3{margin:14px 4px 4px;font-size:1.05em}.atl-fo{background:#f3e8ff;color:#5b2a86}.atl-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.atl-tabs a{padding:6px 10px;border-radius:999px;background:#eef3f7;text-decoration:none;font-weight:700;font-size:.9em}.atl-tabs a.on{background:#2a7f8f;color:#fff}
.atl-chips{display:flex;flex-wrap:wrap;gap:6px}.atl-chip{border:1px solid #cdd8e0;background:#fff;border-radius:999px;padding:4px 10px;font-size:.88em;cursor:pointer}.atl-chip.on{background:#2a7f8f;color:#fff;border-color:#2a7f8f}
.atl-x{border:0;background:transparent;color:inherit;cursor:pointer}.atl-line{margin:8px 0;display:flex;flex-wrap:wrap;gap:8px;align-items:center}.atl-q{width:100%;box-sizing:border-box;padding:9px 12px;border-radius:10px;border:1px solid #cdd8e0;font-size:1em}
.atl-ul{padding-left:18px}.atl-ul li{margin:6px 0}.atl-ref{font-size:.78em;opacity:.75;margin-top:2px}.atl-f{opacity:.7}.atl-mini{font-size:.8em;border:1px solid #cdd8e0;border-radius:8px;padding:2px 6px;background:#f7fafc;margin:2px;cursor:pointer;text-decoration:none;display:inline-block}
.atl-ment{background:#fff3d6 !important}.atl-irradiation{opacity:.7}.atl-possible{opacity:.85}.atl-freq{font-size:.75em}.atl-absent{background:#fde2e2 !important}.atl-souvent,.atl-classique{background:#e2f5e9 !important}
.atl-cluster{border:2px solid #2a7f8f;border-radius:12px;padding:8px 12px;margin:10px 0;background:#f3fbfc}.atl-cluster h4{margin:4px 0}.atl-regle{background:#fff;border-left:4px solid #e0a100;padding:6px 8px;border-radius:6px}
.atl-tree{list-style:none;padding-left:14px;margin:4px 0}.atl-tree li{margin:3px 0}.atl-lien{background:#ece6fb !important}.atl-count{margin:6px 4px}.atl-row b{font-weight:800}.atl-rq{border-left:4px solid #e0a100;background:#fffaf0;border-radius:8px;padding:8px 10px;margin:8px 0}.atl-rq-contradiction{border-color:#c0392b;background:#fdf1f0}.atl-rq-a_verifier{border-color:#8e44ad;background:#f7f0fb}.atl-cit{margin:6px 0 6px 6px;padding-left:8px;border-left:2px solid #ccc;font-style:italic}`;
  const st = document.createElement("style"); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  // ---------- API pour app.js ----------
  window.ATLASV = {
    homeBlock() {
      const ment = P.filter(p => p.statut === "mentionnee").length;
      return `<section class="card"><h3>🗺️ Atlas des pathologies</h3><p class="small">${P.length} pathologies par zone du corps (dont ${ment} seulement mentionnées), ${A.symptomes.length} symptômes avec synonymes, ${A.facteurs.length} facteurs (assis, nuit, escaliers…), ${A.clusters.length} clusters et algorithmes, ${A.familles.length} familles.</p>
        <div class="actions"><a class="btn" href="#/atlas">🗺️ Explorer par zone</a><a class="btn" href="#/atlas/sym">🔎 Par symptômes</a><a class="btn" href="#/atlas/fac">🪑 Par facteur</a><a class="btn" href="#/atlas/arbre">🌳 Arbre</a><a class="btn" href="#/atlas/clusters">🧩 Clusters</a><a class="btn" href="#/atlas/rem">⚠️ Remarques</a></div></section>`;
    },
    search(q) {
      const w = norm(q).split(/\s+/).filter(Boolean); if (!w.length) return "";
      const pl = P.filter(p => w.every(x => p._n.includes(x))).slice(0, 15);
      const sl = symMatch(q, A.symptomes).filter(s => s.n).slice(0, 6), fl = symMatch(q, A.facteurs).filter(s => s.n).slice(0, 4);
      const cl = A.clusters.filter(c => w.every(x => norm(c.nom + " " + c.tests.join(" ")).includes(x))).slice(0, 6);
      return `${pl.length ? `<h4>🗺️ Atlas : pathologies</h4>${pl.map(p => pathRow(p)).join("")}` : ""}${sl.length || fl.length ? `<h4>🤕 Symptômes et facteurs</h4>${sl.map(s => `<a class="mrow" href="#/atlas/sym/${s.id}">${esc(s.libelle)} <span class="small">· ${s.n}</span><span class="go">›</span></a>`).join("")}${fl.map(s => `<a class="mrow" href="#/atlas/fac/${s.id}">🪑 ${esc(s.libelle)} <span class="small">· ${s.n}</span><span class="go">›</span></a>`).join("")}` : ""}${cl.length ? `<h4>🧩 Clusters</h4>${cl.map(c => `<a class="mrow" href="#/atlas/clusters">${esc(c.nom)}<span class="go">›</span></a>`).join("")}` : ""}`;
    },
    view(r) {
      const [k, id] = r;
      if (!k) return { title: "Atlas des pathologies", html: viewExplore() };
      if (k === "p") return viewPatho(id);
      if (k === "sym") return id ? { title: (SYM[id] || {}).libelle || "Symptôme", html: viewOneSym(id, "s") } : { title: "Par symptômes", html: viewSym() };
      if (k === "fac") return id ? { title: (FAC[id] || {}).libelle || "Facteur", html: viewOneSym(id, "f") } : { title: "Par facteur", html: viewFac() };
      if (k === "arbre") return viewArbre(id);
      if (k === "clusters") return { title: "Clusters et algorithmes", html: viewClusters() };
      if (k === "rem") return { title: "Remarques", html: viewRem(id) };
      if (k === "prio") return { title: "Réviser par priorité", html: viewPrio() };
      return { title: "Atlas", html: viewExplore() };
    }
  };
})();
