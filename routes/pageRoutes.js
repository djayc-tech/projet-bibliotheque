const express = require("express");
const router = express.Router();
const controller = require("../controllers/pageController");
const { validerObjectIdPage } = require("../middlewares/validerObjectId");



module.exports = router;
