// ======================== Images regroupées (.bin) ========================
// Les pages et images des cours ne sont plus des milliers de petits fichiers :
//  - cours MSP : cours/pack-XX.bin + cours/pack-index.js (window.CPK)
//  - cours ortho : img-<cours>.bin + img-index.js (window.OIMG)
// Le code des applis continue d'écrire src="cours/…" ou src="oc-…" ; ce fichier les redirige vers les .bin.
(() => {
  const CN = "jadcours-v1", BINS = {}, BLK = {}, URLS = {}, TXT = {};
  const MIME = n => /\.webp$/i.test(n) ? "image/webp" : /\.png$/i.test(n) ? "image/png" : /\.gif$/i.test(n) ? "image/gif" : /\.js$/i.test(n) ? "text/javascript" : "image/jpeg";
  const ld = (src, ok) => new Promise((res, rej) => { if (ok()) return res(); const s = document.createElement("script"); s.src = src; s.onload = () => ok() ? res() : rej(new Error(src + " vide")); s.onerror = () => { s.remove(); rej(new Error(src + " introuvable")); }; document.head.appendChild(s); });
  let pC = null, pO = null, CB = "";
  // les packs peuvent être à la racine (dépôt GitHub « à plat ») ou dans cours/ (dossier sur le PC)
  const needC = () => pC || (pC = ld("pack-index.js", () => !!window.CPK).then(() => { CB = ""; }, () => ld("cours/pack-index.js", () => !!window.CPK).then(() => { CB = "cours/"; })).catch(e => { pC = null; throw e; }));
  const needO = () => pO || (pO = ld("img-index.js", () => !!window.OIMG).catch(e => { pO = null; throw e; }));
  // fichier .bin entier (cours ortho : petits fichiers, un par cours)
  const whole = url => BINS[url] || (BINS[url] = fetch(url).then(r => { if (!r.ok) throw new Error(url + " introuvable"); return r.blob(); }).catch(e => { delete BINS[url]; throw e; }));
  // morceau d'un gros .bin (cours MSP) : on ne télécharge que les octets du document voulu
  async function part(url, o, l, key) {
    let c = null;
    if (key) try { c = await caches.open(CN); const h = await c.match(key); if (h) { const b = await h.blob(); if (b.size === l) return b; } } catch {}
    let b;
    if (BINS[url]) b = (await BINS[url]).slice(o, o + l);
    else {
      const r = await fetch(url, { headers: { Range: `bytes=${o}-${o + l - 1}` } });
      if (!r.ok) throw new Error(url.split("/").pop() + " introuvable");
      if (r.status === 206) b = await r.blob();
      else { BINS[url] = Promise.resolve(r.blob()); b = (await BINS[url]).slice(o, o + l); } // serveur sans « Range » : fichier entier gardé en mémoire
    }
    if (b.size !== l) throw new Error("morceau incomplet");
    if (c && key) try { await c.put(key, new Response(b)); } catch {}
    return b;
  }
  const docBlock = id => BLK[id] || (BLK[id] = (() => { const d = CPK.d[id]; return part(CB + CPK.b[d[0]], d[1], d[2], new URL("cours/_doc/" + id + "?v=" + CPK.v, location.href).href); })().catch(e => { delete BLK[id]; throw e; }));
  // fichiers de cours #/cdoc : cc-pack-index.js (window.CCPK) + cc-pack-NN.bin ; nom = "cc/<id>/pNNN.webp" ou "cc/<id>/t.json"
  let pCC = null;
  const needCC = () => pCC || (pCC = ld("cc-pack-index.js", () => !!window.CCPK).catch(e => { pCC = null; throw e; }));
  async function ccBlob(name) {
    await needCC();
    const m = /^cc\/(c\d+)\/(?:p(\d+)\.webp|t\.json)$/.exec(name), d = m && CCPK.d[m[1]];
    const e = d && (m[2] ? d[0][+m[2] - 1] : d[1]);  // [n° de pack, début, taille]
    if (!e) throw new Error("page absente des packs");
    return (await part(CCPK.b[e[0]], e[1], e[2], new URL("cc/_p/" + name + "?v=" + CCPK.v, location.href).href)).slice(0, e[2], MIME(name));
  }
  window.ccText = id => TXT["cc/" + id] || (TXT["cc/" + id] = ccBlob("cc/" + id + "/t.json").then(b => b.text()).then(JSON.parse).catch(e => { delete TXT["cc/" + id]; throw e; }));
  window.ccHas = id => needCC().then(() => !!CCPK.d[id], () => false);
  async function blobOf(name) {
    if (/^cc\//.test(name)) return ccBlob(name);
    if (/^oc-/.test(name)) {
      await needO(); const e = OIMG[name]; if (!e) throw new Error("image inconnue");
      return (await whole("img-" + e[0] + ".bin")).slice(e[1], e[1] + e[2], MIME(name));
    }
    await needC();
    let f = CPK.f[name];
    if (!f && /\.webp$/.test(name)) { name = name.replace(/\.webp$/, ".jpg"); f = CPK.f[name]; }
    if (!f) throw new Error("image absente des cours");
    const id = name.split("/")[1], d = CPK.d[id];
    if (d && d[0] === f[0]) return (await docBlock(id)).slice(f[1] - d[1], f[1] - d[1] + f[2], MIME(name));
    return (await part(CB + CPK.b[f[0]], f[1], f[2], null)).slice(0, f[2], MIME(name));
  }
  const urlOf = name => URLS[name] || (URLS[name] = blobOf(name).then(b => URL.createObjectURL(new Blob([b], { type: MIME(name) }))).catch(e => { delete URLS[name]; throw e; }));
  // document texte (cours/<id>/doc.js rangé dans le .bin) : remplace loadPack("cours/<id>/doc")
  window.pkLoad = p => TXT[p] || (TXT[p] = blobOf(p + ".js").then(b => b.text()).then(t => { (0, eval)(t); }).catch(e => { delete TXT[p]; throw e; }));
  window.pkWants = p => /^cours\/[0-9a-f]+\/doc$/.test(p);
  const RX = /(<img\b[^>]*?)\ssrc="((?:cours\/[0-9a-f]+\/|oc-|cc\/c\d+\/)[^"]+)"/g;
  window.pkFix = html => String(html).replace(RX, (m, a, n) => `${a} data-pk="${n}"`);
  function show(el) {
    const n = el.dataset.pk; if (!n || el.getAttribute("src")) return;
    el.classList.add("pkwait");
    urlOf(n).then(u => { el.src = u; el.classList.remove("pkwait"); }).catch(err => { el.classList.remove("pkwait"); el.classList.add("pkko"); el.alt = navigator.onLine ? "Image indisponible (" + err.message + ")" : "Image indisponible hors ligne : ouvre ce document une fois avec internet."; });
  }
  const IO = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { IO.unobserve(e.target); show(e.target); } }), { rootMargin: "900px 0px" }) : null;
  window.pkHydrate = (root = document) => root.querySelectorAll("img[data-pk]:not([src])").forEach(el => { if (el.closest("details:not([open])")) return; if (IO) IO.observe(el); else show(el); });
  document.addEventListener("toggle", e => { if (e.target.open) window.pkHydrate(e.target); }, true);
  // filet de sécurité : toute image ajoutée ailleurs (fenêtres, etc.) avec src="cours/…" ou "oc-…"
  const conv = el => { const s = el.getAttribute("src"); if (s && /^(cours\/[0-9a-f]+\/|oc-|cc\/c\d+\/)/.test(s)) { el.removeAttribute("src"); el.dataset.pk = s; } };
  new MutationObserver(ms => { let any = false; for (const m of ms) for (const n of m.addedNodes) { if (n.nodeType !== 1) continue; if (n.tagName === "IMG") conv(n); else n.querySelectorAll && n.querySelectorAll("img[src]").forEach(conv); any = true; } if (any) window.pkHydrate(); }).observe(document.documentElement, { childList: true, subtree: true });
  const st = document.createElement("style");
  st.textContent = "img[data-pk]:not([src]){display:block;min-height:140px;width:100%;background:rgba(127,127,127,.12);border-radius:8px}img.pkwait{animation:pkp 1.2s ease-in-out infinite}@keyframes pkp{50%{opacity:.45}}img.pkko{min-height:0;background:none;font-size:.85em;color:#a55}details.cptxt{margin:.3em 0 1em;font-size:.9em}details.cptxt>summary{cursor:pointer;opacity:.75}details.cptxt .mtxt{padding:.5em .2em;line-height:1.45}";
  document.head.appendChild(st);
})();
