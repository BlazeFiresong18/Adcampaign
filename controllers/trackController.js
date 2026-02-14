const Campaign = require("../models/Campaign");
const Click = require("../models/Click");

// GET /track/:code
const handleTrack = async (req, res) => {
  try {
    const { code } = req.params;
    const campaign = await Campaign.findOne({ trackingCode: code });
    if (!campaign) return res.status(404).send("Not found");

    const ipAddress = req.ip || req.headers["x-forwarded-for"] || req.connection.remoteAddress;
    const userAgent = req.get("User-Agent") || "";

    await Click.create({
      campaign: campaign._id,
      ipAddress,
      userAgent,
    });

    return res.redirect(campaign.targetUrl);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = { handleTrack };
