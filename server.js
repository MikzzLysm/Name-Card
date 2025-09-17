const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const path = require("path");
const cors = require("cors");

const app = express();
const port = 3000;


// Middleware
app.use(cors());
app.use(bodyParser.json());
// Serve file statis (css, js, dll)
app.use(express.static(path.join(__dirname)));

// Koneksi ke MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",         // default XAMPP
  password: "",         // default kosong
  database: "namecard" // ganti sesuai database lu
});

db.connect(err => {
  if (err) {
    console.error("Koneksi DB gagal:", err.sqlMessage || err.message || err);
    return;
  }
  console.log("Terkoneksi ke database MySQL!");
});

// API Register
app.post("/register", (req, res) => {
  const { email, username, password } = req.body;

  const sql = "INSERT INTO user (email, username, password) VALUES (?, ?, ?)";
  db.query(sql, [email, username, password], (err, result) => {
    if (err) {
      console.error("Error insert:", err.sqlMessage || err.message || err);
      return res.status(500).json({ message: "Gagal register", error: err.sqlMessage || err.message || err });
    }
    res.json({ message: "Registrasi berhasil!" });
  });
});

// API Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM user WHERE username = ? AND password = ?";
  db.query(sql, [username, password], (err, results) => {
    if (err) {
      console.error("Error query:", err.sqlMessage || err.message || err);
      return res.status(500).json({ message: "Terjadi kesalahan server", error: err.sqlMessage || err.message || err });
    }

    if (results.length > 0) {
      res.json({ message: "Login berhasil!", user: results[0] });
    } else {
      res.status(401).json({ message: "Username atau password salah" });
    }
  });
});


// Route untuk halaman utama
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Jalankan server
app.listen(port, () => {
  console.log(`Server running di http://localhost:${port}`);
});
