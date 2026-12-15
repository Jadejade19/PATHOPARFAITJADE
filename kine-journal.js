"use strict";
// Journal commun des applis kiné (anat, ortho, MSP, pathologies) : ce que tu fais et à quelle heure.
// Toutes les applis sont sur jadejade19.github.io : elles partagent le même stockage, et le planning lit ce journal.
// Clé « kine_journal » : liste d'entrées { t: début (ms), t2: fin (ms), a: appli, k: type, g: identifiant, l: libellé, n, ok, d: secondes }.
//   k = "qcm"  : une série de QCM (les réponses à moins de 10 min d'intervalle sur le même sujet sont regroupées)
//   k = "page" : une page lue (cours, fiche, test…), avec le temps passé dessus (seulement le temps actif)
//   k = "rev"  : « Je l'ai revue aujourd'hui » (enfants de l'appli Pathologies)
// Le journal ne touche à rien d'autre : XP, croquettes, enfants et animaux restent gérés par chaque appli.
(function () {
  if (window.KJ) return;
  const K = "kine_journal", MAXN = 8000, MAXAGE = 400 * 864e5, GAP = 10 * 60e3;
  const load = () => { try { const v = JSON.parse(localStorage.getItem(K)); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  function store(L) {
    const lim = Date.now() - MAXAGE; L = L.filter(e => e && e.t > lim); if (L.length > MAXN) L = L.slice(-MAXN);
    for (let i = 0; i < 3; i++) { try { localStorage.setItem(K, JSON.stringify(L)); return; } catch (e) { L = L.slice(Math.floor(L.length / 2)); } }
  }
  const clean = s => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, 90);
  // Une réponse à un QCM : a = appli, g = sujet (fiche, chapitre…), l = libellé lisible, ok = bonne réponse ?
  function qcm(a, g, l, ok, c) {
    try {
      const L = load(), now = Date.now(); g = clean(g || a); let e = null;
      for (let i = L.length - 1; i >= 0 && i >= L.length - 12; i--) { const x = L[i]; if (x.k === "qcm" && x.a === a && x.g === g && now - x.t2 < GAP) { e = x; break; } }
      if (!e) { e = { t: now, t2: now, a, k: "qcm", g, l: clean(l || g), n: 0, ok: 0 }; if (c) e.c = c; L.push(e); }
      e.n++; if (ok) e.ok++; e.t2 = now; store(L);
    } catch (e) {}
  }
  // « Je l'ai revue aujourd'hui » (fait = true) ou son annulation (fait = false)
  function rev(a, g, l, fait, c) {
    try {
      const L = load(), now = Date.now(), d0 = new Date(); d0.setHours(0, 0, 0, 0); g = clean(g);
      if (fait) { const e = { t: now, t2: now, a, k: "rev", g, l: clean(l || g) }; if (c) e.c = c; L.push(e); }
      else for (let i = L.length - 1; i >= 0; i--) { const x = L[i]; if (x.k === "rev" && x.a === a && x.g === g && x.t >= +d0) { L.splice(i, 1); break; } }
      store(L);
    } catch (e) {}
  }
  // Temps passé sur une page : on ne compte que le temps actif (appli visible + un geste dans les 3 dernières minutes).
  let cur = null, lastAct = Date.now(), lastTick = Date.now(), match = null, app = "";
  const act = () => { lastAct = Date.now(); };
  ["pointerdown", "keydown", "wheel", "touchstart", "scroll"].forEach(ev => addEventListener(ev, act, { passive: true, capture: true }));
  function tick() {
    const now = Date.now();
    if (cur && !document.hidden && now - lastAct < 180e3) cur.ms += Math.min(now - lastTick, 30e3);
    lastTick = now;
  }
  function flush() {
    tick(); const c = cur; cur = null; if (!c || c.ms < 30e3) return;
    try {
      const L = load(), now = Date.now(), lab = clean(c.l || c.g);
      const prev = L.slice(-10).reverse().find(x => x.k === "page" && x.a === c.a && x.g === c.g && now - x.t2 < GAP);
      if (prev) { prev.d = (prev.d || 0) + Math.round(c.ms / 1000); prev.t2 = now; if (lab && lab !== prev.g) prev.l = lab; }
      else { const e = { t: c.t, t2: now, a: c.a, k: "page", g: c.g, l: lab, d: Math.round(c.ms / 1000) }; if (c.c) e.c = c.c; L.push(e); }
      store(L);
    } catch (e) {}
  }
  function check() {
    const h = location.hash || "", m = match ? match(h) : null, g = m && clean(m.g);
    if (cur && cur.g === g) return;
    flush(); lastTick = Date.now();
    if (m && g) { cur = { t: Date.now(), a: app, g, l: m.l || "", c: m.c || "", ms: 0 }; setTimeout(() => { if (cur && cur.g === g && !m.l) { const el = document.querySelector("#app h2") || document.querySelector("#title"); if (el) cur.l = el.textContent; } }, 600); }
  }
  // fn(hash) → { g: identifiant de la page, l?: libellé, c?: matière } ou null si la page ne compte pas
  function track(a, fn) { app = a; match = fn; addEventListener("hashchange", check); setTimeout(check, 400); }
  setInterval(tick, 10e3);
  document.addEventListener("visibilitychange", () => { if (document.hidden) { tick(); flush(); } else { lastTick = Date.now(); act(); setTimeout(check, 50); } });
  addEventListener("pagehide", flush);
  window.KJ = { qcm, rev, track, load };
})();
