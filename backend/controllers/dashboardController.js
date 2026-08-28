const Medicine = require("../models/medicine");
const UsageHistory = require("../models/usagehistory");

// =========================
// Get Dashboard Data
// =========================
const getDashboardData = async (req, res) => {
  try {
    const medicines = await Medicine.find({
      user: req.user.userId,
    });

    const today = new Date();

    let totalStock = 0;
    let lowStockCount = 0;
    let outOfStockCount = 0;
    let expiredCount = 0;
    let expiringSoonCount = 0;

    medicines.forEach((medicine) => {
      // Total stock
      totalStock += medicine.quantity;

      // Stock status
      if (medicine.quantity === 0) {
        outOfStockCount++;
      } else if (
        medicine.quantity <= medicine.lowStockThreshold
      ) {
        lowStockCount++;
      }

      // Expiry status
      const expiryDate = new Date(medicine.expiryDate);

      const differenceInTime =
        expiryDate.getTime() - today.getTime();

      const daysUntilExpiry = Math.ceil(
        differenceInTime / (1000 * 60 * 60 * 24)
      );

      if (daysUntilExpiry < 0) {
        expiredCount++;
      } else if (daysUntilExpiry <= 30) {
        expiringSoonCount++;
      }
    });

    // Get recent usage history
    const recentUsage = await UsageHistory.find({
      user: req.user.userId,
    })
      .populate("medicine", "name category unit")
      .sort({ usedAt: -1 })
      .limit(5);

    return res.status(200).json({
      success: true,

      summary: {
        totalMedicines: medicines.length,
        totalStock,
        lowStockCount,
        outOfStockCount,
        expiredCount,
        expiringSoonCount,
      },

      recentUsage,
    });
  } catch (error) {
    console.error("Dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching dashboard data",
    });
  }
};

module.exports = {
  getDashboardData,
};