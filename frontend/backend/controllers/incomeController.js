import Income from "../models/Income.js";

export const addIncome = async (req, res) => {
  try {
    const { amount } = req.body;

    const income = await Income.create({
      amount,
    });

    res.status(201).json({
      success: true,
      income,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getIncome = async (req, res) => {
  try {
    const incomes = await Income.find();

    res.status(200).json(incomes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const deleteIncome = async (req, res) => {
  try {
    await Income.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Income Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};