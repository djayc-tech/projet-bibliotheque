const express = require("express");
const router = express.Router();
const controller = require("../controllers/pageController");
const { validerObjectIdPage } = require("../middlewares/validerObjectId");

router.get("/", controller.afficherBibliotheque);

module.exports = router;
