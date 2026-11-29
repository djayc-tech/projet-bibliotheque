const mongoose = require("mongoose");

// Les seules catégories permises (réutilisées pour valider les filtres et les formulaires)
const CATEGORIES = ["roman", "informatique", "sciences", "histoire"];

const livreSchema = new mongoose.Schema({
  titre: {
    type: String,
    required: [true, "Le titre est obligatoire"],
    trim: true
  },
  auteur: {
    type: String,
    required: [true, "L'auteur est obligatoire"],
    trim: true
  },
  categorie: {
    type: String,
    required: [true, "La catégorie est obligatoire"],
    enum: {
      values: CATEGORIES,
      message: "La catégorie doit être roman, informatique, sciences ou histoire"
    }
  },
  annee: {
    type: Number,
    required: [true, "L'année est obligatoire"],
    min: [1, "L'année doit être un entier positif"]
  },
  disponible: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

// 3e argument : la collection "livres" de la base
const Livre = mongoose.model("Livre", livreSchema, "livres");

module.exports = { Livre, CATEGORIES };
