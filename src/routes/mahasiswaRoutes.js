const express = require("express");
const {
  createMahasiswa,
  getMahasiswa,
  listMahasiswa,
} = require("../controllers/mahasiswaController");

const router = express.Router();

router.get("/", listMahasiswa);
router.get("/:nim", getMahasiswa);
router.post("/", createMahasiswa);

module.exports = router;
