const path = require("node:path");
const dotenv = require("dotenv");

for (const envPath of [
  path.join(__dirname, "../../.env"),
  path.join(__dirname, "../db/.env"),
]) {
  dotenv.config({ path: envPath, quiet: true });
}

function getRequiredEnv(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} is not set in the environment`);
  }

  return value;
}

function getPort() {
  const port = Number.parseInt(process.env.PORT ?? "8080", 10);
  return Number.isInteger(port) && port > 0 ? port : 8080;
}

module.exports = {
  getDatabaseUrl: () => getRequiredEnv("DATABASE_URL"),
  getJwtSecret: () => getRequiredEnv("JWT_SECRET"),
  getPort,
};
