const express = require("express");
const router = express.Router();

const notesController = require("../controller/notesController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, notesController.createNote);

router.delete("/:id", authMiddleware, notesController.deleteNote);

module.exports = router;