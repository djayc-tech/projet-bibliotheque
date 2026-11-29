const { Livre } = require("../models/Livre");
const { verifierLivre, construireFiltre } = require("../validations/livreValidation");



// GET /livres  et  GET /livres?categorie= &disponible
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

// GET /livres/:id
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

// POST /livres
exports.creerLivre = async (req, res, next) => {
  try {
    const donnees = req.body || {};  
    const erreurs = verifierLivre(donnees, "ajout");
    if (erreurs.length > 0) {
      return res.status(400).json({ erreur: "Données invalides", details: erreurs });
    }
    const { titre, auteur, categorie, annee, disponible } = donnees;
    const livre = await Livre.create({ titre, auteur, categorie, annee, disponible });
    res.status(201).json(livre);
  } catch (erreur) {
    next(erreur);
  }
};

// PUT /livres/:id : les 5 champs sont obligatoires
exports.remplacerLivre = async (req, res, next) => {
  try {
    const donnees = req.body || {};
    const erreurs = verifierLivre(donnees, "remplacement");
    if (erreurs.length > 0) {
      return res.status(400).json({ erreur: "Données invalides", details: erreurs });
    }
    // On écrit seulement les champs modifiables : _id ne change jamais
    const { titre, auteur, categorie, annee, disponible } = donnees;
    const livre = await Livre.findByIdAndUpdate(
      req.params.id,
      { titre, auteur, categorie, annee, disponible },
      { new: true, runValidators: true }
    );
    if (!livre) {
      return res.status(404).json({ erreur: "Livre introuvable" });
    }
    res.status(200).json(livre);
  } catch (erreur) {
    next(erreur);
  }
};

// PATCH /livres/:id : seulement les champs envoyés
exports.modifierLivre = async (req, res, next) => {
  try {
    const donnees = req.body || {};
    const erreurs = verifierLivre(donnees, "modification");
    if (erreurs.length > 0) {
      return res.status(400).json({ erreur: "Données invalides", details: erreurs });
    }

    // On copie seulement les champs modifiables reçus (jamais _id)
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
    if (donnees.disponible !== undefined) {
      modifications.disponible = donnees.disponible;
    }

    const livre = await Livre.findByIdAndUpdate(
      req.params.id,
      modifications,
      { new: true, runValidators: true }
    );
    if (!livre) {
      return res.status(404).json({ erreur: "Livre introuvable" });
    }
    res.status(200).json(livre);
  } catch (erreur) {
    next(erreur);
  }
};

// DELETE /livres/:id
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
