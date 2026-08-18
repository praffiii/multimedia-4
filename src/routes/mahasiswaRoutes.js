const express = require("express");
const {
  createMahasiswa,
  deleteMahasiswa,
  getMahasiswa,
  listMahasiswa,
  updateMahasiswa,
} = require("../controllers/mahasiswaController");

const router = express.Router();

router.get("/", listMahasiswa);
router.get("/:nim", getMahasiswa);
router.post("/", createMahasiswa);
router.put("/:nim", updateMahasiswa);
router.delete("/:nim", deleteMahasiswa);

module.exports = router;
