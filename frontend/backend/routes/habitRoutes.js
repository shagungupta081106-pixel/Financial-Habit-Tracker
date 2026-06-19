import express from "express";
import {
  addHabit,
  getHabits,
  toggleHabit,
  deleteHabit,
} from "../controllers/habitController.js";

const router = express.Router();

router.post("/", addHabit);
router.get("/", getHabits);
router.put("/:id", toggleHabit);
router.delete("/:id", deleteHabit);

export default router;