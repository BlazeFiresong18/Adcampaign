const express = require("express");
const router = express.Router();
const { handleTrack } = require("../controllers/trackController");

router.get("/:code", handleTrack);

module.exports = router;
