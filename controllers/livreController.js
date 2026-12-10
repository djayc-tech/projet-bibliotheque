const  Livre  = require("../models/Livre");
const { verifierLivre, construireFiltre } = require("../validations/livreValidation");


async function existeDoublon(titre, auteur, idExclu) {
  const filtre = { titre: titre.trim(), auteur: auteur.trim() };
  if (idExclu) {
    filtre._id = { $ne: idExclu };
  }
  
  const livre = await Livre.findOne(filtre).collation({ locale: "fr", strength: 2 });
  return livre !== null;
}




exports.listerLivres = async (req, res, next) => {
  try {
    const resultat = construireFiltre(req.query);
    if (resultat.erreur !== "") {
      return res.status(400).json({ erreur: resultat.erreur });
    }
    const livres = await Livre.find(resultat.filtre).sort({ titre: 1 });
    res.status(200).json(livres);   
  } catch (erreur) {
    next(erreur);
  }
};


exports.obtenirLivre = async (req, res, next) => {
  try {
    const livre = await Livre.findById(req.params.id);
    if (!livre) {
      return res.status(404).json({ erreur: "Livre introuvable" });
    }
    res.status(200).json(livre);
  } catch (erreur) {
    next(erreur);
  }
};


exports.creerLivre = async (req, res, next) => {
  try {
    const donnees = req.body || {};  
    const erreurs = verifierLivre(donnees, "ajout");
    if (erreurs.length > 0) {
      return res.status(400).json({ erreur: "Données invalides", details: erreurs });
    }
    const { titre, auteur, categorie, annee, langue, disponible, description } = donnees;
    if (await existeDoublon(titre, auteur)) {
      return res.status(409).json({ erreur: "Ce livre existe déjà (même titre et même auteur)" });
    }
    const livre = await Livre.create({ titre, auteur, categorie, annee, langue, disponible, description });
    res.status(201).json(livre);
  } catch (erreur) {
    next(erreur);
  }
};


exports.remplacerLivre = async (req, res, next) => {
  try {
    const donnees = req.body || {};
    const erreurs = verifierLivre(donnees, "remplacement");
    if (erreurs.length > 0) {
      return res.status(400).json({ erreur: "Données invalides", details: erreurs });
    }
   

    const { titre, auteur, categorie, annee, langue, disponible, description } = donnees;
    if (await existeDoublon(titre, auteur, req.params.id)) {
      return res.status(409).json({ erreur: "Ce livre existe déjà (même titre et même auteur)" });
    }
    const livre = await Livre.findByIdAndUpdate(
      req.params.id,
      { titre, auteur, categorie, annee, langue, disponible, description },
      { returnDocument: "after", runValidators: true }
    );
    if (!livre) {
      return res.status(404).json({ erreur: "Livre introuvable" });
    }
    res.status(200).json(livre);
  } catch (erreur) {
    next(erreur);
  }
};


exports.modifierLivre = async (req, res, next) => {
  try {
    const donnees = req.body || {};
    const erreurs = verifierLivre(donnees, "modification");
    if (erreurs.length > 0) {
      return res.status(400).json({ erreur: "Données invalides", details: erreurs });
    }

   
    const modifications = {};
    if (donnees.titre !== undefined) {
      modifications.titre = donnees.titre;
    }
    if (donnees.auteur !== undefined) {
      modifications.auteur = donnees.auteur;
    }
    if (donnees.categorie !== undefined) {
      modifications.categorie = donnees.categorie;
    }
    if (donnees.annee !== undefined) {
      modifications.annee = donnees.annee;
    }
    if (donnees.langue !== undefined) {
      modifications.langue = donnees.langue ===""? null : donnees.langue;
    }
    if (donnees.disponible !== undefined) {
      modifications.disponible = donnees.disponible;
    }
    if (donnees.description !== undefined) {
      modifications.description = donnees.description;
    }

    
    if (modifications.titre !== undefined || modifications.auteur !== undefined) {
      const actuel = await Livre.findById(req.params.id);
      if (!actuel) {
        return res.status(404).json({ erreur: "Livre introuvable" });
      }
      const titreFinal = modifications.titre !== undefined ? modifications.titre : actuel.titre;
      const auteurFinal = modifications.auteur !== undefined ? modifications.auteur : actuel.auteur;
      if (await existeDoublon(titreFinal, auteurFinal, req.params.id)) {
        return res.status(409).json({ erreur: "Ce livre existe déjà (même titre et même auteur)" });
      }
    }

    const livre = await Livre.findByIdAndUpdate(
      req.params.id,
      modifications,
      { returnDocument: "after", runValidators: true }
    );
    if (!livre) {
      return res.status(404).json({ erreur: "Livre introuvable" });
    }
    res.status(200).json(livre);
  } catch (erreur) {
    next(erreur);
  }
};


exports.supprimerLivre = async (req, res, next) => {
  try {
    const livre = await Livre.findByIdAndDelete(req.params.id);
    if (!livre) {
      return res.status(404).json({ erreur: "Livre introuvable" });
    }
    res.status(200).json({ message: "Livre supprimé", livre });
  } catch (erreur) {
    next(erreur);
  }
};
