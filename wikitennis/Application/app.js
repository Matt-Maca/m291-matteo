// Tennispedia — accueil, favoris, profil et match : tout vient de data.json
const SVG_NS = "http://www.w3.org/2000/svg";
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);

const conteneur = document.getElementById("liste");
const contenu = document.getElementById("contenu");
const zoneAucun = document.getElementById("aucun");
const champRecherche = document.getElementById("recherche");
const navOnglets = document.getElementById("onglets");
let zoneEtat = document.getElementById("etat");
if (!zoneEtat) {
  zoneEtat = document.createElement("p");
  zoneEtat.id = "etat";
  zoneEtat.setAttribute("role", "status");
  (conteneur || contenu || document.body).before(zoneEtat);
}

const CHEMIN_COEUR =
  "M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z";

let tousLesJoueurs = [];
let donneesChargees = false;
const favoris = new Set(lireFavoris());

/* ---------- Utilitaires ---------- */

function lireFavoris() {
  try {
    return JSON.parse(localStorage.getItem("favoris")) || [];
  } catch (e) {
    return [];
  }
}

function sauverFavoris() {
  try {
    localStorage.setItem("favoris", JSON.stringify([...favoris]));
  } catch (e) {
    // stockage indisponible : les favoris restent valables pour cette visite
  }
}

function lirePerso() {
  try {
    const liste = JSON.parse(localStorage.getItem("joueursPerso"));
    return Array.isArray(liste) ? liste : [];
  } catch (e) {
    return [];
  }
}

function sauverPerso(liste) {
  try {
    localStorage.setItem("joueursPerso", JSON.stringify(liste));
    return true;
  } catch (e) {
    return false;
  }
}

function basculerFavori(id) {
  if (favoris.has(id)) favoris.delete(id);
  else favoris.add(id);
  sauverFavoris();
}

function normaliser(texte) {
  return texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function el(tag, classe, texte) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte !== undefined) e.textContent = texte;
  return e;
}

function creerIcone(chemins) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "icone");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  for (const d of chemins) {
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("d", d);
    svg.appendChild(p);
  }
  return svg;
}

function afficherErreur(message) {
  zoneEtat.textContent = message;
  const cible = conteneur || contenu;
  if (cible) cible.replaceChildren();
}

function afficherSqueletes(nombre) {
  const cible = conteneur || contenu;
  if (!cible) return;
  const blocs = [];
  for (let i = 0; i < nombre; i++) {
    const bloc = el(conteneur ? "li" : "div", "squelette");
    bloc.setAttribute("aria-hidden", "true");
    blocs.push(bloc);
  }
  cible.replaceChildren(...blocs);
}

/* ---------- Onglets ---------- */

function creerOnglet(libelle, href, actif, chemins) {
  const a = document.createElement("a");
  a.href = href;
  if (actif) a.setAttribute("aria-current", "page");
  a.append(creerIcone(chemins), el("span", "", libelle));
  return a;
}

function creerMarque() {
  // logo affiché dans la barre latérale (ordinateur) ; masqué sur téléphone
  const a = el("a", "marque");
  a.href = "index.html";
  a.setAttribute("aria-label", "Tennispedia, accueil");
  const texte = el("span", "marque-texte", "Tennis");
  texte.append(el("span", "", "pedia"));
  a.append(el("span", "point"), texte);
  return a;
}

function afficherOnglets() {
  navOnglets.replaceChildren(
    creerMarque(),
    creerOnglet("Accueil", "index.html", page === "accueil", ["M3 11l9-8 9 8", "M5 10v10h14V10"]),
    creerOnglet("Favoris", "favori.html", page === "favoris", [CHEMIN_COEUR])
  );
}

/* ---------- Liste (accueil et favoris) ---------- */

function creerCarte(joueur, position) {
  const ligne = el("li", "ligne");
  ligne.append(el("span", "rang", position));

  const lien = el("a", "lien");
  lien.href = "joueur.html?id=" + encodeURIComponent(joueur.id);
  const avatar = el("span", "avatar avatar--" + joueur.teinte, joueur.initiales);
  const bloc = el("div", "grow");
  bloc.append(el("h3", "", joueur.nom), el("p", "commune", joueur.pays));
  lien.append(avatar, bloc);

  const favori = el("button", "favori");
  favori.type = "button";
  favori.setAttribute("aria-pressed", favoris.has(joueur.id) ? "true" : "false");
  favori.setAttribute("aria-label", "Ajouter " + joueur.nom + " aux favoris");
  favori.appendChild(creerIcone([CHEMIN_COEUR]));
  favori.addEventListener("click", () => {
    basculerFavori(joueur.id);
    favori.setAttribute("aria-pressed", favoris.has(joueur.id) ? "true" : "false");
    if (page === "favoris") afficherListe();
  });

  ligne.append(lien, favori);
  return ligne;
}

const FILTRES_PAR_DEFAUT = {
  circuit: "", main: "", pays: "", surface: "", statut: "", titres: "0", tri: "popularite",
};
const filtres = { ...FILTRES_PAR_DEFAUT };

const titresDe = (j) => Number(j.carriere.titres) || 0;

function passeFiltres(j) {
  if (filtres.circuit && (j.feminin ? "wta" : "atp") !== filtres.circuit) return false;
  if (filtres.main && (/^gauch/i.test(j.main) ? "gaucher" : "droitier") !== filtres.main) return false;
  if (filtres.pays && j.pays !== filtres.pays) return false;
  if (filtres.surface && j.surface !== filtres.surface) return false;
  if (filtres.statut && (j.perso ? "perso" : j.rang > 0 ? "classe" : "legende") !== filtres.statut) return false;
  if (titresDe(j) < Number(filtres.titres)) return false;
  return true;
}

const COMPARATEURS = {
  classement: (a, b) => (a.rang || 9999) - (b.rang || 9999),
  titres: (a, b) => titresDe(b) - titresDe(a),
  victoires: (a, b) => (b.victoiresPct || 0) - (a.victoiresPct || 0),
  age: (a, b) => a.age - b.age,
  nom: (a, b) => a.nom.localeCompare(b.nom, "fr"),
};

function afficherListe() {
  const terme = champRecherche ? normaliser(champRecherche.value.trim()) : "";
  const seulementFavoris = page === "favoris";
  let visibles = tousLesJoueurs.filter((j) => {
    const correspond = normaliser(j.nom + " " + j.pays).includes(terme);
    return correspond && (!seulementFavoris || favoris.has(j.id)) && passeFiltres(j);
  });

  // sans tri choisi, on garde le numéro de popularité d'origine
  const trie = COMPARATEURS[filtres.tri];
  if (trie) visibles.sort(trie);

  conteneur.replaceChildren(
    ...visibles.map((j, i) => creerCarte(j, trie ? i + 1 : tousLesJoueurs.indexOf(j) + 1))
  );
  zoneAucun.hidden = visibles.length > 0;
  if (page === "accueil") {
    zoneAucun.textContent = "Aucun joueur ne correspond à votre recherche ou à vos filtres.";
  }
  zoneEtat.textContent = visibles.length + (visibles.length > 1 ? " joueurs" : " joueur");
  majBoutonFiltres(visibles.length);
}

/* ---------- Profil ---------- */

function creerStat(chemins, valeur, libelle, enHtml) {
  const stat = el("div", "stat");
  const icone = el("div", "stat-icone");
  icone.appendChild(creerIcone(chemins));
  const val = el("div", "stat-valeur" + (enHtml ? " stat-valeur--texte" : ""));
  const fort = document.createElement("strong");
  // meilleurRang contient <sup> : texte de notre propre data.json
  if (enHtml) fort.innerHTML = valeur;
  else fort.textContent = valeur;
  val.append(fort, el("small", "", libelle));
  stat.append(icone, val);
  return stat;
}

function afficherProfil(joueur) {
  document.title = "Tennispedia · " + joueur.nom;

  const identite = el("div", "identite");
  identite.append(el("span", "avatar avatar--grand avatar--" + joueur.teinte, joueur.initiales));
  const titre = el("div", "grow");
  titre.append(
    el("h1", "", joueur.nom),
    el("p", "commune", joueur.pays + " · " + joueur.age + " ans · " + joueur.main)
  );
  identite.append(titre);

  const zoneCta = el("div", "zone-cta");
  const cta = el("button", "cta");
  cta.type = "button";
  cta.append(creerIcone([CHEMIN_COEUR]));
  const texteCta = el("span");
  cta.append(texteCta);
  const majCta = () => {
    const actif = favoris.has(joueur.id);
    cta.classList.toggle("cta--actif", actif);
    cta.setAttribute("aria-pressed", actif ? "true" : "false");
    texteCta.textContent = actif ? "Dans mes favoris" : "Ajouter aux favoris";
  };
  cta.addEventListener("click", () => {
    basculerFavori(joueur.id);
    majCta();
  });
  majCta();
  zoneCta.append(cta);

  // un joueur ajouté par la personne peut être supprimé
  if (joueur.perso) {
    const supprimer = el("button", "btn-secondaire", "Supprimer ce joueur");
    supprimer.type = "button";
    supprimer.addEventListener("click", () => {
      sauverPerso(lirePerso().filter((j) => j.id !== joueur.id));
      favoris.delete(joueur.id);
      sauverFavoris();
      location.href = "index.html";
    });
    zoneCta.append(supprimer);
  }

  const sections = [identite];

  if (joueur.rang > 0) {
    const hero = el("div", "hero");
    hero.append(
      el("p", "hero-etiquette", joueur.feminin ? "Classement WTA" : "Classement ATP"),
      el("p", "hero-score", "N° " + joueur.rang),
      el("p", "hero-titre", joueur.nom)
    );
    sections.push(hero);
  }

  sections.push(zoneCta);

  sections.push(el("h2", "etiquette", "À propos"), el("p", "bref", joueur.resume));
  // tout ce qui précède va dans la colonne de gauche (version ordinateur)
  const finColonneGauche = sections.length;

  const c = joueur.carriere;
  const carriere = el("div", "carriere");
  carriere.append(
    creerStat(["M8 21h8", "M12 17v4", "M7 4h10v5a5 5 0 0 1-10 0z"], String(c.titres), "Titres"),
    creerStat(["M5 21V4", "M5 4h13l-3 4 3 4H5"], String(c.finales), "Finales"),
    creerStat(["M3 17l6-6 4 4 8-8"], c.meilleurRang, "Meilleur rang", true)
  );
  sections.push(el("h2", "etiquette", "Carrière"), carriere);

  if (joueur.surface) {
    const stats = el("dl");
    for (const [libelle, valeur] of [
      ["Surface fétiche", joueur.surface],
      ["Victoires en carrière", joueur.victoiresPct + " %"],
    ]) {
      const ligne = el("div", "detail");
      ligne.append(el("dt", "", libelle), el("dd", "", valeur));
      stats.append(ligne);
    }
    sections.push(el("h2", "etiquette", "Statistiques"), stats);
  }

  sections.push(el("h2", "etiquette", "Palmarès"));
  if (joueur.trophees.length === 0) {
    sections.push(el("p", "vide", "Pas encore de grand titre."));
  } else {
    const liste = el("ul", "trophees");
    for (const t of joueur.trophees) {
      const li = el("li");
      li.appendChild(creerIcone(["M8 21h8", "M12 17v4", "M7 4h10v5a5 5 0 0 1-10 0z"]));
      const bloc = el("div", "grow");
      bloc.append(el("strong", "", t.titre), el("span", "", t.detail));
      li.append(bloc);
      if (t.nombre > 1) li.append(el("span", "badge", "× " + t.nombre));
      liste.append(li);
    }
    sections.push(liste);
  }

  sections.push(el("h2", "etiquette", "Derniers matchs"));
  if (joueur.derniersMatchs.length === 0) {
    sections.push(el("p", "vide", "Aucun match récent."));
  } else {
    const matchs = el("div");
    joueur.derniersMatchs.forEach((m, i) => {
      const ligne = el("a", "match-ligne");
      ligne.href =
        "match.html?joueur=" + encodeURIComponent(joueur.id) + "&m=" + i;
      ligne.append(el("span", "resultat " + (m.victoire ? "resultat--v" : "resultat--d"), m.victoire ? "V" : "D"));
      const bloc = el("div", "grow");
      bloc.append(el("strong", "", "vs " + m.adversaire), el("span", "", m.infos));
      ligne.append(bloc, el("span", "match-score", m.score));
      matchs.append(ligne);
    });
    sections.push(matchs);
  }

  // Deux colonnes sur ordinateur ; sur téléphone elles disparaissent (display: contents)
  const gauche = el("div", "profil-col profil-col--gauche");
  gauche.append(...sections.slice(0, finColonneGauche));
  const droite = el("div", "profil-col");
  droite.append(...sections.slice(finColonneGauche));
  const profil = el("div", "profil");
  profil.append(gauche, droite);

  contenu.replaceChildren(profil);
  zoneEtat.textContent = "";
}

/* ---------- Match ---------- */

function afficherMatch(joueur, match) {
  document.title = "Tennispedia · " + joueur.nom + " vs " + match.adversaire;
  const retour = document.getElementById("retour");
  if (retour) retour.href = "joueur.html?id=" + encodeURIComponent(joueur.id);

  const hero = el("div", "hero");
  hero.append(
    el("p", "hero-etiquette", match.victoire ? "Victoire" : "Défaite"),
    el("p", "hero-score", match.score),
    el("p", "hero-titre", joueur.nom + " vs " + match.adversaire),
    el("p", "hero-detail", match.infos)
  );

  const sets = el("div", "sets");
  match.score.split(",").forEach((s, i) => {
    const set = el("div", "set");
    set.append(el("span", "", "Set " + (i + 1)), el("strong", "", s.trim()));
    sets.append(set);
  });

  const [tournoi, tour, date, surface] = match.infos.split(" · ");
  const lignes = [
    ["Tournoi", tournoi],
    ["Tour", tour],
    ["Date", date],
    ["Surface", surface],
  ].filter(([, v]) => v);
  const details = el("dl");
  for (const [libelle, valeur] of lignes) {
    const ligne = el("div", "detail");
    ligne.append(el("dt", "", libelle), el("dd", "", valeur));
    details.append(ligne);
  }

  contenu.replaceChildren(
    hero,
    el("h2", "etiquette", "Score par set"),
    sets,
    el("h2", "etiquette", "Détails"),
    details
  );
  zoneEtat.textContent = "";
}

/* ---------- Démarrage ---------- */

afficherOnglets();

if (champRecherche) {
  champRecherche.addEventListener("input", () => tousLesJoueurs.length && afficherListe());
  const formulaire = champRecherche.closest("form");
  if (formulaire) formulaire.addEventListener("submit", (e) => e.preventDefault());
}

zoneEtat.textContent = "Chargement…";
afficherSqueletes(conteneur ? 6 : 3);

fetch("data.json")
  .then((reponse) => {
    if (!reponse.ok) throw new Error("Code " + reponse.status);
    return reponse.json();
  })
  .then((donnees) => {
    tousLesJoueurs = donnees.concat(lirePerso());
    donneesChargees = true;
    // sur ordinateur les filtres sont toujours visibles : on remplit les pays tout de suite
    if (document.getElementById("f-pays")) remplirPays();

    if (page === "accueil" || page === "favoris") {
      if (tousLesJoueurs.length === 0) {
        afficherErreur("Aucun joueur à afficher pour le moment.");
        return;
      }
      afficherListe();
      return;
    }

    const id = params.get("id") || params.get("joueur");
    const joueur = tousLesJoueurs.find((j) => j.id === id);
    if (!joueur) {
      afficherErreur("Joueur introuvable.");
      return;
    }

    if (page === "profil") {
      afficherProfil(joueur);
    } else if (page === "match") {
      const match = joueur.derniersMatchs[Number(params.get("m"))];
      if (!match) {
        afficherErreur("Match introuvable.");
        return;
      }
      afficherMatch(joueur, match);
    }
  })
  .catch((erreur) => {
    console.error(erreur);
    afficherErreur("Impossible de charger les données. Réessayez plus tard.");
  });

/* ---------- Filtres (accueil) ---------- */

const fenetreFiltres = document.getElementById("fenetre-filtres");
const formulaireFiltres = document.getElementById("filtres");
const boutonFiltres = document.getElementById("ouvrir-filtres");
const badgeFiltres = document.getElementById("badge-filtres");
const boutonVoir = document.getElementById("fermer-filtres");

function nombreFiltresActifs() {
  return Object.keys(FILTRES_PAR_DEFAUT).filter((k) => filtres[k] !== FILTRES_PAR_DEFAUT[k]).length;
}

function majBoutonFiltres(nombre) {
  if (!boutonFiltres) return;
  const actifs = nombreFiltresActifs();
  badgeFiltres.hidden = actifs === 0;
  badgeFiltres.textContent = actifs;
  boutonFiltres.classList.toggle("btn-filtre--actif", actifs > 0);
  boutonVoir.textContent = "Voir " + nombre + (nombre > 1 ? " joueurs" : " joueur");
}

function remplirPays() {
  const select = document.getElementById("f-pays");
  const pays = [...new Set(tousLesJoueurs.map((j) => j.pays))].sort((a, b) => a.localeCompare(b, "fr"));
  for (const p of pays) {
    const option = document.createElement("option");
    option.value = p;
    option.textContent = p;
    select.append(option);
  }
}

/* ---------- Listes déroulantes des filtres (aux couleurs du site) ----------
   Le <select> natif reste dans la page (caché) : c'est lui qui garde la valeur,
   donc le reste du code (change, reset) n'a pas à changer. */

const fermeursListes = new Set();
let listeOuverte = false;

function fermerListes() {
  fermeursListes.forEach((fermer) => fermer());
}

function creerListeDeroulante(select) {
  const racine = el("div", "liste-deroulante");
  const bouton = el("button", "liste-bouton");
  bouton.type = "button";
  bouton.id = select.id + "-bouton";
  bouton.setAttribute("role", "combobox");
  bouton.setAttribute("aria-haspopup", "listbox");
  bouton.setAttribute("aria-expanded", "false");
  const texte = el("span", "liste-texte");
  bouton.append(texte, creerIcone(["m6 9 6 6 6-6"]));

  const liste = el("ul", "liste-options");
  liste.id = select.id + "-liste";
  liste.setAttribute("role", "listbox");
  liste.hidden = true;
  bouton.setAttribute("aria-controls", liste.id);

  // le label pointe maintenant vers le bouton visible
  const label = document.querySelector('label[for="' + select.id + '"]');
  if (label) label.htmlFor = bouton.id;

  select.classList.add("select-natif");
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");
  select.replaceWith(racine);
  racine.append(select, bouton, liste);

  let actif = 0;
  let saisie = "";
  let minuteur;

  function majTexte() {
    const option = select.options[select.selectedIndex];
    texte.textContent = option ? option.textContent : "";
    bouton.classList.toggle("liste-bouton--actif", select.selectedIndex > 0);
  }

  function marquerActif(index, defiler) {
    const items = liste.children;
    if (!items.length) return;
    actif = Math.max(0, Math.min(items.length - 1, index));
    for (const [i, li] of [...items].entries()) {
      li.classList.toggle("liste-option--actif", i === actif);
    }
    bouton.setAttribute("aria-activedescendant", items[actif].id);
    if (defiler) {
      const li = items[actif];
      if (li.offsetTop < liste.scrollTop) liste.scrollTop = li.offsetTop - 6;
      else if (li.offsetTop + li.offsetHeight > liste.scrollTop + liste.clientHeight) {
        liste.scrollTop = li.offsetTop + li.offsetHeight - liste.clientHeight + 6;
      }
    }
  }

  function fermer() {
    if (liste.hidden) return;
    liste.hidden = true;
    bouton.setAttribute("aria-expanded", "false");
    bouton.removeAttribute("aria-activedescendant");
    listeOuverte = false;
  }

  function ouvrir() {
    fermerListes();
    // les options sont relues à chaque ouverture (les pays arrivent après le fetch)
    liste.replaceChildren(
      ...[...select.options].map((option, i) => {
        const li = el("li", "liste-option", option.textContent);
        li.id = liste.id + "-" + i;
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", i === select.selectedIndex ? "true" : "false");
        return li;
      })
    );
    liste.hidden = false;
    bouton.setAttribute("aria-expanded", "true");
    listeOuverte = true;

    // placement : sous le bouton, ou au-dessus s'il manque de la place
    const r = bouton.getBoundingClientRect();
    liste.style.width = r.width + "px";
    liste.style.left = r.left + "px";
    liste.style.maxHeight = "280px";
    const dessous = window.innerHeight - r.bottom - 12;
    const dessus = r.top - 12;
    // on ouvre vers le haut seulement s'il reste moins de 200 px en dessous
    if (liste.offsetHeight > dessous && dessous < 200 && dessus > dessous) {
      liste.style.maxHeight = Math.min(280, dessus) + "px";
      liste.style.top = r.top - liste.offsetHeight - 6 + "px";
    } else {
      liste.style.maxHeight = Math.min(280, dessous) + "px";
      liste.style.top = r.bottom + 6 + "px";
    }
    marquerActif(select.selectedIndex, false);
    const choisi = liste.children[select.selectedIndex];
    if (choisi) liste.scrollTop = choisi.offsetTop - liste.clientHeight / 2 + choisi.offsetHeight / 2;
  }

  function choisir(index) {
    if (index !== select.selectedIndex) {
      select.selectedIndex = index;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    majTexte();
    fermer();
    bouton.focus();
  }

  bouton.addEventListener("click", () => (liste.hidden ? ouvrir() : fermer()));

  liste.addEventListener("click", (e) => {
    const li = e.target.closest(".liste-option");
    if (li) choisir([...liste.children].indexOf(li));
  });

  liste.addEventListener("mousemove", (e) => {
    const li = e.target.closest(".liste-option");
    if (li) marquerActif([...liste.children].indexOf(li), false);
  });

  bouton.addEventListener("keydown", (e) => {
    const ferme = liste.hidden;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (ferme) ouvrir();
      else marquerActif(actif + (e.key === "ArrowDown" ? 1 : -1), true);
    } else if (e.key === "Home" || e.key === "End") {
      if (!ferme) {
        e.preventDefault();
        marquerActif(e.key === "Home" ? 0 : liste.children.length - 1, true);
      }
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (ferme) ouvrir();
      else choisir(actif);
    } else if (e.key === "Escape") {
      if (!ferme) {
        e.preventDefault();
        e.stopPropagation();
        fermer();
      }
    } else if (e.key === "Tab") {
      fermer();
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      // taper une lettre : saute à la première option qui commence par elle
      if (ferme) ouvrir();
      clearTimeout(minuteur);
      saisie += normaliser(e.key);
      minuteur = setTimeout(() => (saisie = ""), 600);
      const options = [...select.options];
      const depart = saisie.length === 1 ? actif + 1 : actif;
      const trouve = [...options.slice(depart), ...options.slice(0, depart)].find((o) =>
        normaliser(o.textContent).startsWith(saisie)
      );
      if (trouve) marquerActif(options.indexOf(trouve), true);
    }
  });

  fermeursListes.add(fermer);
  select.addEventListener("change", majTexte);
  majTexte();
  return majTexte;
}

if (formulaireFiltres) {
  boutonFiltres.addEventListener("click", () => {
    if (document.getElementById("f-pays").options.length === 1 && tousLesJoueurs.length) remplirPays();
    fenetreFiltres.showModal();
  });
  boutonVoir.addEventListener("click", () => fenetreFiltres.close());
  fenetreFiltres.addEventListener("click", (e) => {
    if (e.target === fenetreFiltres) fenetreFiltres.close();
  });
  formulaireFiltres.addEventListener("submit", (e) => e.preventDefault());

  // listes déroulantes personnalisées
  const majListes = [...formulaireFiltres.querySelectorAll("select")].map(creerListeDeroulante);
  formulaireFiltres.addEventListener("reset", () => setTimeout(() => majListes.forEach((m) => m()), 0));
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".liste-deroulante, .liste-options")) fermerListes();
  });
  window.addEventListener("resize", fermerListes);
  window.addEventListener(
    "scroll",
    (e) => {
      if (!(e.target.closest && e.target.closest(".liste-options"))) fermerListes();
    },
    true
  );
  fenetreFiltres.addEventListener("cancel", (e) => {
    if (listeOuverte) e.preventDefault(); // Échap ferme d'abord la liste, pas la fenêtre
  });
  fenetreFiltres.addEventListener("close", fermerListes);

  formulaireFiltres.addEventListener("change", (e) => {
    filtres[e.target.name] = e.target.value;
    if (tousLesJoueurs.length) afficherListe();
  });

  document.getElementById("reset-filtres").addEventListener("click", () => {
    Object.assign(filtres, FILTRES_PAR_DEFAUT);
    formulaireFiltres.reset();
    if (tousLesJoueurs.length) afficherListe();
  });
}

/* ---------- Formulaire « Ajouter un joueur » (favoris) ---------- */

const fenetreAjout = document.getElementById("fenetre-ajout");

if (fenetreAjout) {
  const formAjout = document.getElementById("ajout");
  const zoneErreurs = document.getElementById("erreurs");
  const REGEX_TEXTE = /^\p{L}[\p{L}' .-]*$/u;
  const TEINTES = ["bleu", "orange", "violet", "ardoise", "rouge"];
  const champ = (nom) => formAjout.elements[nom];

  function valider() {
    const nom = champ("nom").value.trim().replace(/\s+/g, " ");
    const pays = champ("pays").value.trim().replace(/\s+/g, " ");
    const age = champ("age").value.trim();
    const circuit = champ("circuit").value;
    const main = champ("main").value;
    const erreurs = [];
    const ajouter = (nomChamp, message) => erreurs.push({ nomChamp, message });

    if (!tousLesJoueurs.length) {
      ajouter("nom", "Les joueurs ne sont pas encore chargés. Réessayez dans un instant.");
    } else if (!nom) {
      ajouter("nom", "Le nom est obligatoire.");
    } else if (nom.length < 3 || nom.length > 40) {
      ajouter("nom", "Le nom doit faire entre 3 et 40 caractères.");
    } else if (!REGEX_TEXTE.test(nom)) {
      ajouter("nom", "Le nom ne peut contenir que des lettres, espaces, apostrophes et tirets.");
    } else if (tousLesJoueurs.some((j) => normaliser(j.nom) === normaliser(nom))) {
      ajouter("nom", nom + " est déjà dans la liste.");
    }

    if (!pays) ajouter("pays", "La nationalité est obligatoire.");
    else if (pays.length < 2 || !REGEX_TEXTE.test(pays)) {
      ajouter("pays", "La nationalité ne peut contenir que des lettres (2 caractères minimum).");
    }

    if (!age) ajouter("age", "L'âge est obligatoire.");
    else if (!/^\d+$/.test(age)) ajouter("age", "L'âge doit être un nombre entier.");
    else if (Number(age) < 14 || Number(age) > 60) ajouter("age", "L'âge doit être compris entre 14 et 60 ans.");

    if (!circuit) ajouter("circuit", "Choisissez un circuit (hommes ou femmes).");
    if (!main) ajouter("main", "Choisissez la main du joueur ou de la joueuse.");

    return { erreurs, valeurs: { nom, pays, age: Number(age), circuit, main } };
  }

  function afficherErreurs(erreurs) {
    for (const nomChamp of ["nom", "pays", "age", "circuit", "main"]) {
      const invalide = erreurs.some((e) => e.nomChamp === nomChamp);
      if (invalide) champ(nomChamp).setAttribute("aria-invalid", "true");
      else champ(nomChamp).removeAttribute("aria-invalid");
    }
    if (!erreurs.length) {
      zoneErreurs.replaceChildren();
      return;
    }
    const liste = el("ul");
    for (const e of erreurs) liste.append(el("li", "", e.message));
    zoneErreurs.replaceChildren(liste);
    // relance la petite secousse même si des erreurs étaient déjà affichées
    zoneErreurs.style.animation = "none";
    void zoneErreurs.offsetWidth;
    zoneErreurs.style.animation = "";
    champ(erreurs[0].nomChamp).focus();
  }

  function remplirSuggestionsPays() {
    const datalist = document.getElementById("liste-pays");
    if (datalist.children.length || !tousLesJoueurs.length) return;
    const pays = [...new Set(tousLesJoueurs.map((j) => j.pays))].sort((a, b) => a.localeCompare(b, "fr"));
    datalist.replaceChildren(...pays.map((p) => {
      const option = document.createElement("option");
      option.value = p;
      return option;
    }));
  }

  function creerJoueur(v) {
    const feminin = v.circuit === "wta";
    const mots = v.nom.split(" ");
    const initiales = (mots[0][0] + (mots.length > 1 ? mots[mots.length - 1][0] : mots[0][1] || "")).toUpperCase();
    const gauche = v.main === "gaucher";
    return {
      id: "perso-" + Date.now(),
      perso: true,
      nom: v.nom,
      initiales,
      teinte: TEINTES[v.nom.length % TEINTES.length],
      pays: v.pays,
      rang: 0,
      feminin,
      age: v.age,
      main: gauche ? (feminin ? "Gauchère" : "Gaucher") : feminin ? "Droitière" : "Droitier",
      resume: v.nom + " a été ajouté" + (feminin ? "e" : "") + " à Tennispedia par vous.",
      carriere: { titres: "0", finales: "—", meilleurRang: "—" },
      trophees: [],
      derniersMatchs: [],
    };
  }

  document.getElementById("ouvrir-ajout").addEventListener("click", () => {
    remplirSuggestionsPays();
    fenetreAjout.showModal();
    champ("nom").focus();
  });
  document.getElementById("annuler-ajout").addEventListener("click", () => fenetreAjout.close());
  fenetreAjout.addEventListener("click", (e) => {
    if (e.target === fenetreAjout) fenetreAjout.close();
  });
  fenetreAjout.addEventListener("close", () => {
    formAjout.reset();
    afficherErreurs([]);
  });

  // dès qu'on corrige un champ, son signal d'erreur disparaît
  formAjout.addEventListener("input", (e) => e.target.removeAttribute("aria-invalid"));

  formAjout.addEventListener("submit", (e) => {
    e.preventDefault();
    const { erreurs, valeurs } = valider();
    afficherErreurs(erreurs);
    if (erreurs.length) return;

    const joueur = creerJoueur(valeurs);
    const perso = lirePerso();
    perso.push(joueur);
    if (!sauverPerso(perso)) {
      afficherErreurs([{ nomChamp: "nom", message: "Enregistrement impossible : le stockage du navigateur est indisponible." }]);
      return;
    }
    tousLesJoueurs.push(joueur);
    favoris.add(joueur.id);
    sauverFavoris();
    fenetreAjout.close();
    afficherListe();
    zoneEtat.textContent = joueur.nom + " a été ajouté à vos favoris.";
  });
}