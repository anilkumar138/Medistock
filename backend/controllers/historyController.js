const UsageHistory = require("../models/usagehistory");

// =========================
// Get All Usage History
// =========================
const getAllUsageHistory = async (req, res) => {
  try {
    const history = await UsageHistory.find({
      user: req.user.userId,
    })
      .populate("medicine", "name category unit")
      .sort({ usedAt: -1 });

    return res.status(200).json({
      success: true,
      count: history.length,
      history,
    });
  } catch (error) {
    console.error("Get all usage history error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching usage history",
    });
  }
};

module.exports = {
  getAllUsageHistory,
};