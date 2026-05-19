const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

// ========================
// DB (MAMP)
// ========================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "myapp",
  port: 8889
});

// ========================
// CONNECT DB
// ========================
db.connect((err) => {

  if (err) {
    console.log("DB Error:", err);
    return;
  }

  console.log("MySQL Connected");

});

// ========================
// REGISTER API
// ========================
app.post("/register", (req, res) => {

  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "name or email missing"
    });
  }

  const sql =
    "INSERT INTO users (name, email) VALUES (?, ?)";

  db.query(sql, [name, email], (err, result) => {

    if (err) {
      console.log(err);

      return res.status(500).json({
        message: "Database error"
      });
    }

    return res.json({
      message: "User Created",
      id: result.insertId
    });

  });

});

// ========================
// GET USERS
// ========================
app.get("/users", (req, res) => {

  const sql = "SELECT * FROM users";

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

});

// ========================
// DELETE USER
// ========================
app.delete("/users/:id", (req, res) => {

  const id = req.params.id;

  const sql = "DELETE FROM users WHERE id = ?";

  db.query(sql, [id], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "User deleted"
    });

  });

});

// ========================
// UPDATE USER
// ========================
app.put("/users/:id", (req, res) => {

  const id = req.params.id;

  const { name, email } = req.body;

  const sql =
    "UPDATE users SET name = ?, email = ? WHERE id = ?";

  db.query(sql, [name, email, id], (err, result) => {

    if (err) {
      console.log(err);

      return res.status(500).json(err);
    }

    res.json({
      message: "User updated"
    });

  });

});

// ========================
// START SERVER
// ========================
app.listen(5001, () => {

  console.log("Server running on port 5001");

});