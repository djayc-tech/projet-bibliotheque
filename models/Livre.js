const mongoose = require("mongoose");

const CATEGORIES = ["roman", "informatique", "sciences", "histoire"];

const livresSchema = new mongoose.Schema({
    titre:{
        type: String,
        required : [true,"Le titre est un champ obligatoire."],
        trim: true
    },
    
    auteur:{
        type: String,
        required : [true,"L'auteur est un champ obligatoire."],
        trim: true
    },
    categorie:{
        type: String,
        required:[true,"la catégorie est un champ obligatoire."],
        enum:CATEGORIES
    },
    annee: {type: Number,
      required: [true, "L'année est obligatoire"],
      min: [1, "L'année doit être un entier positif"]},

    langue: {
        type: String,
        maxlength: 3
    },
    disponible: {
        type: Boolean,
        default: true               
    },
    description: {
        type: String,
        maxlength: 255,
        default: "Synopsis du livre indisponible"
    }

},{timestamps:true});

module.exports = mongoose.model("livres",livresSchema,"livres")