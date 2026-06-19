import express from "express";
import {
  addGoal,
  getGoals,
  deleteGoal,
} from "../controllers/goalController.js";

const router = express.Router();

router.post("/", addGoal);
router.get("/", getGoals);
router.delete("/:id", deleteGoal);

export default router;