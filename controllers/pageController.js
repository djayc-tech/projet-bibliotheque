const Livre = require("../models/Livre");
const CATEGORIES = ["roman", "informatique", "sciences", "histoire"];
const { verifierLivre, construireFiltre } = require("../validations/livreValidation");

// ---------- Pages EJS : /bibliotheque ----------

// GET /bibliotheque : l'espace bibliothécaire (inventaire et ajout)
exports.afficherBibliotheque = async (req, res, next) => {
  try {
    const livres = await Livre.find().sort({ titre: 1 });
    res.render("bibliotheque", {
      nom: "Christelle",
      livres
    });
  } catch (erreur) {
    next(erreur);
  }
};
