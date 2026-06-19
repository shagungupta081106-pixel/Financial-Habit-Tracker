import Habit from "../models/Habit.js";

export const addHabit = async (req, res) => {
  try {
    const { title } = req.body;

    const habit = await Habit.create({
      title,
    });

    res.status(201).json(habit);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find();

    res.status(200).json(habits);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const toggleHabit = async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);

    habit.completed = !habit.completed;

    await habit.save();

    res.status(200).json(habit);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteHabit = async (req, res) => {
  try {
    await Habit.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Habit Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};