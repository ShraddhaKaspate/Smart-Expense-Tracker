const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");

// ADD
router.post("/", async (req, res) => {
  const { amount, category, description } = req.body;

  const expense = new Expense({
    amount,
    category,
    description
  });

  await expense.save();
  res.json(expense);
});

// GET
router.get("/", async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
});
router.put("/:id", async (req, res) => {
  const { amount, category, description } = req.body;

  const updated = await Expense.findByIdAndUpdate(
    req.params.id,
    { amount, category, description },
    { returnDocument: "after" }
  );

  res.json(updated);
});
// DELETE
router.delete("/:id", async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;