const Habit = require("../models/habit.js");

const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(habits);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch data" });
  }
};

const createHabit = async (req, res) => {
  try {
    const { name, description, category, targetDays, color } = req.body;

    if (!name || !category || !targetDays || targetDays.length === 0) {
      return res.status(400).json({ message: "Please provide all required fields" });
    }

    const newHabit = await Habit.create({
      user: req.user._id,
      name,
      description,
      category,
      targetDays,
      color,
    });

    res.status(201).json(newHabit);
  } catch (err) {
    res.status(500).json({ message: "Failed to create habit" });
  }
};

const completeHabit = async (req, res) => {
  try {
    const { id } = req.params;
    const today = new Date().toISOString().split("T")[0];

    const habit = await Habit.findById(id);

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    if (habit.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "User not authorized" });
    }

    const isDone = habit.completedDates.includes(today);

    if (isDone) {
      habit.completedDates = habit.completedDates.filter((date) => date !== today);
    } else {
      habit.completedDates.push(today);
    }

    await habit.save();
    res.status(200).json(habit);
  } catch (err) {
    res.status(500).json({ message: "Failed to update habit" });
  }
};

const removeHabit = async (req, res) => {
  try {
    const { id } = req.params;

    const habit = await Habit.findById(id);

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    if (habit.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "User not authorized" });
    }

    await Habit.findByIdAndDelete(id);
    
    res.status(200).json({ id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: "Failed to remove habit" });
  }
};

module.exports = {
  getHabits,
  createHabit,
  completeHabit,
  removeHabit,
};