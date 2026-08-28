const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const {
  getAllUsageHistory,
} = require("../controllers/historyController");

const router = express.Router();

// Get all usage history
router.get("/", authMiddleware, getAllUsageHistory);

module.exports = router;