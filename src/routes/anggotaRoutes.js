const express = require("express");
const {
  createAnggota,
  deleteAnggota,
  getAnggota,
  listAnggota,
  updateAnggota,
} = require("../controllers/anggotaController");
const verifyToken = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", listAnggota);
router.get("/:id", getAnggota);
router.post("/", verifyToken, createAnggota);
router.put("/:id", verifyToken, updateAnggota);
router.delete("/:id", verifyToken, deleteAnggota);

module.exports = router;
