const { defineConfig } = require("drizzle-kit");
const { getDatabaseUrl } = require("./src/config/env");

module.exports = defineConfig({
  schema: "./src/models/schema.js",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: getDatabaseUrl(),
  },
});
