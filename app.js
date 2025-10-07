const express = require("express");
const app = express();
const path = require("path");
const expenseRouter = require("./routes/expenseRouter");
const Expense = require("./models/expense");
const db = require("./utils/databaseUtil");

app.use(express.json());
app.use(express.urlencoded());
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res, next) => {
  console.log("Middleware 1");
});

app.use("/expenses", expenseRouter);

const PORT = 4000;

db.sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(
        `connection eshtablished successfully http://localhost:${PORT}`
      );
    });
  })
  .catch((err) => {
    console.log("Server connection failed");
  });
