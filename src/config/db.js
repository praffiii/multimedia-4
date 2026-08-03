const { drizzle } = require("drizzle-orm/node-postgres");
const { getDatabaseUrl } = require("./env");

const db = drizzle(getDatabaseUrl());

module.exports = db;
