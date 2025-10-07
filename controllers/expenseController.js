const Expense = require("../models/expense");

exports.getHomePage = async (req, res, next) => {
  const expensesJson = await Expense.findAll();

  const expenses = await expensesJson.map((expense) =>
    expense.get({ plain: true })
  );

  res.render("home", { expenses });
};

exports.addExpense = async (req, res, next) => {
  console.log(req.body);
  try {
    const add = await Expense.create(req.body);

    await res.redirect("/expenses");
  } catch (error) {
    console.log("expense not added");
    res.redirect("/expenses");
  }
};

exports.editExpense = async (req, res, next) => {
  const id = req.params.id;

  try {
    const expense = await Expense.findByPk(id);

    const plainExpense = expense.get({ plain: true });

    res.render("editExpense", { plainExpense });
  } catch (error) {
    console.log(error.message);
  }
};

exports.updateExpense = async (req, res, next) => {
  const { id, price, description, category } = req.body;

  try {
    const expense = await Expense.findByPk(id);
    expense.price = price;
    expense.description = description;
    expense.category = category;

    await expense.save();

    res.redirect("/expenses");
  } catch (error) {
    console.log(error.message);
    res.redirect("/expenses");
  }
};

exports.deleteExpense = async (req, res, next) => {
  const id = req.params.id;

  try {
    const del = await Expense.destroy({
      where: {
        id: id,
      },
    });

    res.redirect("/expenses");
  } catch (error) {
    console.log(error.message);
    res.redirect("/expenses");
  }
};
