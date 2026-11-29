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
