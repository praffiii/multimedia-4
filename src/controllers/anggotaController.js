const { eq } = require("drizzle-orm");
const db = require("../config/db");
const { anggotaTable } = require("../models/schema");

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function validateAnggota(body, { partial = false } = {}) {
  const values = {};
  const errors = [];

  if (!partial || Object.hasOwn(body, "nama")) {
    const nama = typeof body.nama === "string" ? body.nama.trim() : "";
    if (!nama) errors.push("Nama wajib diisi");
    else values.nama = nama;
  }

  if (!partial || Object.hasOwn(body, "nim")) {
    const nim = typeof body.nim === "string" ? body.nim.trim() : "";
    if (!/^\d+$/.test(nim)) errors.push("NIM wajib berupa string angka");
    else values.nim = nim;
  }

  if (!partial || Object.hasOwn(body, "umur")) {
    if (!Number.isInteger(body.umur) || body.umur < 15) {
      errors.push("Umur minimal 15 tahun dan harus berupa angka");
    } else {
      values.umur = body.umur;
    }
  }

  if (!partial || Object.hasOwn(body, "jurusan")) {
    const jurusan = typeof body.jurusan === "string" ? body.jurusan.trim() : "";
    if (!jurusan) errors.push("Jurusan wajib diisi");
    else values.jurusan = jurusan;
  }

  if (partial && Object.keys(values).length === 0 && errors.length === 0) {
    errors.push("Minimal satu data harus diubah");
  }

  return { errors, values };
}

function isUniqueViolation(error) {
  return error?.code === "23505" || error?.cause?.code === "23505";
}

async function listAnggota(req, res) {
  const anggota = await db.select().from(anggotaTable);
  return res.json(anggota);
}

async function getAnggota(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "ID anggota tidak valid" });

  const [anggota] = await db
    .select()
    .from(anggotaTable)
    .where(eq(anggotaTable.id, id))
    .limit(1);

  if (!anggota) {
    return res.status(404).json({ error: "Anggota tidak ditemukan" });
  }

  return res.json(anggota);
}

async function createAnggota(req, res) {
  const { errors, values } = validateAnggota(req.body ?? {});
  if (errors.length) return res.status(400).json({ errors });

  try {
    const [anggota] = await db.insert(anggotaTable).values(values).returning();
    return res.status(201).json(anggota);
  } catch (error) {
    if (isUniqueViolation(error)) {
      return res.status(409).json({ error: "NIM sudah terdaftar" });
    }
    throw error;
  }
}

async function updateAnggota(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "ID anggota tidak valid" });

  const { errors, values } = validateAnggota(req.body ?? {}, { partial: true });
  if (errors.length) return res.status(400).json({ errors });

  try {
    const [anggota] = await db
      .update(anggotaTable)
      .set(values)
      .where(eq(anggotaTable.id, id))
      .returning();

    if (!anggota) {
      return res.status(404).json({ error: "Anggota tidak ditemukan" });
    }

    return res.json(anggota);
  } catch (error) {
    if (isUniqueViolation(error)) {
      return res.status(409).json({ error: "NIM sudah terdaftar" });
    }
    throw error;
  }
}

async function deleteAnggota(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "ID anggota tidak valid" });

  const [deletedAnggota] = await db
    .delete(anggotaTable)
    .where(eq(anggotaTable.id, id))
    .returning({ id: anggotaTable.id });

  if (!deletedAnggota) {
    return res.status(404).json({ error: "Anggota tidak ditemukan" });
  }

  return res.json({ message: "Anggota berhasil dihapus" });
}

module.exports = {
  createAnggota,
  deleteAnggota,
  getAnggota,
  listAnggota,
  updateAnggota,
};
