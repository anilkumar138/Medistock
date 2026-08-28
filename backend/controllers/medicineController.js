const Medicine = require("../models/medicine");
const UsageHistory = require("../models/usagehistory");
const isValidObjectId = require("../utils/validateObjectId");

// =========================
// Add Medicine
// =========================
const addMedicine = async (req, res) => {
  try {
    const {
      name,
      category,
      quantity,
      unit,
      expiryDate,
      manufacturer,
      batchNumber,
      lowStockThreshold,
    } = req.body;

    if (!name || quantity === undefined || !expiryDate) {
      return res.status(400).json({
        success: false,
        message: "Name, quantity and expiry date are required",
      });
    }

    if (quantity < 0) {
      return res.status(400).json({
        success: false,
        message: "Quantity cannot be negative",
      });
    }

    const expiry = new Date(expiryDate);

    if (isNaN(expiry.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid expiry date",
      });
    }

    const medicine = await Medicine.create({
      user: req.user.userId,
      name,
      category,
      quantity,
      unit,
      expiryDate: expiry,
      manufacturer,
      batchNumber,
      lowStockThreshold,
    });

    return res.status(201).json({
      success: true,
      message: "Medicine added successfully",
      medicine,
    });
  } catch (error) {
    console.error("Add medicine error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while adding medicine",
    });
  }
};

// =========================
// Get All Medicines
// =========================
const getMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find({
      user: req.user.userId,
    }).sort({ expiryDate: 1 });

    const today = new Date();

    const medicinesWithStatus = medicines.map((medicine) => {
      const expiryDate = new Date(medicine.expiryDate);

      const differenceInTime =
        expiryDate.getTime() - today.getTime();

      const daysUntilExpiry = Math.ceil(
        differenceInTime / (1000 * 60 * 60 * 24)
      );

      let expiryStatus;

      if (daysUntilExpiry < 0) {
        expiryStatus = "EXPIRED";
      } else if (daysUntilExpiry <= 30) {
        expiryStatus = "EXPIRING_SOON";
      } else {
        expiryStatus = "SAFE";
      }

      let stockStatus;

      if (medicine.quantity === 0) {
        stockStatus = "OUT_OF_STOCK";
      } else if (
        medicine.quantity <= medicine.lowStockThreshold
      ) {
        stockStatus = "LOW_STOCK";
      } else {
        stockStatus = "IN_STOCK";
      }

      return {
        ...medicine.toObject(),
        isLowStock:
          medicine.quantity <= medicine.lowStockThreshold,
        stockStatus,
        daysUntilExpiry,
        expiryStatus,
      };
    });

    return res.status(200).json({
      success: true,
      count: medicinesWithStatus.length,
      medicines: medicinesWithStatus,
    });
  } catch (error) {
    console.error("Get medicines error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching medicines",
    });
  }
};

// =========================
// Get One Medicine
// =========================
const getMedicineById = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid medicine ID",
      });
    }

    const medicine = await Medicine.findOne({
      _id: req.params.id,
      user: req.user.userId,
    });

    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found",
      });
    }

    return res.status(200).json({
      success: true,
      medicine,
    });
  } catch (error) {
    console.error("Get medicine error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching medicine",
    });
  }
};

// =========================
// Get Usage History
// =========================
const getUsageHistory = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid medicine ID",
      });
    }

    const medicine = await Medicine.findOne({
      _id: req.params.id,
      user: req.user.userId,
    });

    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found",
      });
    }

    const history = await UsageHistory.find({
      medicine: medicine._id,
      user: req.user.userId,
    }).sort({ usedAt: -1 });

    return res.status(200).json({
      success: true,
      medicine: {
        id: medicine._id,
        name: medicine.name,
      },
      count: history.length,
      history,
    });
  } catch (error) {
    console.error("Get usage history error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching usage history",
    });
  }
};

// =========================
// Update Medicine
// =========================
const updateMedicine = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid medicine ID",
      });
    }

    const {
      name,
      category,
      quantity,
      unit,
      expiryDate,
      manufacturer,
      batchNumber,
      lowStockThreshold,
    } = req.body;

    const medicine = await Medicine.findOne({
      _id: req.params.id,
      user: req.user.userId,
    });

    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found",
      });
    }

    if (quantity !== undefined && quantity < 0) {
      return res.status(400).json({
        success: false,
        message: "Quantity cannot be negative",
      });
    }

    if (expiryDate !== undefined) {
      const expiry = new Date(expiryDate);

      if (isNaN(expiry.getTime())) {
        return res.status(400).json({
          success: false,
          message: "Invalid expiry date",
        });
      }

      medicine.expiryDate = expiry;
    }

    if (name !== undefined) medicine.name = name;
    if (category !== undefined) medicine.category = category;
    if (quantity !== undefined) medicine.quantity = quantity;
    if (unit !== undefined) medicine.unit = unit;
    if (manufacturer !== undefined) {
      medicine.manufacturer = manufacturer;
    }
    if (batchNumber !== undefined) {
      medicine.batchNumber = batchNumber;
    }
    if (lowStockThreshold !== undefined) {
      medicine.lowStockThreshold = lowStockThreshold;
    }

    await medicine.save();

    return res.status(200).json({
      success: true,
      message: "Medicine updated successfully",
      medicine,
    });
  } catch (error) {
    console.error("Update medicine error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while updating medicine",
    });
  }
};

// =========================
// Use Medicine
// =========================
const useMedicine = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid medicine ID",
      });
    }

    const { quantity, note } = req.body;

    if (quantity === undefined || quantity === null) {
      return res.status(400).json({
        success: false,
        message: "Quantity is required",
      });
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a positive whole number",
      });
    }

    const medicine = await Medicine.findOne({
      _id: req.params.id,
      user: req.user.userId,
    });

    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found",
      });
    }

    if (medicine.quantity < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${medicine.quantity} ${
          medicine.unit || "units"
        } available`,
      });
    }

    medicine.quantity -= quantity;

    await medicine.save();

    const history = await UsageHistory.create({
      user: req.user.userId,
      medicine: medicine._id,
      quantityUsed: quantity,
      note: note || "",
    });

    return res.status(200).json({
      success: true,
      message: "Medicine used successfully",
      medicine: {
        id: medicine._id,
        name: medicine.name,
        remainingQuantity: medicine.quantity,
        unit: medicine.unit,
      },
      usage: history,
    });
  } catch (error) {
    console.error("Use medicine error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while using medicine",
    });
  }
};

// =========================
// Delete Medicine
// =========================
const deleteMedicine = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid medicine ID",
      });
    }

    const medicine = await Medicine.findOne({
      _id: req.params.id,
      user: req.user.userId,
    });

    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found",
      });
    }

    await UsageHistory.deleteMany({
      medicine: medicine._id,
      user: req.user.userId,
    });

    await Medicine.deleteOne({
      _id: medicine._id,
    });

    return res.status(200).json({
      success: true,
      message: "Medicine deleted successfully",
    });
  } catch (error) {
    console.error("Delete medicine error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while deleting medicine",
    });
  }
};

// =========================
// Export Controllers
// =========================
module.exports = {
  addMedicine,
  getMedicines,
  getMedicineById,
  getUsageHistory,
  updateMedicine,
  useMedicine,
  deleteMedicine,
};