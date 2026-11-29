const { CATEGORIES } = require("../models/Livre");

function verifierLivre(livre, mode) {
  const erreurs = [];

  // PATCH : au moins un champ modifiable
  if (mode === "modification") {
    if (livre.titre === undefined &&
        livre.auteur === undefined &&
        livre.categorie === undefined &&
        livre.annee === undefined &&
        livre.disponible === undefined) {
      erreurs.push("Envoyez au moins un champ : titre, auteur, categorie, annee ou disponible");
      return erreurs;
    }
  }

  // Titre
  if (livre.titre === undefined) {
    if (mode !== "modification") {
      erreurs.push("Le titre est obligatoire");
    }
  } else if (typeof livre.titre !== "string" || livre.titre.trim() === "") {
    erreurs.push("Le titre ne doit pas être vide");
  }

  // Auteur
  if (livre.auteur === undefined) {
    if (mode !== "modification") {
      erreurs.push("L'auteur est obligatoire");
    }
  } else if (typeof livre.auteur !== "string" || livre.auteur.trim() === "") {
    erreurs.push("L'auteur ne doit pas être vide");
  }

  // Catégorie
  if (livre.categorie === undefined) {
    if (mode !== "modification") {
      erreurs.push("La catégorie est obligatoire");
    }
  } else if (!CATEGORIES.includes(livre.categorie)) {
    erreurs.push("La catégorie doit être roman, informatique, sciences ou histoire");
  }

  // Année : un nombre entier plus grand que 0
  if (livre.annee === undefined) {
    if (mode !== "modification") {
      erreurs.push("L'année est obligatoire");
    }
  } else if (typeof livre.annee !== "number" || !Number.isInteger(livre.annee) || livre.annee <= 0) {
    erreurs.push("L'année doit être un entier positif");
  }

  // Disponibilité : facultative à l'ajout (true par défaut), obligatoire avec PUT
  if (livre.disponible === undefined) {
    if (mode === "remplacement") {
      erreurs.push("La disponibilité est obligatoire");
    }
  } else if (typeof livre.disponible !== "boolean") {
    erreurs.push("La disponibilité doit être true ou false");
  }

  return erreurs;
}

// Construit le filtre MongoDB à partir de req.query.
// Retourne { erreur, filtre } : erreur vaut "" quand les filtres sont valides.
function construireFiltre(query) {
  const filtre = {};

  // ?categorie=informatique
  if (query.categorie) {
    if (!CATEGORIES.includes(query.categorie)) {
      return { erreur: "Filtre categorie invalide : roman, informatique, sciences ou histoire", filtre };
    }
    filtre.categorie = query.categorie;
  }

  // ?disponible=true ou ?disponible=false (du texte à convertir en booléen)
  if (query.disponible) {
    if (query.disponible !== "true" && query.disponible !== "false") {
      return { erreur: "Filtre disponible invalide : true ou false", filtre };
    }
    filtre.disponible = query.disponible === "true";
  }

  return { erreur: "", filtre };
}

module.exports = { verifierLivre, construireFiltre };
