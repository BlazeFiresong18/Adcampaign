const Campaign = require("../models/Campaign");
const Click = require("../models/Click");
const Conversion = require("../models/Conversion");

// GET /api/analytics?campaignId=...
const getAnalytics = async (req, res) => {
  try {
    const { campaignId } = req.query;

    const campaignFilter = campaignId ? { campaign: campaignId } : {};

    const [totalClicks, totalConversions, revenueAgg] = await Promise.all([
      Click.countDocuments(campaignFilter),
      Conversion.countDocuments(campaignFilter),
      Conversion.aggregate([
        { $match: campaignFilter },
        { $group: { _id: null, total: { $sum: "$revenue" } } },
      ]),
    ]);

    const totalRevenue = revenueAgg.length ? revenueAgg[0].total : 0;

    let spend = 0;
    if (campaignId) {
      const campaign = await Campaign.findById(campaignId).select("budget");
      spend = campaign ? campaign.budget : 0;
    } else {
      const campaigns = await Campaign.find({}).select("budget");
      spend = campaigns.reduce((s, c) => s + (c.budget || 0), 0);
    }

    const conversionRate = totalClicks > 0 ? totalConversions / totalClicks : 0;
    const profit = totalRevenue - spend;
    const roi = spend > 0 ? profit / spend : null;
    const cpc = totalClicks > 0 ? spend / totalClicks : null;
    const cpa = totalConversions > 0 ? spend / totalConversions : null;

    res.json({
      totalClicks,
      totalConversions,
      totalRevenue,
      conversionRate,
      spend,
      profit,
      roi,
      cpc,
      cpa,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAnalytics,
};
