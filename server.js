const express = require("express");

const app = express();
const PORT = 8080;

const mahasiswa = [
  { nama: "Andika", nim: "2410511", jurusan: "Informatika" },
  { nama: "Budiono", nim: "2310511", jurusan: "Sistem Informasi" },
  { nama: "Hanni", nim: "2210511", jurusan: "Sains Data" },
];

app.use(express.json());

app.get("/mahasiswa", (req, res) => {
  res.json(mahasiswa);
});

app.get("/mahasiswa/:nim", (req, res) => {
  const data = mahasiswa.find((item) => item.nim === req.params.nim);

  if (!data) {
    return res.status(404).json({ error: "Mahasiswa tidak ditemukan" });
  }

  return res.json(data);
});

app.post("/mahasiswa", (req, res) => {
  const { nama } = req.body;

  res.json({
    message: `Berhasil menambahkan mahasiswa baru bernama ${nama}`,
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

module.exports = app;
