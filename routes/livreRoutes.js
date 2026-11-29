const express = require("express");
const router = express.Router();
const controller = require("../controllers/livreController");
const { validerObjectId } = require("../middlewares/validerObjectId");

// API JSON montée sur /livres dans app.js
router.get("/", controller.listerLivres);
router.get("/:id", validerObjectId, controller.obtenirLivre);
router.post("/", controller.creerLivre);
router.put("/:id", validerObjectId, controller.remplacerLivre);
router.patch("/:id", validerObjectId, controller.modifierLivre);
router.delete("/:id", validerObjectId, controller.supprimerLivre);

module.exports = router;
