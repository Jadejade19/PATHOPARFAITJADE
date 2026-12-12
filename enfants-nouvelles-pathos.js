"use strict";
// ============================================================================
//  ENFANTS DES NOUVELLES PATHOLOGIES (appli pathologies).
//  Même recette que enfants-patho.js de l'appli d'anat (même dessin, mêmes 6 âges,
//  peluche de l'organe + matériel de rééducation), pour toute pathologie qui
//  n'avait pas encore son enfant. À charger après enfants-patho.js.
//  window.KIDS_NEW([{ key, titre, fam, old }]) → crée les enfants manquants.
// ============================================================================
(function () {
  const A = window.ANIMALS_ART, X = A && A.nx; if (!X || !X.parseKid) return;
  const FAM = {
    genou: { p: "genouP", e: ["bequilles", "elastique", "poche", "ballon", "cone"], d: "sport" }, pied: { p: "piedP", e: ["poche", "planche", "bequilles", "basket", "cone"], d: "sport" },
    epaule: { p: "epauleP", e: ["elastique", "balle", "halteres", "ballonK"], d: "sport" }, muscle: { p: "muscleP", e: ["poche", "elastique", "cone", "ballon"], d: "sport" },
    dos: { p: "colonneP", e: ["ballonK", "tapisK", "halteres", "rouleau", "elastique"], d: "cabinet" }, cou: { p: "colonneP", e: ["coussin", "rouleau", "tapisK", "elastique"], d: "cabinet" },
    hanche: { p: "bassinP", e: ["elastique", "ballonK", "bequilles", "tapisK", "rouleau", "cone"], d: "cabinet" }, os: { p: "osP", e: ["bequilles", "elastique", "poche", "ballonK"], d: "cabinet" },
    geria: { p: "coeurP", e: ["deamb", "canne", "fleurP", "livre"], d: "maison" }, bebe: { p: "teteP", e: ["coussin", "tapisK", "cubes"], d: "jeux" }, nerf: { p: "nerfP", e: ["elastique", "ballonK", "tapisK", "rouleau", "halteres"], d: "cabinet" },
  };
  const ICO = { genou: "🦵", pied: "🦶", epaule: "💪", muscle: "💪", dos: "🦴", cou: "🦴", hanche: "🦴", os: "🦴", geria: "👵", bebe: "👶", nerf: "⚡" };
  const PF = ["Lila", "Nina", "Zoé", "Inès", "Maëlle", "Romane", "Lou", "Jade", "Alba", "Iris", "Mila", "Elsa", "Capucine", "Margaux", "Suzanne", "Agathe", "Rose", "Lina", "Héloïse", "Clémence"];
  const PM = ["Tom", "Nils", "Hugo", "Léon", "Sacha", "Malo", "Élio", "Gabin", "Noé", "Basile", "Isaac", "Marius", "Timéo", "Arthur", "Lucien", "Oscar", "Achille", "Côme", "Félix", "Joseph"];
  const PF2 = ["Marie", "Rose", "Lou", "Anne", "Jeanne", "Louise", "Claire", "Fleur", "Line", "Sophie", "Lise", "Belle", "Luce", "Mai", "Neige", "Perle", "Joy", "Sol", "Paz", "Eve"];
  const PM2 = ["Louis", "Paul", "Jean", "Pierre", "Marc", "Luc", "Max", "Victor", "Jules", "Henri", "Ange", "Yves", "Léo", "René", "Remi", "Tim", "Ben", "Gus", "Sam", "Elie"];
  const USED = new Set();
  const COL = ["ff9fc0", "5fa8f0", "7fc98a", "ffd84d", "c9a0e8", "5fd0c9", "ff8f3c", "e5485a", "a8905a", "8f7bea", "2f9a8f", "ff6fa8"];
  const MO = ["pois", "etoile", "coeur", "nuage", "fleur", "vague", "raye", "vichy"];
  const HSF = ["queue", "couettes", "boucle", "carre", "nattes", "long", "afro", "ondule", "chignon"], HSM = ["court", "epis", "meche", "boucle", "rond", "houppe", "cote", "afro", "degrade"];
  const HCS = ["br", "ch", "no", "bl", "ro", "ve"], EYS = ["m", "v", "b", "n", "g"];
  const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  window.KIDS_NEW = list => {
    const out = [];
    list.forEach(({ key, titre, fam, old }) => {
      if (A.PATHO_BY[key]) return;
      const i = hash(key) % 997, F = FAM[fam] || FAM.os, g = i % 2 ? "m" : "f", name = (g === "f" ? PF : PM)[i % 20];
      const c1 = COL[i % COL.length], c2 = COL[(i * 5 + 3) % COL.length], mo = MO[i % MO.length];
      const e1 = F.e[i % F.e.length], e2 = F.e[(i + 1) % F.e.length], e3 = F.e[(i + 2) % F.e.length], p = F.p;
      const sk = String(i % 6), hc = old ? "c9c9d1" : HCS[i % HCS.length], hs = old ? (g === "f" ? "chignon" : "court") : (g === "f" ? HSF : HSM)[i % 9], ey = EYS[i % EYS.length];
      const lun = old ? " lun=3a3550" : "", gil = old ? ` coat=gilet/${c2}` : "";
      const st = [
        `@pj/${c1}/fff mo=${mo} pose0=${["nounours", "tete", "applaudit", "pieds"][i % 4]} o:${p}:S`,
        `@pj/${c1}/fff o:${p}:S`,
        `@robe/${c1}/fff${lun} pose=bras o:${e1}:S`.replace("@robe", g === "f" ? "@robe" : "@short"),
        `@tee/fff/${c1}${lun}${gil} pose=tient o:${e2}:V o:${p}:S`,
        `@tee/fff/${c2} dessin=nxm${lun}${gil} pose=leve o:${e3}:S o:${p}:G`,
        (g === "f" && i % 3 === 0 ? `@robe/${c2}/fff mo=${mo}${lun} coat=medaille/` : `@patte/fff/${c2} c3=${c2} dessin=nxm${lun} coat=medaille/`) + ` pose=${["victoire", "coucou", "hanche", "ouvert", "tient"][i % 5]} o:${p}:S etoiles`,
      ];
      // les prénoms doivent être uniques : prénom seul, sinon prénom composé (400 possibilités par genre)
      const P = g === "f" ? PF : PM, P2 = g === "f" ? PF2 : PM2; let k = null;
      for (let t = -1; t < 400 && !k; t++) { const nm = t < 0 ? name : P[(i + t) % 20] + "-" + P2[(Math.floor(t / 20) + i) % 20]; if (USED.has(nm)) continue; USED.add(nm); k = X.parseKid([nm, g, sk, hc, hs, ey, "", `représente « ${titre} » (appli pathologies).`, ...st].join("|"), 9000 + i); }
      if (!k) return;
      k.id = "patho-" + key.replace(":", "-"); k.theme = "patho"; const [app, pid] = key.split(":");
      k.patho = { app, pid, titre, fam, decor: F.d, ico: ICO[fam] || "🦴", old: !!old, nouveau: true }; out.push(k);
    });
    if (out.length) { A.addKids(out); out.forEach(k => { const x = A.byId[k.id]; if (x) { A.PATHO_KIDS.push(x); A.PATHO_BY[x.patho.app + ":" + x.patho.pid] = x; } }); }
    return out.length;
  };
})();
