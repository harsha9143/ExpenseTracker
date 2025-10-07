const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("expense_tracker", "root", "vm4udte@W", {
  host: "localhost",
  dialect: "mysql",
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Database connection failed");
  }
})();

module.exports = sequelize;
