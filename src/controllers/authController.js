const { eq } = require("drizzle-orm");
const db = require("../config/db");
const { usersTable } = require("../models/schema");
const {
  comparePassword,
  createToken,
  hashPassword,
} = require("../utils/auth");

function normalizeEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

function publicUser(user) {
  return {
    id: user.id,
    nama: user.nama,
    email: user.email,
  };
}

function isUniqueViolation(error) {
  return error?.code === "23505" || error?.cause?.code === "23505";
}

async function register(req, res) {
  const body = req.body ?? {};
  const nama = typeof body.nama === "string" ? body.nama.trim() : "";
  const email = normalizeEmail(body.email);
  const password = typeof body.password === "string" ? body.password : "";

  if (!nama || !email || !password) {
    return res.status(400).json({ error: "Nama, email, dan password wajib diisi" });
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: "Format email tidak valid" });
  }

  if (password.length < 6) {
    return res
      .status(400)
      .json({ error: "Password minimal berisi 6 karakter" });
  }

  const [existingUser] = await db
    .select({ id: usersTable.id })
    .from(usersTable)
    .where(eq(usersTable.email, email))
    .limit(1);

  if (existingUser) {
    return res.status(409).json({ error: "Email sudah terdaftar" });
  }

  try {
    const hashedPassword = await hashPassword(password);
    const [user] = await db
      .insert(usersTable)
      .values({ nama, email, password: hashedPassword })
      .returning();

    return res.status(201).json({
      message: "Registrasi berhasil",
      user: publicUser(user),
    });
  } catch (error) {
    if (isUniqueViolation(error)) {
      return res.status(409).json({ error: "Email sudah terdaftar" });
    }

    throw error;
  }
}

async function login(req, res) {
  const body = req.body ?? {};
  const email = normalizeEmail(body.email);
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return res.status(400).json({ error: "Email dan password wajib diisi" });
  }

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email))
    .limit(1);

  if (!user || !(await comparePassword(password, user.password))) {
    return res.status(401).json({ error: "Email atau password salah" });
  }

  const token = createToken({ id: user.id, email: user.email });

  return res.json({
    message: "Login berhasil",
    token,
  });
}

module.exports = { login, register };
