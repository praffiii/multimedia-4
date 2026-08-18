const { eq } = require("drizzle-orm");
const db = require("../config/db");
const { mahasiswaTable } = require("../models/schema");

function parseNim(value) {
  const nim = typeof value === "string" ? value.trim() : "";
  return /^\d+$/.test(nim) ? nim : null;
}

function validateMahasiswa(body, { partial = false } = {}) {
  const values = {};
  const errors = [];

  if (!partial || Object.hasOwn(body, "nama")) {
    const nama = typeof body.nama === "string" ? body.nama.trim() : "";
    if (nama.length < 3) {
      errors.push("Nama tidak boleh kosong dan minimal berisi 3 karakter");
    } else {
      values.nama = nama;
    }
  }

  if (!partial || Object.hasOwn(body, "nim")) {
    const nim = parseNim(body.nim);
    if (!nim) errors.push("NIM harus diisi dan wajib berupa string angka");
    else values.nim = nim;
  }

  if (!partial || Object.hasOwn(body, "umur")) {
    if (!Number.isInteger(body.umur) || body.umur < 15) {
      errors.push(
        "Umur harus diisi, berupa angka, dan tidak boleh kurang dari 15 tahun",
      );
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
    if (isUniqueViolation(error)) {
      return res.status(409).json({ error: "NIM sudah terdaftar" });
    }

    throw error;
  }
}

async function updateMahasiswa(req, res) {
  const nim = parseNim(req.params.nim);
  if (!nim) return res.status(400).json({ error: "NIM tidak valid" });

  const body =
    req.body && typeof req.body === "object" && !Array.isArray(req.body)
      ? req.body
      : {};
  const { errors, values } = validateMahasiswa(body, { partial: true });
  if (errors.length) return res.status(400).json({ errors });

  try {
    const [mahasiswa] = await db
      .update(mahasiswaTable)
      .set(values)
      .where(eq(mahasiswaTable.nim, nim))
      .returning();

    if (!mahasiswa) {
      return res.status(404).json({ error: "Mahasiswa tidak ditemukan" });
    }

    return res.json(mahasiswa);
  } catch (error) {
    if (isUniqueViolation(error)) {
      return res.status(409).json({ error: "NIM sudah terdaftar" });
    }

    throw error;
  }
}

async function deleteMahasiswa(req, res) {
  const nim = parseNim(req.params.nim);
  if (!nim) return res.status(400).json({ error: "NIM tidak valid" });

  const [deletedMahasiswa] = await db
    .delete(mahasiswaTable)
    .where(eq(mahasiswaTable.nim, nim))
    .returning({ nim: mahasiswaTable.nim });

  if (!deletedMahasiswa) {
    return res.status(404).json({ error: "Mahasiswa tidak ditemukan" });
  }

  return res.json({ message: "Mahasiswa berhasil dihapus" });
}

module.exports = {
  createMahasiswa,
  deleteMahasiswa,
  getMahasiswa,
  listMahasiswa,
  updateMahasiswa,
};
