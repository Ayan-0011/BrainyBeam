const express = require("express");
const router = express.Router();
const bloodFilterController = require("../Controller/bloodFilter.controller");
const protect = require("../Middleware/auth.middleware");

// Koi bhi logged-in user (patient, donor, admin) dekh sakta hai
router.get("/group/:bloodGroup", protect, bloodFilterController.getStockByGroup);

module.exports = router;