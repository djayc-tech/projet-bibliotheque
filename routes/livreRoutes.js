const express = require("express");
const router = express.Router();
const controller = require("../controllers/livreController");
const { validerObjectId } = require("../middlewares/validerObjectId");

// API JSON montée sur /livres dans app.js

module.exports = router;
