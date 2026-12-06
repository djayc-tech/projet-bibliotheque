const Livre = require("../models/Livre");
const categories = ["Roman", "Informatique", "Sciences", "Histoire"];
const langues = require("../langues.json")
const { verifierLivre, construireFiltre } = require("../validations/livreValidation");

// ---------- Pages EJS : /bibliotheque ----------

// GET /bibliotheque : l'espace bibliothécaire (inventaire et ajout)
exports.afficherBibliotheque = async (req, res, next) => {
  try {
    const livres = await Livre.find().sort({ titre: 1 });
    res.render("bibliotheque", {
      nom: "Christelle",
      livres,
      langues,
      categories
    });
  } catch (erreur) {
    next(erreur);
  }
};
