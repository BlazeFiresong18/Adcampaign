const express = require("express");
const router = express.Router();
const { createCampaign } = require("../controllers/campaignController");

router.post("/", createCampaign);
router.post("/:id/conversions", require("../controllers/campaignController").logConversion);

module.exports = router;
