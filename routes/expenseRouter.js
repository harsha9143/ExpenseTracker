const express = require("express");

const expenseController = require("../controllers/expenseController");

const expenseRouter = express.Router();

expenseRouter.get("/", expenseController.getHomePage);
expenseRouter.post("/", expenseController.addExpense);
expenseRouter.post("/edit/:id", expenseController.editExpense);
expenseRouter.post("/update", expenseController.updateExpense);
expenseRouter.post("/delete/:id", expenseController.deleteExpense);

module.exports = expenseRouter;
