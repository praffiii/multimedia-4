const { eq } = require("drizzle-orm");
const db = require("../config/db");
const { mahasiswaTable } = require("../models/schema");

async function listMahasiswa(req, res) {
  const mahasiswa = await db.select().from(mahasiswaTable);
  return res.json(mahasiswa);
}

async function getMahasiswa(req, res) {
  const [mahasiswa] = await db
    .select()
    .from(mahasiswaTable)
    .where(eq(mahasiswaTable.nim, req.params.nim))
    .limit(1);

  if (!mahasiswa) {
    return res.status(404).json({ error: "Mahasiswa tidak ditemukan" });
  }

  return res.json(mahasiswa);
}

async function createMahasiswa(req, res) {
  const { nama, nim, umur, jurusan } = req.body ?? {};
  const namaBersih = typeof nama === "string" ? nama.trim() : "";
  const nimBersih = typeof nim === "string" ? nim.trim() : "";

  if (namaBersih.length < 3) {
    return res.status(400).json({
      error: "Nama tidak boleh kosong dan minimal berisi 3 karakter",
    });
  }

  if (!/^\d+$/.test(nimBersih)) {
    return res.status(400).json({
      error: "NIM harus diisi dan wajib berupa string angka",
    });
  }

  if (!Number.isInteger(umur) || umur < 15) {
    return res.status(400).json({
      error: "Umur harus diisi, berupa angka, dan tidak boleh kurang dari 15 tahun",
    });
  }

  if (typeof jurusan !== "string" || !jurusan.trim()) {
    return res.status(400).json({ error: "Jurusan wajib diisi" });
  }

  try {
    const [mahasiswa] = await db
      .insert(mahasiswaTable)
      .values({
        nama: namaBersih,
        nim: nimBersih,
        umur,
        jurusan: jurusan.trim(),
      })
      .returning();

    return res.status(201).json(mahasiswa);
  } catch (error) {
    if (error?.code === "23505" || error?.cause?.code === "23505") {
      return res.status(409).json({ error: "NIM sudah terdaftar" });
    }

    throw error;
  }
}

module.exports = { createMahasiswa, getMahasiswa, listMahasiswa };
