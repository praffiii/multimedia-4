const path = require("node:path");
const dotenv = require("dotenv");
const { defineConfig } = require("drizzle-kit");

dotenv.config({ path: path.join(__dirname, "src/db/.env"), quiet: true });

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set in src/db/.env");
}

module.exports = defineConfig({
  schema: "./src/db/schema.js",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
