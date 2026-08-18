const cors = require("cors");
const express = require("express");
const authRoutes = require("./routes/authRoutes");
const anggotaRoutes = require("./routes/anggotaRoutes");
const mahasiswaRoutes = require("./routes/mahasiswaRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/anggota", anggotaRoutes);

// Existing routes remain available while clients migrate to the new API.
app.use("/mahasiswa", mahasiswaRoutes);
app.use("/api/mahasiswa", mahasiswaRoutes);

app.use((req, res) => {
  return res.status(404).json({ error: "Rute tidak ditemukan" });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ error: "JSON request tidak valid" });
  }

  console.error(error);
  return res.status(500).json({ error: "Terjadi kesalahan pada server" });
});

module.exports = app;
