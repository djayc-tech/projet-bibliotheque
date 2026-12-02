const Livre = require("../models/Livre");
const CATEGORIES = ["roman", "informatique", "sciences", "histoire"];
const { verifierLivre, construireFiltre } = require("../validations/livreValidation");

// ---------- Pages EJS : /bibliotheque ----------
