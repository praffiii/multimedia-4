const { integer, pgTable, varchar } = require("drizzle-orm/pg-core");

const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  nama: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  password: varchar({ length: 255 }).notNull(),
});

const anggotaColumns = () => ({
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  nama: varchar({ length: 255 }).notNull(),
  nim: varchar({ length: 20 }).notNull().unique(),
  umur: integer().notNull(),
  jurusan: varchar({ length: 255 }).notNull(),
});

const anggotaTable = pgTable("anggota", anggotaColumns());

// Keep the original resource available while the project is migrated to the
// standard folder structure.
const mahasiswaTable = pgTable("mahasiswa", anggotaColumns());

module.exports = {
  anggotaTable,
  mahasiswaTable,
  usersTable,
};
