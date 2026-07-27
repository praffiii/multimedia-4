const path = require("node:path");
const dotenv = require("dotenv");
const { drizzle } = require("drizzle-orm/node-postgres");

dotenv.config({ path: path.join(__dirname, ".env"), quiet: true });

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set in src/db/.env");
}

const db = drizzle(process.env.DATABASE_URL);

module.exports = db;
