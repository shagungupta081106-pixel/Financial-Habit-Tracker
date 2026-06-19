import Goal from "../models/Goal.js";

export const addGoal = async (req, res) => {
  try {
    const { title, targetAmount } = req.body;

    const goal = await Goal.create({
      title,
      targetAmount,
    });

    res.status(201).json(goal);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find();

    res.status(200).json(goals);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteGoal = async (req, res) => {
  try {
    await Goal.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Goal Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};