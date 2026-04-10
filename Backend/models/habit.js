const mongoose = require("mongoose");

const habitSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },

  description: {
    type: String,
    default: "",
    trim: true,
  },

  category: {
    type: String,
    required: true,
    trim: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

  completedDates: {
    type: [String],
    default: [],
  },

  targetDays: {
    type: [String],
    required: true,
    default: [],
  },

  color: {
    type: String,
    default: "#6366f1",
  },
});

module.exports = mongoose.model("Habit", habitSchema);