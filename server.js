require("dotenv").config();
const express = require("express");
const db = require("./db");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/add-user", (req, res) => {

  const { name, email } = req.body;

  const sql = "INSERT INTO users (name,email) VALUES (?,?)";

  db.query(sql, [name, email], (err, result) => {

    if (err) return res.send(err);

    res.send("User added successfully");

  });

});

app.get("/users", (req, res) => {

  db.query("SELECT * FROM users", (err, result) => {

    if (err) return res.send(err);

    res.json(result);

  });

});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});