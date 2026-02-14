const Campaign = require("../models/Campaign");
const generateTrackingCode = require("../utils/generateTrackingCode");

const createCampaign = async (req, res) => {
  try {
    const { name, budget, targetUrl } = req.body;

    if (!name || !budget || !targetUrl) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const trackingCode = generateTrackingCode();

    const campaign = await Campaign.create({
      name,
      budget,
      targetUrl,
      trackingCode,
    });

    res.status(201).json({
      message: "Campaign created successfully",
      campaign,
      trackingLink: `${req.protocol}://${req.get("host")}/track/${trackingCode}`,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const logConversion = async (req, res) => {
  try {
    const { id } = req.params;
    const { revenue } = req.body;

    if (revenue == null) {
      return res.status(400).json({ message: "Revenue is required" });
    }

    const Campaign = require("../models/Campaign");
    const Conversion = require("../models/Conversion");

    const campaign = await Campaign.findById(id);
    if (!campaign) return res.status(404).json({ message: "Campaign not found" });

    const conversion = await Conversion.create({ campaign: campaign._id, revenue });

    res.status(201).json({ message: "Conversion logged", conversion });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createCampaign,
  logConversion,
};
