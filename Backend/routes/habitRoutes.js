const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware.js");

const {
  getHabits,
  createHabit,
  completeHabit,
  removeHabit,
} = require("../controllers/habitController");

router.route("/").get(protect, getHabits).post(protect, createHabit);
router.route("/:id/complete").put(protect, completeHabit);
router.route("/:id").delete(protect, removeHabit);

module.exports = router;