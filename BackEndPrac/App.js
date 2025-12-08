const express = require("express");
const app = express();
const morgan = require("morgan");

app.use(express.static("views"));
app.use(morgan("dev"), (req, res, next) => {
  console.log("Some one visited the page!!");
  next();
});

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index");
});
// ------- get use for (server to frontend) ----
app.get("/feedback", (req, res) => {
  res.render("feedback");
  // console.log("feedback");
});
// ------- post use for (frontend to server) ----
app.post("/feedback", (req, res) => {
  const { username, name, rating, message } = req.body;
  res.render("result", { name, rating, message });
  console.log(req.body);
  // res.send("Data Submitted");
});

app.listen(3000);
