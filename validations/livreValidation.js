const CATEGORIES = ["roman", "informatique", "sciences", "histoire"];

function verifierLivre(livre, mode) {
  const erreurs = [];
  if (mode === "modification") {
    if (livre.titre === undefined &&
        livre.auteur === undefined &&
        livre.categorie === undefined &&
        livre.annee === undefined &&
        livre.disponible === undefined &&
        livre.description === undefined) {
      erreurs.push("Envoyez au moins un champ : titre, auteur, categorie, annee, disponible ou description");
      return erreurs;
    }
  }

 
  if (livre.titre === undefined) {
    if (mode !== "modification") {
      erreurs.push("Le titre est obligatoire");
    }
  } else if (typeof livre.titre !== "string" || livre.titre.trim() === "") {
    erreurs.push("Le titre ne doit pas être vide");
  }

 
  if (livre.auteur === undefined) {
    if (mode !== "modification") {
      erreurs.push("L'auteur est obligatoire");
    }
  } else if (typeof livre.auteur !== "string" || livre.auteur.trim() === "") {
    erreurs.push("L'auteur ne doit pas être vide");
  }

 
  if (livre.categorie === undefined) {
    if (mode !== "modification") {
      erreurs.push("La catégorie est obligatoire");
    }
  } else if (!CATEGORIES.includes(livre.categorie)) {
    erreurs.push("La catégorie doit être Roman, Informatique, Sciences ou Histoire");
  }

 
  if (livre.annee === undefined) {
    if (mode !== "modification") {
      erreurs.push("L'année est obligatoire");
    }
  } else if (typeof livre.annee !== "number" || !Number.isInteger(livre.annee) || livre.annee <= 0) {
    erreurs.push("L'année doit être un entier positif");
  }

 
  if (livre.disponible === undefined) {
    if (mode === "remplacement") {
      erreurs.push("La disponibilité est obligatoire");
    }
  } else if (typeof livre.disponible !== "boolean") {
    erreurs.push("La disponibilité doit être true ou false");
  }

  if (livre.description !== undefined) {
    if (typeof livre.description !== "string") {
      erreurs.push("La description doit être une chaîne de caractères");
    } else if (livre.description.length > 255) {
      erreurs.push("La description ne doit pas dépasser 255 caractères");
    }
  }

  return erreurs;
}


function construireFiltre(query) {
  const filtre = {};

  if (query.categorie) {
    if (!CATEGORIES.includes(query.categorie)) {
      return { erreur: "Filtre categorie invalide : roman, informatique, sciences ou histoire", filtre };
    }
    filtre.categorie = query.categorie;
  }
 
  if (query.disponible) {
    if (query.disponible !== "true" && query.disponible !== "false") {
      return { erreur: "Filtre disponible invalide : true ou false", filtre };
    }
    filtre.disponible = query.disponible === "true";
  }

  return { erreur: "", filtre };
}

module.exports = { verifierLivre, construireFiltre };
