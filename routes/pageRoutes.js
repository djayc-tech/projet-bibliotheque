const express = require("express");
const router = express.Router();
const controller = require("../controllers/pageController");
const { validerObjectIdPage } = require("../middlewares/validerObjectId");

// Pages EJS montées sur /bibliotheque dans app.js

module.exports = router;
