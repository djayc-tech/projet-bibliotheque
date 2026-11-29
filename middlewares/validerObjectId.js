const mongoose = require("mongoose");

// API JSON 
function validerObjectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      erreur: "Identifiant MongoDB invalide"
    });
  }
  next();
}

// Pages EJS 
function validerObjectIdPage(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).render("erreur", {
      titre: "Identifiant invalide",
      message: "Cet identifiant ne correspond pas au format d'un livre."
    });
  }
  next();
}

module.exports = { validerObjectId, validerObjectIdPage };
