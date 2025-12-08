//server using http but not for production...
// const http = require("http");
// const server = http.createServer((req, res) => {
//   if (req.url == "/about") {
//     res.end("I am about page");
//   }
//   if (req.url == "/profile") {
//     res.end("I am Profile Page");
//   }
//   res.end("Hello Server, here I am Aniket");
// });
// // ( / --> Route)
// server.listen(3000);

// for production we need Express

const express = require("express");
const morgan = require("morgan");
const app = express();
// const userModel = require("./models/user");
// const dbConnection = require("./config/db");

app.use(morgan("dev"));

// built-in middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// npm i ejs
app.set("view engine", "ejs");

//middleware --> the security check is middleware
// what does middleware do?
// Logging,authentication,checking persmission,verifying tokens,handling errors.
// Middleware = A functio that runs before the final response is sent.
app.use((req, res, next) => {
  console.log("Some one visited the page...");
  const a = 20;
  const b = 10;
  //   console.log(a + b);
  return next();
});
// ------------------ Middleware for only one route ------
// app.get(
//   "/",
//   (req, res, next) => {
//     console.log("SomeOne visted home page...");
//     next();
//   },
//   (req, res) => {
//     //   res.send("Hello I am Expresss...");
//     res.render("index");
//   }
// );
// ---------------------------------------------------------
app.get(
  "/",
  (req, res, next) => {
    console.log("SomeOne visted home page...");
    next();
  },
  (req, res) => {
    //   res.send("Hello I am Expresss...");
    res.render("index");
  }
);
app.get("/about", (req, res) => {
  res.send("Hello I am About Page...");
});

app.get("/profile", (req, res) => {
  res.send("Hello I am Profile Page...");
});
// ------- get use for (server to frontend) ----
// app.get("/get-form-data", (req, res) => {
//   console.log(req.query);
//   res.send("Data received!!");
// });
// --------- post use for (frontend to server)
app.post("/get-form-data", (req, res) => {
  console.log(req.body);
  res.send("Data received!!");
});
app.listen(3000);
