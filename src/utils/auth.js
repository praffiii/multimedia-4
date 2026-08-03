const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { getJwtSecret } = require("../config/env");

const configuredSaltRounds = Number.parseInt(
  process.env.BCRYPT_SALT_ROUNDS ?? "12",
  10,
);
const saltRounds =
  Number.isInteger(configuredSaltRounds) && configuredSaltRounds >= 10
    ? configuredSaltRounds
    : 12;

function hashPassword(password) {
  return bcrypt.hash(password, saltRounds);
}

function comparePassword(password, hashedPassword) {
  return bcrypt.compare(password, hashedPassword);
}

function createToken(payload) {
  return jwt.sign(payload, getJwtSecret(), {
    expiresIn: process.env.JWT_EXPIRES_IN ?? "1d",
  });
}

function verifyJwt(token) {
  return jwt.verify(token, getJwtSecret());
}

module.exports = {
  comparePassword,
  createToken,
  hashPassword,
  verifyJwt,
};
