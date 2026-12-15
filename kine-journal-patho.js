// Appli Pathologies → journal commun (planning). À charger APRÈS app.js (et après kine-journal.js).
// Ne modifie pas app.js : il « écoute » les fonctions qcmRes (réponse à un QCM) et revDo (« Je l'ai revue aujourd'hui »).
(function () {
  if (!window.KJ) return;
  function info(fid) {
    var f = {}, a = null; fid = String(fid);
    try { f = FBYID[fid] || {}; } catch (e) {}
    try { if (fid.indexOf("atlas:") === 0) a = APB[fid.slice(6)]; } catch (e) {}
    return { l: (a && a.nom) || f.court || f.titre || fid, c: f.cell || (f.app === "ortho" || f.app === "ortho-chap" ? "otr" : "") };
  }
  if (typeof revDo === "function") {
    var revDo0 = revDo;
    revDo = function (fid) {
      var k = fid, n0 = 0, n1 = 0;
      try { k = revKey(fid); } catch (e) {}
      try { n0 = (REV[k] || []).length; } catch (e) {}
      var r = revDo0.apply(this, arguments);
      try { n1 = (REV[k] || []).length; } catch (e) {}
      var i = info(k); KJ.rev("patho", k, i.l, n1 > n0, i.c);
      return r;
    };
  }
  if (typeof qcmRes === "function") {
    var qcmRes0 = qcmRes;
    qcmRes = function (id, ok, fid) {
      var r = qcmRes0.apply(this, arguments);
      var i = fid ? info(fid) : { l: "QCM des pathologies", c: "" }; KJ.qcm("patho", fid || "patho", i.l, ok, i.c);
      return r;
    };
  }
  // Temps passé sur les pathologies, les tests et les cours
  KJ.track("patho", function (h) {
    var m = /^#\/(f|atlas\/p|t|cdoc|mdoc|doc|cas)\/([^/?]+)/.exec(h); if (!m) return null;
    var id = decodeURIComponent(m[2]), fid = m[1] === "atlas/p" ? "atlas:" + id : id, i = m[1] === "f" || m[1] === "atlas/p" ? info(fid) : null;
    return { g: (m[1] === "atlas/p" ? "f" : m[1]) + "/" + fid, l: i ? i.l : "", c: i ? i.c : "" };
  });
})();
