const { integer, pgTable, varchar } = require("drizzle-orm/pg-core");

const mahasiswaTable = pgTable("mahasiswa", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  nama: varchar({ length: 255 }).notNull(),
  umur: integer().notNull(),
  nim: varchar({ length: 20 }).notNull().unique(),
  jurusan: varchar({ length: 255 }).notNull(),
});

module.exports = { mahasiswaTable };
