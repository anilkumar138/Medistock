const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const {
  addMedicine,
  getMedicines,
  getMedicineById,
  getUsageHistory,
  updateMedicine,
  useMedicine,
  deleteMedicine,
} = require("../controllers/medicineController");

const router = express.Router();

// Add Medicine
router.post("/", authMiddleware, addMedicine);

// Get All Medicines
router.get("/", authMiddleware, getMedicines);

// Get Usage History for One Medicine
router.get("/:id/history", authMiddleware, getUsageHistory);

// Get One Medicine
router.get("/:id", authMiddleware, getMedicineById);

// Update Medicine
router.put("/:id", authMiddleware, updateMedicine);

// Use Medicine
router.post("/:id/use", authMiddleware, useMedicine);

// Delete Medicine
router.delete("/:id", authMiddleware, deleteMedicine);

module.exports = router;