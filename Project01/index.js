const express = require("express");
const fs = require("fs");
let users = require("./MOCK_DATA.json");
const app = express();
const PORT = 3000;

//Middleware
app.use(express.urlencoded({ extended: false }));
//routes
app.get("/", (req, res) => {
  res.send("hello");
});

app.get("/users", (req, res) => {
  const html = `
      <ul>
          ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
      </ul>
      `;
  res.send(html);
});

//REST API
app.get("/api/users", (req, res) => {
  res.json(users);
});

app
  .route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    res.json(user);
  })
  .patch((req, res) => {
    const id = Number(req.params.id);
    const update = req.body;
    const user = users.find((user) => user.id === id);
    Object.assign(user, update);
    res.json({ status: "user updated" });
  })
  .delete((req, res) => {
    // delete user with id
    const id = Number(req.params.id);
    let result = users.filter((user) => user.id !== id);
    users = result;
    res.json({ status: "user deleted" });
  });

app.post("/api/users", (req, res) => {
  // TODO: Create new user
  const body = req.body;
  // console.log("Body: ", body);
  users.push({ ...body, id: users.length + 1 });
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
    res.json({ status: "user created", id: users.length });
  });
});

// app.get("/api/users/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const user = users.find((user) => user.id === id);
//   res.json(user);
// });

// app.patch("/api/users/:id", (req, res) => {
//   // TO Edit the user
//   res.json({ status: "pending" });
// });

// app.delete("/api/users/:id", (req, res) => {
//   // TODO: Delete te user with id
//   res.json({ status: "pending" });
// });

app.listen(PORT, () => `Server Started at PORT: ${PORT}`);
